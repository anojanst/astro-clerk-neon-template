import { pgTable, text, timestamp, boolean, uuid } from "drizzle-orm/pg-core";

// Example domain table demonstrating the BFF query pattern in
// src/pages/api/todos.ts - delete once you add real tables.
export const todos = pgTable("todos", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull(),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Todo = typeof todos.$inferSelect;
export type NewTodo = typeof todos.$inferInsert;
