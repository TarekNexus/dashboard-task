"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
export default function Home() {
  const { data: session, status } = useSession();
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>Hello developers.Lets build something awesome</h1>
      {/* created to track the user */}
      <div>
        <h1>Welcome</h1>
        {status === "loading" && <p>Loading session...</p>}
        {session ? (
          <>
            <p>Hello, {session.user?.name}</p>
            <button
              onClick={() => signOut()}
              className="px-4 py-2 text-white bg-red-500 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <p>You are not logged in</p>
            <Link href="/auth/login"> login</Link>
          </>
        )}
      </div>
    </div>
  );
}
