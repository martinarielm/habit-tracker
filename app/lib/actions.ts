"use server";

import { neon } from "@neondatabase/serverless";
import { SetHabitCompletion } from "../types";

export async function setHabitCompletion({
  habitId,
  completed,
  date,
}: SetHabitCompletion) {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not defined");

  const sql = neon(url);

  if (completed) {
    await sql`INSERT INTO completions (habit_id, date)
    VALUES (${habitId}::uuid, ${date}::date)
    ON CONFLICT (habit_id, date) DO NOTHING`;
  } else {
    await sql`DELETE FROM completions
    WHERE habit_id = ${habitId}::uuid AND date = ${date}::date`;
  }

  return { completed, date, habitId };
}
