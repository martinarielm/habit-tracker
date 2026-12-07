import { getHabits } from "@/app/lib/data";
import { getTodayDate } from "@/app/lib/dates";
import { connection } from "next/server";
import CheckList from "./CheckList";

export default async function HabitList() {
  await connection();

  const date = getTodayDate(new Date());
  const response = await getHabits(date);

  return <CheckList habits={response.habits} date={response.date} />;
}
