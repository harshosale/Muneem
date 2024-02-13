"use client";

import Link from "next/link";
import styles from "./styles.module.css";
export default function Error({ error, reset }) {
  console.log(error);
  return (
    <main className="flex flex-col w-full h-full justify-center items-center">
      <div>
        <h2>
          <Link href={"/"}>Something went wrong, Contact support</Link>
        </h2>
      </div>
      <div>
        <button className={styles.submitButton} onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
