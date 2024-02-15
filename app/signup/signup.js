"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createTransactionSheet, getData, putData, userFields } from "../db/db";
import { getHashPassword, getRandomUUID } from "../helpers";

export default async function signup(formData) {
  try {
    let d = {};
    let fields = ["password", "email", "name"];
    fields.map((f) => (d[f] = formData.get(f)));
    const { user, is_verified } = await is_verified_user(d);
    if (is_verified) {
      await createTransactionSheet({ user });
      cookies().set("userData", JSON.stringify(user));
      cookies().set("token", user.token);
      redirect("/profile");
    } else {
      redirect("/signin");
    }
  } catch (error) {
    throw error;
  }
}

async function is_verified_user(data) {
  const userData = await getData({ table: "users" });
  let user = userData.filter((u) => u.email == data.email);
  let is_verified = user.length == 0;
  if (is_verified) {
    let timestamp = Date.now();
    user = {
      id: await getRandomUUID(),
      name: data.name,
      email: data.email,
      password: await getHashPassword({ password: data.password }),
      status: 1,
      token: data.email.replace("@", "|"),
      token_expire_at: timestamp + 24 * 60 * 60 * 1000,
      created_at: timestamp,
      updated_at: timestamp,
    };
    await putData({ table: "users", data: user, fields: userFields });
  }
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      token: user.token,
      token_expire_at: user.token_expire_at,
    },
    is_verified: is_verified,
  };
}
