"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function signout() {
  cookies().delete("token");
  cookies().delete("userData");
  redirect("/");
}
