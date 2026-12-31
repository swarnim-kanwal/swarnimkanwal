import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <h1>This page doesn’t exist.</h1>
      <p>The link may be old. Everything now lives on one page.</p>
      <Link href="/" className="btn btn-solid">
        Go to the homepage
      </Link>
    </main>
  );
}
