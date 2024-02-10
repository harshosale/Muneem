"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { deleteCacheData, getUserData } from "./helpers";

export default async function signout() {
  const { userData } = await getUserData();
  const fileName = userData.id + ".json";
  await deleteCacheData({ fileName });
  cookies().delete("token");
  cookies().delete("userData");
  redirect("/");
}
