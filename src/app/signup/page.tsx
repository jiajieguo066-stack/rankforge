"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button, Card, Field, Input } from "@/components/ui";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Could not create account.");
      return;
    }
    window.location.href = "/app/dna";
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5">
      <Link href="/"><Logo /></Link>
      <Card className="mt-6 p-6">
        <h1 className="text-3xl">Create a workspace</h1>
        <form className="mt-5 space-y-3" onSubmit={submit}>
          <Field label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label="Email"><Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" /></Field>
          <Field label="Password"><Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" /></Field>
          {error && <p className="text-sm text-[#9f1239]">{error}</p>}
          <Button className="w-full" type="submit">Create workspace</Button>
        </form>
        <p className="mt-4 text-sm text-muted">Already have an account? <Link href="/login" className="underline">Sign in</Link></p>
      </Card>
    </div>
  );
}
