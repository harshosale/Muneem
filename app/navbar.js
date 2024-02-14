import Link from "next/link";
import { getuser } from "./helpers";
import Image from "next/image";

export default function Navbar() {
  const user = getuser();
  return (
    <div className="w-full flex flex-row place-content-between">
      <div className="m-8 text-orange-500">
        <Link href={"/"}>Muneem </Link>
      </div>
      <div className="flex flex-row m-8">
        {user ? (
          <Link href={"/profile"}>
            <Image
              className="bg bg-white rounded-full "
              src="/account.png"
              alt="profile"
              width="50"
              height="50"
              priority
            />
          </Link>
        ) : (
          <>
            <div className="m-4 text-sky-500">
              <Link href={"/signin"}>Sign In</Link>
            </div>
            <div className="m-4 text-sky-500">
              <Link href={"/signup"}>Sign Up</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
