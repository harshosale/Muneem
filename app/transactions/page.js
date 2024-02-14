import { getTransactions, deleteTransactions } from "./transactions";
import App from "../app";
import Link from "next/link";
import Image from "next/image";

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
  return (
    <>
      <div className="flex flex-row w-full">
        {fileds.map((f) => (
          <div
            key={f}
            className="flex flex-1 justify-center m-0.5 border border-sky-500"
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
                className="flex flex-1 justify-center text-wrap m-0.5 items-center bg bg-gray-800 hover:bg-sky-700"
              >
                {t[f]}
              </div>
            ))}
            <form
              action={deleteTransactions}
              className="flex justify-center items-center text-center"
            >
              <button
                name="position"
                value={t.position}
                className="text-wrap m-1 text-sm hover:text-red-700"
              >
                X
              </button>
            </form>
          </div>
        ))}
      <div className="fixed bottom-10 right-10 bg bg-cyan-500 rounded-full">
        <Link href={"/transactions/add"}>
          <Image src="/add.png" width="50" height="50" alt="add" />
        </Link>
      </div>
    </>
  );
}
