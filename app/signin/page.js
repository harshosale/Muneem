import styles from "./styles.module.css";
import signin from "./signin";
import App from "../app";
import { getuser } from "../helpers";
import { redirect } from "next/navigation";

export default function SignIn() {
  const user = getuser();
  if (user) {
    redirect("/profile");
  }
  return <App Component={getSignIn} />;
}

function getSignIn() {
  return (
    <>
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
    </>
  );
}
