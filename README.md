# Habit Tracker

A small habit tracker built with Next.js App Router, React, TypeScript, Tailwind CSS, and Neon PostgreSQL. Create habits and check or uncheck them to record completion. Changes persist across reloads.

The checklist shows the current date in Buenos Aires and uses that same date to load and save completions. Reload the page to switch days if it stays open past midnight. Sign in with the authorized Google account to view, create, complete, or delete habits. Deleting a habit also removes its completion history.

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

2. Create `.env.local` in the project root and set `DATABASE_URL` to the development branch's connection string. Add the Google sign-in settings below. Keep the file out of Git.
3. Run `npm ci` and then `npm run dev`. Open [localhost:3000](http://localhost:3000).

Run `npm run lint` to check the code or `npm run build` to create a production build.

## Google sign-in and habit deletion

To use Google sign-in locally, register `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI in the Google OAuth web client. Add these settings to .env.local:

- `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`: the Google OAuth client credentials.
- `AUTH_SECRET`: the secret used to protect sessions.
- `AUTH_ALLOWED_EMAIL`: the Google account allowed to sign in and access habits.

Visit [the login page](http://localhost:3000/login) and sign in with that account. To verify deletion, mark a disposable habit as complete on the Neon development branch. Select **Delete** and cancel once to verify that the habit stays. Then confirm deletion and reload. The habit and its completions are removed together because the database foreign key uses ON DELETE CASCADE.

## Deploy to Vercel

1. In the project environment variables, set `DATABASE_URL` to the production Neon connection string. Set `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `AUTH_SECRET`, and `AUTH_ALLOWED_EMAIL` for the Production environment. Generate a separate `AUTH_SECRET` for production.
2. In Google Auth Platform, add the production callback URL to the authorized redirect URIs for the OAuth web client. Use the domain where you open the app, for example `https://your-production-domain.example/api/auth/callback/google`.
3. Redeploy after saving environment variable changes. They take effect on a new deployment.
4. In a private browser window, open the production home page and check that it takes you to `/login`. Sign in with the allowed Google account and verify that the habit list loads.

If the login fails, check the Vercel runtime logs. `MissingSecret` indicates the deployment cannot read `AUTH_SECRET`. If Google reports `invalid_client`, check the client ID and secret. For `redirect_uri_mismatch`, compare the callback URL with the authorized redirect URI. If Auth.js shows Access Denied after Google sign-in, check the selected Google account and `AUTH_ALLOWED_EMAIL`.
