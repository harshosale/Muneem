import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import fs from "fs";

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

export function getCacheFilePath({ fileName }) {
  var path = `${process.cwd()}/tmp`;
  if (!fs.existsSync(path)) {
    fs.mkdirSync(path);
  }
  return `${path}/${fileName}`;
}

export function cacheData({ data, fileName }) {
  fs.writeFileSync(getCacheFilePath({ fileName }), JSON.stringify(data), {
    flag: "w",
  });
}

export function cacheDataExists({ fileName }) {
  return fs.existsSync(getCacheFilePath({ fileName }));
}

export function getCacheData({ fileName }) {
  return JSON.parse(fs.readFileSync(getCacheFilePath({ fileName })));
}

export function deleteCacheData({ fileName }) {
  if (cacheDataExists({ fileName })) {
    fs.unlinkSync(getCacheFilePath({ fileName }));
  }
}
