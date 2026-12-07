import { Suspense } from "react";
import HabitList from "./components/HabitList/HabitList";

export default function Home() {
  return (
    <>
      <header className="bg-header">
        <div className="mx-auto max-w-2xl rounded-b-xl px-4 py-4">
          <h1 className="font-pt-mono text-2xl font-bold">Habit Tracker</h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl px-4 py-8">
        <Suspense fallback={<p>Loading habits…</p>}>
          <HabitList />
        </Suspense>
      </main>
    </>
  );
}
