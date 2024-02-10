import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getuser } from "./helpers";

export default async function Home() {
  const user = getuser();
  return (
    <main className="flex w-full h-full justify-center items-center">
      <div>
        {user ? (
          redirect("/profile")
        ) : (
          <>
            {" "}
            <Link href={"/signin"}>
              <div>Sign In</div>
            </Link>
            <Link href={"/signup"}>
              <div>Sign Up</div>
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
