import { clerkMiddleware } from "@clerk/astro/server";

// @clerk/astro v4 removed createRouteMatcher-based route protection in
// middleware; auth checks now live in each protected page/route instead
// (see src/pages/dashboard.astro and src/pages/api/todos.ts).
export const onRequest = clerkMiddleware();
