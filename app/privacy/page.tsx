import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — LockIn",
  description: "Privacy policy for the LockIn Chrome extension.",
};

export default function PrivacyPage() {
  return (
    <article className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-[var(--muted)]">Last updated: June 30, 2026</p>
      </header>

      <section className="space-y-4">
        <p>
          LockIn is a Chrome extension that helps you stay focused by starting timed focus sessions
          and limiting distracting websites. This privacy policy explains what data LockIn uses and
          how it is handled.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>
          LockIn stores focus session settings, timer state, blocked site preferences, and basic
          extension settings only to make the extension work. This data is stored locally in your
          browser using Chrome extension storage, unless a future cloud sync feature is added.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">What we do not do</h2>
        <ul className="list-inside list-disc space-y-2 text-[var(--muted)]">
          <li>LockIn does not sell user data.</li>
          <li>LockIn does not use user data for ads.</li>
          <li>LockIn does not use analytics.</li>
          <li>
            LockIn does not read page contents, passwords, messages, or personal files.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Tab access</h2>
        <p>
          LockIn may access tab URLs only to detect distracting websites during an active focus
          session. LockIn does not read page contents, passwords, messages, or personal files.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Focus sounds</h2>
        <p>
          If LockIn plays audio or focus sounds, they are used only for focus and timer features
          (for example, session start/end alerts or ambient focus sounds). LockIn does not use
          audio for advertising or tracking.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Data storage</h2>
        <p>
          Your settings and session data remain on your device in Chrome extension storage. LockIn
          does not transmit this data to external servers unless you explicitly enable a future
          cloud sync feature, if one is offered.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Changes to this policy</h2>
        <p>
          We may update this privacy policy from time to time. Changes will be posted on this page
          with an updated date.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p>
          If you have questions about this privacy policy, contact us at{" "}
          <a href="mailto:YOUR_EMAIL_HERE">YOUR_EMAIL_HERE</a>.
        </p>
      </section>
    </article>
  );
}
