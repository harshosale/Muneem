import bcrypt from "bcrypt";
import { cookies } from "next/headers";

export async function getHashPassword({ password }) {
  return await bcrypt.hash(password, 10);
}

export async function comparePassword({ password, hash }) {
  return await bcrypt.compare(password, hash);
}

export function getRandomUUID() {
  return crypto.randomUUID();
}

export function getRandomInt(max) {
  return Math.floor(Math.random() * max) + 1;
}

export function getUserData() {
  const userData = cookies().get("userData");
  if (userData && userData.value) {
    return { hasUserData: true, userData: JSON.parse(userData.value) };
  } else {
    return { hasUserData: false, userData: {} };
  }
}
export function getuser() {
  let { hasUserData, userData } = getUserData();
  if (hasUserData) {
    return userData;
  }
}
