"use server";

import { neon } from "@neondatabase/serverless";
import { auth } from "@/auth";
import { Habit, SetHabitCompletion } from "../types";

export async function setHabitCompletion({
  completed,
  date,
  habitId,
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

export async function createHabit(name: string): Promise<Habit> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not defined");

  const cleanName = name.trim();
  if (cleanName.length < 1 || cleanName.length > 100) {
    throw new Error("Habit name must be between 1 and 100 characters.");
  }

  const sql = neon(url);
  const result = (await sql`INSERT INTO habits (name)
    VALUES (${cleanName}) RETURNING id, name`) as Habit[];

  const [habit] = result;

  if (!habit) {
    throw new Error("The database did not return the created habit.");
  }

  return habit;
}

export async function deleteHabit(habitId: string): Promise<void> {
  const session = await auth();
  const allowedEmail = process.env.AUTH_ALLOWED_EMAIL?.trim().toLowerCase();
  const email = session?.user?.email?.trim().toLowerCase();

  if (!allowedEmail || email !== allowedEmail) {
    throw new Error("You are not authorized to delete habits.");
  }

  if (
    typeof habitId !== "string" ||
    !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(habitId)
  ) {
    throw new Error("Invalid habit ID.");
  }

  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not defined");

  const sql = neon(url);
  await sql`DELETE FROM habits WHERE id = ${habitId}::uuid`;
}
