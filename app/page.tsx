import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">LockIn</h1>
        <p className="max-w-2xl text-lg text-[var(--muted)]">
          LockIn helps users stay focused by starting timed focus sessions and limiting distracting
          websites.
        </p>
      </section>

      <section className="space-y-4 rounded-xl border border-[var(--border)] bg-white p-8">
        <h2 className="text-xl font-semibold">Stay focused</h2>
        <ul className="list-inside list-disc space-y-2 text-[var(--muted)]">
          <li>Start timed focus sessions with a simple timer</li>
          <li>Block distracting websites while you work</li>
          <li>Keep your settings stored locally in your browser</li>
        </ul>
      </section>

      <p className="text-sm text-[var(--muted)]">
        Questions about your data? Read our{" "}
        <Link href="/privacy" className="font-medium">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
