"use client";


import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";


function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");


  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");


    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });


    if (res.error) {
      // Map error messages to custom user-friendly text
      const errorMessages = {
        "Invalid credentials": "Invalid email or password",
        "Email and password are required": "Please enter both email and password",
        "CredentialsSignin": "Invalid email or password",
      };


      setErrorMsg(errorMessages[res.error] || "An error occurred during login");
    } else {
      router.push(callbackUrl);
    }
  }


  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h1>Login</h1>


      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}


      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Email</label>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required style={{width:"100%"}} />
        </div>


        <div style={{ marginBottom: "1rem" }}>
          <label>Password</label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required style={{width:"100%"}} />
        </div>


        <button type="submit">Login</button>
      </form>
      <div>
        <Link href="/register" style={{ color: "blue", textDecoration: "underline" }}>
          Go to Register
        </Link>
      </div>
    </div>
  );
}


export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ maxWidth: 400, margin: "2rem auto" }}>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}

