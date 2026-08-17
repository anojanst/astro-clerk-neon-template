import type { APIRoute } from "astro";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { todos } from "@/lib/db/schema";

export const prerender = false;

// Copy this auth-check + zod-validation shape for every new BFF route:
// identity via locals.auth(), input via zod, data access only via Drizzle.
const createTodoSchema = z.object({
  title: z.string().min(1),
});

export const GET: APIRoute = async ({ locals }) => {
  const { isAuthenticated, userId } = locals.auth();
  if (!isAuthenticated) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    });
  }

  const rows = await db.select().from(todos).where(eq(todos.userId, userId));
  return new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json" },
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  const { isAuthenticated, userId } = locals.auth();
  if (!isAuthenticated) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    });
  }

  const body = await request.json().catch(() => null);
  const parsed = createTodoSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: z.flattenError(parsed.error) }),
      { status: 400 },
    );
  }

  const [created] = await db
    .insert(todos)
    .values({ userId, title: parsed.data.title })
    .returning();

  return new Response(JSON.stringify(created), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
};
