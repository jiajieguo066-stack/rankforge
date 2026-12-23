import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <Link href="/" className="mt-4 text-sm underline">Back to home</Link>
    </div>
  );
}
