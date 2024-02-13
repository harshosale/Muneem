"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createSheet, getData, putData } from "../db/db";
import { getHashPassword, getRandomUUID } from "../helpers";

export default async function signup(formData) {
  try {
    let d = {};
    let fields = ["password", "email", "name"];
    fields.map((f) => (d[f] = formData.get(f)));
    const { user, is_verified } = await is_verified_user(d);
    if (is_verified) {
      await createSheet({ user });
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
  const userData = await getData();
  let user = userData.filter((u) => u.email == data.email);
  let is_verified = user.length == 0;
  if (is_verified) {
    user = {
      id: await getRandomUUID(),
      name: data.name,
      email: data.email,
      password: await getHashPassword({ password: data.password }),
      token: data.email.replace("@", "|"),
    };
    await putData({ user });
  }
  return {
    user: user,
    is_verified: is_verified,
  };
}
