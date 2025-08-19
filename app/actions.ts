"use server";

import { neon } from "@neondatabase/serverless";

export async function getData() {
  const sql = neon(process.env.DATABASE_URL);

  const data = await sql`
    SELECT
      id,
      user_id,
      userName,
      firstname,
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
    FROM users_maindata
  `;

  return data;
}
