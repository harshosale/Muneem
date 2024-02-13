import App from "./app";

export default async function Home() {
  return <App Component={getHome} />;
}

function getHome() {
  return (
    <>
      <div>Track your cashflows all at one place.</div>
      <div className="flex flex-row w-full place-content-center">
        <div className="text-violet-500 p-2 m-2">Manage Cashflows</div>
        <div className="text-violet-500 p-2 m-2">
          Visualize Income and Expense
        </div>
        <div className="text-violet-500 p-2 m-2">Plan and budget future</div>
      </div>
    </>
  );
}
