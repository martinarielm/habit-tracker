# Habit Tracker

A small habit tracker built with Next.js App Router, React, TypeScript, Tailwind CSS, and Neon PostgreSQL. Create habits and check or uncheck them to record completion. Changes persist across reloads.

The checklist shows the current date in Buenos Aires and uses that same date to load and save completions. Reload the page to switch days if it stays open past midnight. Habit deletion and private access are still pending. Use sample data on any public deployment.

## Run locally

Requires Node.js 20.9 or later, npm, and a Neon development branch.

1. Run the following in the branch's SQL Editor to set up a fresh database.

   ```sql
   CREATE TABLE IF NOT EXISTS habits (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 100),
     created_at timestamptz NOT NULL DEFAULT now()
   );

   CREATE TABLE IF NOT EXISTS completions (
     habit_id uuid NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
     date date NOT NULL,
     PRIMARY KEY (habit_id, date)
   );
   ```

2. Create `.env.local` in the project root and set `DATABASE_URL` to the development branch's connection string. Keep it out of Git.
3. Run `npm ci` and then `npm run dev`. Open [localhost:3000](http://localhost:3000).

Run `npm run lint` to check the code or `npm run build` to create a production build.
