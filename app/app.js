import Navbar from "./navbar";

export default function App({ Component, placeTop = false }) {
  return (
    <main className="flex flex-col w-full h-full items-center place-content-between">
      <Navbar />
      <div
        className={
          "flex flex-col grow items-center w-full px-4" +
          (placeTop ? "" : " justify-center")
        }
      >
        <Component />
      </div>
    </main>
  );
}
