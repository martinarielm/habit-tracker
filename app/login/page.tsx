import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <>
      <header className="bg-header">
        <div className="mx-auto max-w-2xl px-4 py-4">
          <p className="font-pt-mono text-2xl font-bold">Habit Tracker</p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-10">
        <section
          aria-labelledby="sign-in-heading"
          className="w-full max-w-sm overflow-hidden rounded-2xl border border-divider bg-surface"
        >
          <div className="bg-summary px-6 py-5">
            <h1 id="sign-in-heading" className="text-xl font-bold">
              Sign in to Habit Tracker
            </h1>
          </div>

          <form
            className="p-6"
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/" });
            }}
          >
            <button
              type="submit"
              className="w-full cursor-pointer rounded-md bg-action px-4 py-2 text-action-text hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Continue with Google
            </button>
          </form>
        </section>
      </main>
    </>
  );
}
