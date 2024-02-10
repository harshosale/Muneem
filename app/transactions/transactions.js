"use server";

import { getTransactionsData, putTransactionsData } from "../db/db";
import { revalidatePath } from "next/cache";
import {
  cacheData,
  cacheDataExists,
  deleteCacheData,
  getCacheData,
  getRandomUUID,
  getUserData,
} from "../helpers";

export async function getTransactions() {
  const { userData: user } = getUserData();
  const fileName = user.id + ".json";
  let usertransactions;
  if (cacheDataExists({ fileName })) {
    usertransactions = getCacheData({ fileName: user.id + ".json" });
  } else {
    usertransactions = await getTransactionsData({ user });
    cacheData({ data: usertransactions, fileName });
  }
  return usertransactions;
}

export async function addTransactions(formData) {
  try {
    const { userData } = getUserData();
    const fileName = userData.id + ".json";
    let d = {};
    let fields = ["category", "type", "value", "description"];
    fields.map((f) => (d[f] = formData.get(f)));
    d.id = getRandomUUID();
    d.user_id = userData.id;
    await putTransactionsData({
      user: userData,
      transaction: d,
    });
    deleteCacheData({ fileName });

    revalidatePath("/transactions");
  } catch (error) {
    throw error;
  }
}
