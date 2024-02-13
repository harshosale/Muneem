import Link from "next/link";
import signout from "../signout";
import styles from "../styles.module.css";
import { getUserData } from "../helpers";
import App from "../app";

export default async function Profile() {
  return <App Component={getProfile} />;
}

function getProfile() {
  const { userData: user } = getUserData();
  return (
    <>
      <div>Hi {" " + user.name + " "}</div>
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
    </>
  );
}
