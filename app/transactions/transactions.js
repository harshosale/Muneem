"use server";

import { deleteData, getData, putData, transactionFields } from "../db/db";
import { revalidatePath } from "next/cache";
import {
  cacheData,
  cacheDataExists,
  deleteCacheData,
  getCacheData,
  getRandomUUID,
  getUserData,
} from "../helpers";
import { redirect } from "next/navigation";

export async function getTransactions() {
  const { userData: user } = getUserData();
  const fileName = user.id + ".json";
  let usertransactions;
  if (cacheDataExists({ fileName })) {
    usertransactions = getCacheData({ fileName: user.id + ".json" });
  } else {
    usertransactions = await getData({ table: user.email });
    cacheData({ data: usertransactions, fileName });
  }
  return usertransactions;
}

export async function addTransactions(formData) {
  try {
    const { userData } = getUserData();
    const fileName = userData.id + ".json";
    let d = {};
    let fields = [
      "category",
      "type",
      "currency",
      "value",
      "description",
      "date",
    ];
    fields.map((f) => (d[f] = formData.get(f)));
    d.id = getRandomUUID();
    d.user_id = userData.id;
    d.status = 1;
    await putData({
      table: userData.email,
      data: d,
      fields: transactionFields,
    });
    await deleteCacheData({ fileName });
    redirect("/transactions");
  } catch (error) {
    throw error;
  }
}

export async function deleteTransactions(formData) {
  try {
    const { userData } = getUserData();
    const fileName = userData.id + ".json";
    let d = {};
    let fields = ["position"];
    fields.map((f) => (d[f] = formData.get(f)));
    d.status = 0;
    await deleteData({
      table: userData.email,
      position: d.position,
      fields: transactionFields,
    });
    deleteCacheData({ fileName });

    revalidatePath("/transactions");
  } catch (error) {
    throw error;
  }
}
