import "server-only";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export async function requireOwner() {
  const session = await auth();
  const allowedEmail = process.env.AUTH_ALLOWED_EMAIL?.trim().toLowerCase();
  const email = session?.user?.email?.trim().toLowerCase();

  if (!allowedEmail || email !== allowedEmail) {
    redirect("/login");
  }
}
