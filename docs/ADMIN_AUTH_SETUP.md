# Powjan Admin Authentication Setup

This branch adds a first-pass Google OpenID Connect sign-in flow for the Powjan admin area. It is not active on the live static website until the API is deployed and the environment variables below are configured on that API host.

## Google Cloud setup

1. Create or select a Google Cloud project.
2. Configure the OAuth consent screen with the club's appropriate application name and contact details.
3. Create an OAuth client ID of type **Web application**.
4. Add the exact callback URL below under **Authorized redirect URIs**:
   `https://YOUR_API_HOST/api/auth/google/callback`
5. Keep the client secret private. Never commit it to Git.

## API environment

Configure these values on the server/API host (not in Vite public variables):

| Variable | Purpose |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Google OAuth web client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `GOOGLE_REDIRECT_URI` | Exact callback URL registered in Google Cloud |
| `POWJAN_ADMIN_EMAILS` | Comma-separated allowlist of verified Google email addresses |
| `POWJAN_SESSION_SECRET` | Random secret, at least 32 characters |
| `DATABASE_URL` | Existing MySQL database connection |

Generate a session secret locally with Node.js:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Do not paste secrets into GitHub issues, commits, chat, or source files.

## Current access model

- Google ID tokens are verified against Google's published signing keys, issuer, audience, verified email claim, and the login nonce.
- OAuth state and PKCE verifier are stored in short-lived HttpOnly cookies.
- Only emails in `POWJAN_ADMIN_EMAILS` can receive an admin session.
- Every admin API request re-verifies the signed session and checks the database role and current allowlist.
- Admin sessions expire after seven days.
- The initial implementation uses the existing `users` table and its `admin` role. Granular Editor, Sports Manager, and Community Moderator roles are a later database migration.

## Deployment blockers

The current Vercel configuration builds and publishes only static files. It does not deploy the Express/tRPC server. Before enabling this login in production:

1. Choose and deploy a Node-compatible API host.
2. Configure the environment variables above on that host.
3. Configure the Google callback URL to point to that API host.
4. Confirm the API host can reach the existing MySQL database.
5. Run the repository's type check, test suite, and production build.
6. Test both an allowlisted account and a non-allowlisted account.
7. Only then connect the public website's Admin entry to the API deployment.

No production database migration, live website update, or secret provisioning is performed by this code change.
