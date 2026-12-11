import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-start justify-center px-5">
      <p className="label">Error 404</p>
      <h1 className="display mt-2 text-5xl">Page not found</h1>
      <p className="mt-3 text-muted">That page doesn&apos;t exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-6">
        Back to dashboard
      </Link>
    </main>
  );
}
