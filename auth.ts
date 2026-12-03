import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  callbacks: {
    signIn({ account, profile }) {
      const allowedEmail = process.env.AUTH_ALLOWED_EMAIL?.trim().toLowerCase();
      const email = profile?.email?.trim().toLowerCase();

      return (
        account?.provider === "google" &&
        profile?.email_verified === true &&
        Boolean(allowedEmail) &&
        email === allowedEmail
      );
    },
  },
});
