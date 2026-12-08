"use server";

import { neon } from "@neondatabase/serverless";
import { Habit, SetHabitCompletion } from "../types";
import { requireOwner } from "./require-owner";

export async function setHabitCompletion({
  completed,
  date,
  habitId,
}: SetHabitCompletion) {
  await requireOwner();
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
  await requireOwner();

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
  await requireOwner();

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
