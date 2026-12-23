"use client";

import { useState } from "react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { Logo } from "@/components/logo";
import { Button, Card, Field, Input } from "@/components/ui";

export default function LoginPage() {
  const [email, setEmail] = useState<string>(brand.demo.email);
  const [password, setPassword] = useState<string>(brand.demo.password);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Could not sign in.");
      return;
    }
    window.location.href = "/app";
  };

  const demo = async () => {
    const res = await fetch("/api/auth/demo", { method: "POST" });
    await res.json().catch(() => null);
    if (res.ok) window.location.assign("/app");
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center bg-paper-2/50 px-5">
      <Link href="/"><Logo /></Link>
      <Card className="mt-6 p-6">
        <h1 className="text-3xl">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Use the demo account or your own workspace.</p>
        <form className="mt-5 space-y-3" onSubmit={submit}>
          <Field label="Email"><Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" /></Field>
          <Field label="Password"><Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" /></Field>
          {error && <p className="text-sm text-[#9f1239]">{error}</p>}
          <Button className="w-full" type="submit">Sign in</Button>
        </form>
        <Button className="mt-3 w-full" variant="secondary" onClick={demo}>Open demo workspace</Button>
        <p className="mt-4 text-sm text-muted">No account? <Link href="/signup" className="underline">Create one</Link></p>
      </Card>
    </div>
  );
}
