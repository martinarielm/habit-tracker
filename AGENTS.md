# Working on Habit Tracker

## Project scope

This is a small habit-tracking prototype. Keep changes focused and easy to understand. Do not add dependencies, persistence, authentication, or new architecture unless the task calls for them.

The stack is Next.js 16.4.6 (App Router), React 19.3.0, TypeScript with strict mode, and Tailwind CSS 4.3.3. Check `package.json` for current versions and scripts. Use npm and keep `package-lock.json` in sync when changing dependencies.

## Project map and behavior

- `app/page.tsx` composes the home page and the Suspense loading fallback.
- `app/components/HabitList/HabitList.tsx` is an async Server Component that loads habits.
- `app/components/HabitList/CheckList.tsx` is a Client Component that owns the habit list and derives the completion count. It renders the Today, My habits, and New habit cards and handles creation, completion, and confirmed deletion.
- `app/lib/dates.ts` formats an instant as a Buenos Aires calendar date. HabitList calculates that date at request time and CheckList displays it.
- `app/lib/data.ts` reads habits and their completion status for the requested date from Neon PostgreSQL.
- `app/lib/actions.ts` contains Server Functions for adding habits, saving checkbox changes, and deleting habits. All habit writes require the authorized Google session. The database removes associated completions when a habit is deleted.
- `app/lib/require-owner.ts` centralizes the account check for habit reads and writes and redirects unauthorized requests to `/login`.
- `app/types.ts` contains shared domain types.
- `app/layout.tsx` and `app/globals.css` define the root layout, fonts, and global styles.

The date displayed by the list is the Buenos Aires calendar date at request time. Checkbox changes persist in Neon for that same date. The UI supports habit creation and deletion. Reading, creating, toggling, and deleting habits all require the authorized Google account.

Use `DATABASE_URL` only on the server. Local development uses the Neon `dev` branch via `.env.local`. Vercel Production has its own connection. See `README.md` for the production OAuth callback and environment variables.

## Product context

- Read [Product vision](docs/habits-foundations/PRODUCT_VISION.md) and [Design principles](docs/habits-foundations/DESIGN_PRINCIPLES.md) before proposing product changes. Keep daily tracking easy, trust self-reported activity, and preserve accumulated progress through gaps.
- Use the research and UX notes as references. Treat habit cards, return marks, and roadmap phases as proposals to validate within the requested scope.

## Editing conventions

- Follow the surrounding TypeScript/TSX style: two-space indentation, double quotes, and semicolons.
- Reuse shared types and keep TypeScript strict; avoid `any`.
- Keep data loading in Server Components and interactive state in small Client Components.
- Use the existing `@/` alias for root-relative imports where appropriate.
- Preserve accessible checkbox labels and semantic HTML. Write all user-facing app text and UI examples in English.
- Use the existing Tailwind/global CSS setup. Inspect `next.config.ts` before changing build configuration; it enables Cache Components, partial prefetching, and the Tailwind Turbopack loader.
- Do not edit generated output such as `.next/`, `next-env.d.ts`, or `node_modules/`.
- Preserve unrelated user changes and keep documentation aligned with implemented features.

## Learning workflow

- The user implements Habit Tracker as a learning project. Before suggesting code for an unfamiliar topic, explain the problem it solves, how it works, and why it fits this project.
- Teach SQL and PostgreSQL incrementally. Explain new syntax and constraints with concrete habit-tracker examples, show what happens to the rows, and give a small exercise or verification step before offering the full implementation.
- Teach Tailwind CSS incrementally. The user is new to it. Start with the equivalent CSS, explain a few utilities at a time using examples from Habit Tracker, and give a small exercise or verification step so the user can choose and combine utilities independently.
- Review the user's implementation critically and explain concrete tradeoffs. Guide the user step by step by default. Edit project files only when the user explicitly asks you to apply or implement the change.

## Documentation lookup

Use Context7 for library, framework, SDK, API, CLI, or cloud-service syntax, configuration, setup, migrations, and library-specific debugging, even for familiar tools. Start with `resolve-library-id`, choose the best relevant official match, then use `query-docs` for one concept at a time. Pass the installed version when supported. If the user supplies an exact library ID, resolution can be skipped.

Context7 is not needed for general programming concepts, business logic, or refactoring/review that does not depend on library APIs. For Next.js work, also read the relevant bundled guide under `node_modules/next/dist/docs/`; these local guides match the installed version. If documentation is unavailable, report that limitation rather than guessing about version-specific APIs.

## Validation

- For code changes, run `npm run lint` and `npm run build`; report failures and distinguish existing issues from regressions.
- For access changes, verify that opening `/` in a private window leads to `/login` and that the authorized Google account can load the habit list.
- For checklist changes, use the Neon `dev` branch. Check that saved habits render, toggling updates the count, and checking and unchecking each persist after reloading. For deletion changes, verify cancellation, confirmed deletion, and persistence after reloading with a disposable habit.
- There is no automated test suite or test script. Do not claim tests passed or introduce a test framework for a small unrelated change.
- For documentation-only changes, verify commands and paths against the repository and run `git diff --check`; an application build is not required.
- Builds may need network access because the layout uses `next/font/google`.
