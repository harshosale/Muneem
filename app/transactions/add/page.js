import { addTransactions } from "../transactions";
import styles from "../../styles.module.css";
import App from "../../app";
import Link from "next/link";

export default async function Transactions() {
  return <App Component={addTransaction} placeTop={true} />;
}

async function addTransaction() {
  const category = ["travel", "food", "salary", "clothes"];
  const type = ["income", "expense"];
  const currency = ["INR", "USD"];
  return (
    <>
      <div className="flex flex-row place-content-between w-full p-4">
        <div className="text-sky-400 text-xl">
          <Link href={"/transactions"}>{"<-"}</Link>
        </div>
        <div></div>
      </div>
      <form action={addTransactions} className="flex flex-col w-full">
        <div className="flex flex-row">
          <select name="category" className={styles.inputBox}>
            {category.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select name="type" className={styles.inputBox}>
            {type.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select name="currency" className={styles.inputBox}>
            {currency.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-row">
          <input
            type="number"
            className={styles.inputBox}
            name="value"
            placeholder="Enter Value..."
            required
          />
          <input
            type="date"
            className={styles.inputBox}
            name="date"
            placeholder="Enter Description..."
          />
        </div>
        <input
          type="textarea"
          className={styles.inputBox}
          name="description"
          placeholder="Enter Description..."
        />
        <button className={styles.submitButton} type="submit">
          Add
        </button>
      </form>
    </>
  );
}
