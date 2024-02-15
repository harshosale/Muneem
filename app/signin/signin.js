"use server";

import { cookies } from "next/headers";
import { getData } from "../db/db";
import { redirect } from "next/navigation";
import { comparePassword } from "../helpers";

export default async function signin(formData) {
  try {
    let d = {};
    let fields = ["password", "email"];
    fields.map((f) => (d[f] = formData.get(f)));
    const { user, is_verified, wrong_credentials } = await is_verified_user(d);
    if (is_verified) {
      cookies().set("userData", JSON.stringify(user));
      cookies().set("token", user.token);
      redirect("/profile");
    } else if (wrong_credentials) {
      console.log("invalid credentials");
    } else {
      redirect("/signup");
    }
  } catch (error) {
    throw error;
  }
}

async function is_verified_user(data) {
  const userData = await getData({ table: "users" });
  let user = userData.filter(
    (u) =>
      u.email == data.email &&
      comparePassword({ password: data.password, hash: u.password })
  );
  let wrong_credentials =
    userData.filter((u) => u.email == data.email).length > 0;
  return {
    user: {
      id: user[0].id,
      name: user[0].name,
      email: user[0].email,
      token: user[0].token,
      token_expire_at: user[0].token_expire_at,
    },
    is_verified: user.length == 1,
    wrong_credentials: wrong_credentials,
  };
}
