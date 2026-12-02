import { neon } from "@neondatabase/serverless";
import { HabitsResponse, HabitWithCompleted } from "@/app/types";

export async function getHabits(date: string): Promise<HabitsResponse> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not defined");

  const sql = neon(url);
  const habits = (await sql`SELECT h.id, h.name,
    EXISTS (SELECT 1
    FROM completions c
    WHERE c.habit_id = h.id AND c.date = ${date}) AS completed
    FROM habits h
    ORDER BY h.created_at, H.id`) as HabitWithCompleted[];

  return { date, habits };
}
