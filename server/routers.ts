import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      ctx.res.clearCookie("powjan_session", { path: "/", httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
      return { success: true } as const;
    }),
  }),
  admin: router({
    overview: adminProcedure.query(({ ctx }) => ({
      signedIn: true,
      name: ctx.user.name ?? "Powjan Admin",
      email: ctx.user.email,
      role: ctx.user.role,
    })),
  }),
});

export type AppRouter = typeof appRouter;
