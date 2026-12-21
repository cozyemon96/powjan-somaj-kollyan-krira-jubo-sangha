import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import { sdk, type AuthenticatedUser } from "./sdk";
import { authenticateGoogleAdmin } from "./googleAuth";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: AuthenticatedUser | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  // Powjan's own allowlisted Google session takes precedence. The existing
  // Manus session remains available for existing platform-owned operations.
  try {
    const googleUser = await authenticateGoogleAdmin(opts.req);
    if (googleUser) {
      return { req: opts.req, res: opts.res, user: googleUser };
    }
  } catch {
    // Authentication is optional for public procedures.
  }

  let user: AuthenticatedUser | null = null;
  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch {
    user = null;
  }

  return { req: opts.req, res: opts.res, user };
}
