import Link from "next/link";
import signout from "../signout";
import styles from "../styles..module.css";
import { getUserData } from "../helpers";

export default async function Profile() {
  const { userData: user } = getUserData();
  return (
    <main className="flex w-full h-full justify-center items-center">
      <div className="flex flex-col justify-center items-center">
        <div>Hi {" " + user.email + " "}</div>
        <br />
        <div className="flex flex-row">
          <form action={signout}>
            <button type="submit" className={styles.submitButton}>
              Sign Out
            </button>
          </form>
          <div>
            <Link href="/transactions" className={styles.submitButton}>
              Show transactions
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
