import Link from "next/link";

export const metadata = {
  title: "Privacy notice | Krishnaraj R.",
  description:
    "Privacy notice for project inquiries submitted through Krishnaraj R.'s portfolio.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-5 pb-24 pt-32 sm:px-8">
      <article className="mx-auto max-w-3xl text-zinc-300">
        <p className="font-mono text-[10px] uppercase tracking-[.2em] text-violet-300">
          Privacy
        </p>
        <h1 className="mt-4 text-5xl tracking-[-.06em] text-white">
          Privacy notice<span className="text-violet-300">.</span>
        </h1>
        <p className="mt-6 leading-7 text-zinc-400">
          This portfolio collects the information you choose to submit when you
          send a project inquiry, such as your name, email address, optional
          phone number, company and project details.
        </p>
        <div className="mt-10 space-y-8 leading-7">
          <section>
            <h2 className="text-xl text-white">Why it is collected</h2>
            <p className="mt-2">
              The information is used to understand your request and reply about
              the proposed project. Inquiry submissions are stored securely in
              the portfolio&apos;s contact database so they can be reviewed and
              answered. This site does not currently use analytics, advertising
              cookies or an authenticated dashboard.
            </p>
          </section>
          <section>
            <h2 className="text-xl text-white">Your choices</h2>
            <p className="mt-2">
              You can contact Krishnaraj at{" "}
              <a
                className="text-violet-300 underline"
                href="mailto:krishnarajr180@gmail.com"
              >
                krishnarajr180@gmail.com
              </a>{" "}
              to ask about correction or deletion of inquiry information, or to
              ask a privacy question.
            </p>
          </section>
          <section>
            <h2 className="text-xl text-white">Third parties</h2>
            <p className="mt-2">
              Contact inquiry data is stored in Supabase to provide the contact
              workflow. Do not include passwords, payment details or other
              unnecessary sensitive data in the form.
            </p>
          </section>
        </div>
        <Link className="mt-12 inline-block text-violet-300 underline" href="/">
          Return home
        </Link>
      </article>
    </main>
  );
}
