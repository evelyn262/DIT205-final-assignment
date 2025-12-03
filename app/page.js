"use client";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";
import Link from "next/link";


export default function Profile() {
  const { data: session, status } = useSession();


  if (status === "loading") return <p>Loading…</p>;


  if (!session)
    return (
      <div>
        <p>Not logged in yet</p>
        <Link href="/login" style={{ color: "blue", textDecoration: "underline" }}>
          Go to Login
        </Link>
      </div>
    );


  return (
    <div>
      <h1>Hello {session.user.email}</h1>
      <p>User ID: {session.user.id}</p>


      <button onClick={() => signOut({ callbackUrl: "/login" })}>
        Logout
      </button>
    </div>
  );
}
