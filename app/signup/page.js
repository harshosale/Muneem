import styles from "./styles.module.css";
import signup from "./signup";
import App from "../app";
import { getuser } from "../helpers";
import { redirect } from "next/navigation";

export default function SignUp() {
  const user = getuser();
  if (user) {
    redirect("/profile");
  }
  return <App Component={getSingUp} />;
}

function getSingUp() {
  return (
    <>
      <form className="flex flex-col items-center m-4" action={signup}>
        <input
          type="text"
          className={styles.inputBox}
          name="name"
          placeholder="Enter Name..."
          required
        />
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
          Sign Up
        </button>
      </form>
    </>
  );
}
