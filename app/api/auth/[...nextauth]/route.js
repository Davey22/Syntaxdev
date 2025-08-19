import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET, // Pastikan variabel ini ada di .env.local
  callbacks: {
    async signIn({ user }) {
      try {
        // Periksa apakah pengguna sudah ada di database
        const existingUser  = await sql`
          SELECT * FROM users_maindata WHERE user_id = ${user.id}
        `;

        // Jika pengguna belum ada, masukkan data ke tabel
        if (existingUser .length === 0) {
          await sql`
            INSERT INTO users_maindata (
              user_id,
              userName,
              firstName,
              lastName,
              email,
              experience,
              plan,
              isVerified,
              isDev,
              isNew,
              photo_profile,
              projects_ongoing,
              projects_done,
              projects_canceled,
              projects_open,
              projects_applyment,
              account_follow,
              account_followers,
              account_ratings,
              coin_total,
              invite_total,
              wallet_dana,
              wallet_gojek,
              wallet_stripe,
              wallet_paypal,
              wallet_btc
            )
            VALUES (
              ${user.id},
              ${user.name || "username"},
              ${user.given_name || "firstname"},
              ${user.family_name || "lastname "},
              ${user.email || "user@mail.com"},
              'Newbie', -- Default experience
              'For Work', -- Default plan
              FALSE, -- Default isVerified
              FALSE, -- Default isDev
              FALSE, -- Default isNew
              ${user.image || "none"},
              0, 0, 0, 0, 0, -- Default project stats
              0, 0, 0, -- Default account stats
              '0coin', '0 users', -- Default coin and invite
              'not-linked', 'not-linked', 'not-linked', 'not-linked', 'not-linked' -- Default wallets
            )
          `;
        }

        return true; // Sign in berhasil
      } catch (error) {
        console.error("Error during signIn callback:", error);
        return false; // Gagal masuk
      }
    },
    async session({ session, token }) {
      session.user.id = token.sub;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };