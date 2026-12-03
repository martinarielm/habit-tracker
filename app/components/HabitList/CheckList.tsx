"use client";

import { ChangeEvent, SubmitEvent, useState, useTransition } from "react";
import { HabitsResponse } from "@/app/types";
import { createHabit, setHabitCompletion } from "@/app/lib/actions";

export default function CheckList({ habits, date }: HabitsResponse) {
  const [items, setItems] = useState(habits);
  const [isPending, startTransition] = useTransition();

  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { id, checked } = event.target;

    startTransition(async () => {
      await setHabitCompletion({ completed: checked, date, habitId: id });
    });

    setItems((prevItems) =>
      prevItems.map((habit) =>
        habit.id === id ? { ...habit, completed: checked } : habit,
      ),
    );
  };

  const handleSubmitHabit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const value = new FormData(form).get("habitName");

    if (typeof value !== "string") return;

    const name = value.trim();
    if (name.length === 0 || name.length > 100) return;

    startTransition(async () => {
      const habit = await createHabit(name);

      setItems((prevItems) => [...prevItems, { ...habit, completed: false }]);
      form.reset();
    });
  };

  return (
    <>
      <form onSubmit={handleSubmitHabit}>
        <label htmlFor="habitName">Create a Habit:</label>
        <input
          disabled={isPending}
          id="habitName"
          maxLength={100}
          minLength={1}
          name="habitName"
          placeholder="New habit name"
          required
          type="text"
        />
        <button disabled={isPending} type="submit">
          Add Habit
        </button>
      </form>

      <ul>
        {items.map((habit) => (
          <li key={habit.id}>
            <input
              checked={habit.completed}
              id={habit.id}
              onChange={handleCheckboxChange}
              type="checkbox"
            />
            <label htmlFor={habit.id}>{habit.name}</label>
          </li>
        ))}
      </ul>

      <p>
        {items.filter((h) => h.completed).length} de {items.length} habitos
        completados
      </p>

      {isPending && <output>Updating...</output>}
    </>
  );
}
