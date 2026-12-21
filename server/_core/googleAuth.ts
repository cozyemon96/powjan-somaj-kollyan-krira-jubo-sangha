import axios from "axios";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { Express, Request, Response } from "express";
import { parse as parseCookieHeader } from "cookie";
import { createRemoteJWKSet, jwtVerify, SignJWT } from "jose";
import { getUserByOpenId, upsertUser } from "../db";
import type { AuthenticatedUser } from "./sdk";

const SESSION_COOKIE = "powjan_session";
const STATE_COOKIE = "powjan_google_state";
const NONCE_COOKIE = "powjan_google_nonce";
const VERIFIER_COOKIE = "powjan_google_verifier";
const GOOGLE_ISSUERS = ["https://accounts.google.com", "accounts.google.com"];
const GOOGLE_JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const SESSION_ISSUER = "powjan";
const SESSION_AUDIENCE = "powjan-admin";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;
const OAUTH_TTL_MS = 10 * 60 * 1000;

function adminEmails(): Set<string> {
  return new Set(
    (process.env.POWJAN_ADMIN_EMAILS ?? "")
      .split(",")
      .map(value => value.trim().toLowerCase())
      .filter(Boolean),
  );
}

function config() {
  return {
    clientId: process.env.GOOGLE_CLIENT_ID ?? "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    redirectUri: process.env.GOOGLE_REDIRECT_URI ?? "",
    sessionSecret: process.env.POWJAN_SESSION_SECRET ?? "",
  };
}

function isConfigured(): boolean {
  const value = config();
  return Boolean(
    value.clientId &&
    value.clientSecret &&
    value.redirectUri &&
    value.sessionSecret.length >= 32 &&
    adminEmails().size > 0,
  );
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
  };
}

function clearFlowCookies(res: Response) {
  for (const name of [STATE_COOKIE, NONCE_COOKIE, VERIFIER_COOKIE]) {
    res.clearCookie(name, cookieOptions());
  }
}

function safeEqual(left: string | undefined, right: string | undefined): boolean {
  if (!left || !right) return false;
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function cookie(req: Request, name: string): string | undefined {
  return parseCookieHeader(req.headers.cookie ?? "")[name];
}

function authError(res: Response, reason: "not_configured" | "not_allowed" | "invalid_login" | "server_error") {
  res.redirect(302, `/admin?auth_error=${reason}`);
}

export function registerGoogleAuthRoutes(app: Express) {
  app.get("/api/auth/google", (req, res) => {
    if (!isConfigured()) {
      res.status(503).json({ error: "Google sign-in is not configured for this deployment." });
      return;
    }

    const { clientId, redirectUri } = config();
    const state = randomBytes(32).toString("base64url");
    const nonce = randomBytes(32).toString("base64url");
    const verifier = randomBytes(48).toString("base64url");
    const challenge = createHash("sha256").update(verifier).digest("base64url");

    res.cookie(STATE_COOKIE, state, { ...cookieOptions(), maxAge: OAUTH_TTL_MS });
    res.cookie(NONCE_COOKIE, nonce, { ...cookieOptions(), maxAge: OAUTH_TTL_MS });
    res.cookie(VERIFIER_COOKIE, verifier, { ...cookieOptions(), maxAge: OAUTH_TTL_MS });

    const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    url.search = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: "openid email profile",
      state,
      nonce,
      code_challenge: challenge,
      code_challenge_method: "S256",
      prompt: "select_account",
    }).toString();

    res.redirect(302, url.toString());
  });

  app.get("/api/auth/google/callback", async (req, res) => {
    if (!isConfigured()) {
      authError(res, "not_configured");
      return;
    }

    const state = typeof req.query.state === "string" ? req.query.state : undefined;
    const code = typeof req.query.code === "string" ? req.query.code : undefined;
    const expectedState = cookie(req, STATE_COOKIE);
    const nonce = cookie(req, NONCE_COOKIE);
    const verifier = cookie(req, VERIFIER_COOKIE);
    clearFlowCookies(res);

    if (!safeEqual(state, expectedState) || !code || !nonce || !verifier) {
      authError(res, "invalid_login");
      return;
    }

    try {
      const { clientId, clientSecret, redirectUri, sessionSecret } = config();
      const tokenBody = new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
        code_verifier: verifier,
      });
      const tokenResponse = await axios.post<{
        id_token?: string;
      }>("https://oauth2.googleapis.com/token", tokenBody, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        timeout: 10_000,
      });

      if (!tokenResponse.data.id_token) {
        authError(res, "invalid_login");
        return;
      }

      const { payload } = await jwtVerify(tokenResponse.data.id_token, GOOGLE_JWKS, {
        issuer: GOOGLE_ISSUERS,
        audience: clientId,
        algorithms: ["RS256"],
      });

      const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
      const subject = typeof payload.sub === "string" ? payload.sub : "";
      const name = typeof payload.name === "string" ? payload.name : email;

      if (
        !subject ||
        !email ||
        payload.email_verified !== true ||
        payload.nonce !== nonce
      ) {
        authError(res, "invalid_login");
        return;
      }

      if (!adminEmails().has(email)) {
        authError(res, "not_allowed");
        return;
      }

      const openId = `google:${subject}`;
      await upsertUser({
        openId,
        name,
        email,
        loginMethod: "google",
        role: "admin",
        lastSignedIn: new Date(),
      });

      const session = await new SignJWT({ sub: openId })
        .setProtectedHeader({ alg: "HS256", typ: "JWT" })
        .setIssuer(SESSION_ISSUER)
        .setAudience(SESSION_AUDIENCE)
        .setIssuedAt()
        .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
        .sign(new TextEncoder().encode(sessionSecret));

      res.cookie(SESSION_COOKIE, session, {
        ...cookieOptions(),
        maxAge: SESSION_TTL_SECONDS * 1000,
      });
      res.redirect(302, "/admin");
    } catch (error) {
      const code = (error as { code?: unknown } | null)?.code;
      console.error("[Powjan Auth] Google callback failed:", typeof code === "string" ? code : "AUTH_ERROR");
      authError(res, "server_error");
    }
  });

  app.post("/api/auth/logout", (_req, res) => {
    res.clearCookie(SESSION_COOKIE, cookieOptions());
    res.status(200).json({ success: true });
  });
}

export async function authenticateGoogleAdmin(req: Request): Promise<AuthenticatedUser | null> {
  const token = cookie(req, SESSION_COOKIE);
  const secret = process.env.POWJAN_SESSION_SECRET ?? "";
  if (!token || secret.length < 32) return null;

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), {
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
      algorithms: ["HS256"],
    });
    if (typeof payload.sub !== "string" || !payload.sub.startsWith("google:")) return null;

    const user = await getUserByOpenId(payload.sub);
    if (!user || user.role !== "admin") return null;
    if (!user.email || !adminEmails().has(user.email.trim().toLowerCase())) return null;
    return user;
  } catch {
    return null;
  }
}
