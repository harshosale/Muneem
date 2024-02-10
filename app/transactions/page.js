import { getTransactions, addTransactions } from "./transactions";
import styles from "../styles..module.css";
import { getuser } from "../helpers";
import Link from "next/link";

export default async function Transactions() {
  const user = getuser();
  const transaction = await getTransactions();
  const fileds = ["category", "type", "value", "description"];
  return (
    <main className="flex flex-col w-full h-full  items-center">
      <div className="w-full h-16 m-2 flex flex-row justify-between">
        <div className="m-4 p-4">
          {" "}
          <Link href={"/"}>Harshosale</Link>
        </div>
        <div className="m-4 p-4">
          <Link href={"/profile"}>{user.email.split("@")[0]}</Link>
        </div>
      </div>
      <div className="w-full">
        <form action={addTransactions} className="flex flex-row w-full">
          <input
            type="text"
            className={styles.inputBox}
            name="category"
            placeholder="Enter Category..."
            required
          />
          <input
            type="text"
            className={styles.inputBox}
            name="type"
            placeholder="Enter Type..."
            required
          />
          <input
            type="text"
            className={styles.inputBox}
            name="value"
            placeholder="Enter Value..."
            required
          />
          <input
            type="text"
            className={styles.inputBox}
            name="description"
            placeholder="Enter Description..."
          />
          <button className={styles.submitButton} type="submit">
            Add New Transaction
          </button>
        </form>
        <div className="flex flex-row w-full">
          {fileds.map((f) => (
            <div
              key={f}
              className="flex flex-1 justify-center m-2 border border-sky-500"
            >
              {f}
            </div>
          ))}
        </div>
        {transaction.map((t) => (
          <div key={t.id} className="flex flex-row w-full">
            {fileds.map((f) => (
              <div
                key={f}
                className="flex flex-1 justify-center text-wrap m-4 bg bg-gray-800 hover:bg-sky-700"
              >
                {t[f]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
