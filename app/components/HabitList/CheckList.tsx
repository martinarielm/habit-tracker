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

  const completedCount = items.filter((habit) => habit.completed).length;

  return (
    <div className="grid gap-4">
      <section
        aria-labelledby="today-heading"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-summary p-4"
      >
        <div>
          <h2 id="today-heading" className="text-lg">
            Today
          </h2>
          <time dateTime={date} className="text-sm">
            {date}
          </time>
        </div>
        <p aria-live="polite" className="text-sm">
          <span className="block text-2xl">
            {completedCount} of {items.length}
          </span>
          <span className="block">habits completed</span>
        </p>
      </section>

      <section
        aria-labelledby="habits-heading"
        className="rounded-2xl border border-divider bg-surface p-4"
      >
        <h2 id="habits-heading" className="text-lg">
          My habits
        </h2>
        {items.length === 0 ? (
          <p className="mt-2 text-sm">No habits yet.</p>
        ) : (
          <ul className="mt-2 divide-y divide-divider">
            {items.map((habit) => (
              <li key={habit.id}>
                <label className="flex items-center gap-3 py-3">
                  <input
                    checked={habit.completed}
                    id={habit.id}
                    onChange={handleCheckboxChange}
                    type="checkbox"
                  />
                  {habit.name}
                </label>
              </li>
            ))}
          </ul>
        )}
      </section>

      <form
        onSubmit={handleSubmitHabit}
        className="rounded-2xl border border-divider bg-surface p-4"
      >
        <label htmlFor="habitName" className="block text-lg">
          New habit
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            className="min-w-0 flex-1 rounded-lg border border-divider px-3 py-2"
            disabled={isPending}
            id="habitName"
            maxLength={100}
            minLength={1}
            name="habitName"
            placeholder="Habit name"
            required
            type="text"
          />
          <button
            disabled={isPending}
            type="submit"
            className="rounded-md bg-action px-4 py-2 text-action-text focus-visible:outline-2 focus-visible:outline-offset-2 enabled:hover:brightness-95 disabled:opacity-50"
          >
            Add habit
          </button>
        </div>
      </form>

      {isPending && <output>Saving…</output>}
    </div>
  );
}
