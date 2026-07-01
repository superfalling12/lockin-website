import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "LockIn",
  description:
    "LockIn helps users stay focused by starting timed focus sessions and limiting distracting websites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-[var(--border)] bg-white">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold text-[var(--foreground)] no-underline hover:no-underline">
              LockIn
            </Link>
            <nav className="flex gap-6 text-sm">
              <Link href="/">Home</Link>
              <Link href="/privacy">Privacy</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <footer className="border-t border-[var(--border)] bg-white">
          <div className="mx-auto flex max-w-3xl flex-col gap-2 px-6 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} LockIn</p>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
