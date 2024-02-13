import {
  getTransactions,
  addTransactions,
  deleteTransactions,
} from "./transactions";
import styles from "../styles.module.css";
import App from "../app";

export default async function Transactions() {
  return <App Component={getTransaction} placeTop={true} />;
}

async function getTransaction() {
  const transaction = await getTransactions();
  const fileds = [
    "category",
    "type",
    "currency",
    "value",
    "description",
    "date",
  ];
  const category = ["travel", "food", "salary", "clothes"];
  const type = ["income", "expense"];
  const currency = ["INR", "USD"];
  return (
    <>
      <form action={addTransactions} className="flex flex-row w-full">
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
        <input
          type="number"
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
        <input
          type="date"
          className={styles.inputBox}
          name="date"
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
      {transaction
        .filter((t) => t.status == "1")
        .map((t) => (
          <div key={t.id} className="flex flex-row w-full">
            {fileds.map((f) => (
              <div
                key={f}
                className="flex flex-1 justify-center text-wrap m-4 bg bg-gray-800 hover:bg-sky-700"
              >
                {t[f]}
              </div>
            ))}
            <form action={deleteTransactions}>
              <button
                name="position"
                value={t.position}
                className="justify-center text-wrap m-4 text-xl hover:text-red-700"
              >
                X
              </button>
            </form>
          </div>
        ))}
    </>
  );
}
