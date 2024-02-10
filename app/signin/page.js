import styles from "./styles..module.css";
import Link from "next/link";
import signin from "./signin";

export default function SignIn() {
  return (
    <main className="flex w-full h-full justify-center items-center">
      <div className="flex flex-col items-center m-4">
        <form className="flex flex-col items-center m-4" action={signin}>
          <input
            type="email"
            className={styles.inputBox}
            name="email"
            placeholder="Enter Email..."
            required
          />
          <input
            type="password"
            className={styles.inputBox}
            name="password"
            placeholder="Enter Password..."
            required
          />
          <button type="submit" className={styles.submitButton}>
            Sign In
          </button>
        </form>
        <Link href={"/signup"}>
          <button className={styles.submitButton}>Go To Sign Up</button>
        </Link>
      </div>
    </main>
  );
}
