import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — The Indigenous Beacon" },
      {
        name: "description",
        content:
          "Learn about The Indigenous Beacon — a Native-led digital media and education platform amplifying Indigenous voices through journalism, storytelling, and education.",
      },
      { name: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://indigenousbeacon.com/about" }],
  }),
});


function ValueCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-xl border border-earth/10 bg-white p-6 shadow-sm">
      <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-turquoise/10 text-turquoise">
        {icon}
      </div>
      <div>
        <h3 className="mb-1 font-bold text-earth">{title}</h3>
        <p className="text-sm leading-relaxed text-earth-light/85">
          {description}
        </p>
      </div>
    </div>
  );
}

function About() {
  const [name, setContactName] = useState("");
  const [email, setContactEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <>
      {/* ─────── Navigation ─────── */}
      <header className="fixed top-0 z-50 w-full border-b border-earth/10 bg-cream/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <Link
            to="/"
            className="font-serif text-xl font-bold tracking-tight text-earth"
          >
            <span className="text-ochre">✦</span> The Indigenous Beacon
          </Link>
          <div className="hidden items-center gap-8 sm:flex">
            <Link
              to="/"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-ochre-ink transition-colors"
            >
              About
            </Link>
            <a
              href="/#join"
              className="rounded-full bg-turquoise px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-turquoise-dark"
            >
              Join Us
            </a>
          </div>
          {/* Mobile menu button */}
          <details className="sm:hidden">
            <summary className="list-none cursor-pointer p-1 text-earth-light hover:text-earth">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <div className="absolute right-4 top-full mt-2 flex w-48 flex-col gap-2 rounded-xl border border-earth/10 bg-white p-4 shadow-lg">
              <Link to="/" className="rounded-lg px-3 py-2 text-sm font-medium text-earth-light/85 hover:bg-cream-dark hover:text-earth">Home</Link>
              <Link to="/about" className="rounded-lg px-3 py-2 text-sm font-medium text-ochre-ink hover:bg-cream-dark">About</Link>
              <a href="/#join" className="rounded-full bg-turquoise px-4 py-2 text-center text-sm font-medium text-white hover:bg-turquoise-dark">Join Us</a>
            </div>
          </details>
        </nav>
      </header>

      {/* ─────── Hero ─────── */}
      <section className="relative flex min-h-[50vh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center sm:px-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-ochre/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-turquoise/5 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <span className="mb-4 inline-block rounded-full bg-ochre/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-ochre-ink">
            About Us
          </span>
          <h1 className="section-heading mb-6 text-earth">
            Our story, our mission, our community
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-earth-light/85">
            The Indigenous Beacon was founded to fill a critical gap in media — a
            space where Native American stories are told by Native voices, with
            the depth, accuracy, and respect they deserve.
          </p>
        </div>
      </section>

      {/* ─────── Our Story ─────── */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-4xl">
          <h2 className="section-heading mb-8 text-earth">Our Story</h2>
          <div className="space-y-5 text-lg leading-relaxed text-earth-light/80">
            <p>
              The Indigenous Beacon was started in 2026 for one narrow purpose: to
              publish writing about Native nations that a reader can check. Where
              we make a factual claim, it should trace to something you can open —
              a statute, a court opinion, a government report, a land record.
            </p>
            <p>
              The reason is specific. A great deal of what gets published about
              Native communities is written by outsiders and repeats figures
              nobody can trace. We have done that ourselves: five of our own
              pieces carried quotations and claims we could not support, and we
              withdrew them. They are named, with the reasons, on our{" "}
              <Link
                to="/corrections"
                className="font-medium text-turquoise-dark underline underline-offset-2"
              >
                corrections page
              </Link>
              .
            </p>
            <p>
              So we will not describe a newsroom we do not have. There is no paid
              staff, no reporter on assignment, and no contributor budget. What
              exists is eight published explainers and a written standard for how
              a claim earns its place here.
            </p>
            <p>
              What we are working toward is an editor with the authority to reject
              a piece, and Native writers paid properly for their work. Until
              both exist, this site will keep saying so on every page where it
              matters.
            </p>
          </div>
        </div>
      </section>

      {/* ─────── Mission & Values ─────── */}
      <section className="section-padding">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="section-heading mb-6 text-earth">
              What we hold ourselves to
            </h2>
            <p className="text-lg leading-relaxed text-earth-light/85">
              Not aspirations — the working rules the articles on this site are
              supposed to meet. Where we fall short, the corrections page records
              it.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-4">
            <ValueCard
              title="Sources a reader can open"
              description="Every figure should trace to a document we can name. Where we cannot name one, we describe the finding instead of quoting a number we cannot defend."
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Zm-7.518-.267A8.25 8.25 0 1 1 20.25 10.5M8.288 14.212A5.25 5.25 0 1 1 17.25 10.5" />
                </svg>
              }
            />
            <ValueCard
              title="No quotation without a person"
              description="We do not put words in anyone's mouth. A quote carries a named, on-the-record source we can produce — or it comes out of the piece."
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              }
            />
            <ValueCard
              title="Corrections in public"
              description="Corrections are dated and visible, and withdrawn pieces stay online with a notice. Deleting them would hide the record we are asking you to trust."
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                </svg>
              }
            />
            <ValueCard
              title="Nobody works for free here"
              description="We do not advertise contributor rates we cannot pay, and we do not ask Native writers to write for exposure. Until there is a budget, we say whose work you are reading."
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                </svg>
              }
            />
            <ValueCard
              title="What we have not built"
              description="No video, no podcast, no lesson plans, no curriculum packs. When any of those exists, we will describe it here — not before."
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.048 8.287 8.287 0 0 0 9 9.6a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* ─────── Who Makes This ─────── */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-3xl">
          <h2 className="section-heading mb-6 text-center text-earth">
            Who makes this
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-earth-light/85">
            <p>
              <strong className="text-earth">
                There is no newsroom here yet.
              </strong>{" "}
              The Indigenous Beacon is run by its founder. We have no employed
              staff, no reporters on assignment, and no named editorial team — so
              this page does not list any. Earlier versions of this page carried
              six colleagues with names, job titles and credentials. None of those
              people exist; the profiles were invented. We have removed them and
              we are sorry they were ever published.
            </p>
            <p>
              That has consequences you should weigh when you read us. Every
              article currently live was written and checked by the same person,
              which is how five pieces with quotations we could not support
              reached this site. Those five are withdrawn and named on our{" "}
              <Link
                to="/corrections"
                className="font-medium text-turquoise-dark underline underline-offset-2"
              >
                corrections page
              </Link>
              , along with the standard the remaining work is now held to.
            </p>
            <p>
              What we want next is an editor with the standing to reject a piece,
              and Native writers paid for their work. Neither exists yet. When
              someone joins, they will be listed here under their own name, with
              their own words and their own nation — not ours written for them.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-earth/10 bg-white p-6">
            <h3 className="mb-2 font-bold text-earth">Write to us instead</h3>
            <p className="text-earth-light/85">
              If you are a writer, editor, teacher or translator who wants to work
              with us, or if something here is wrong,{" "}
              <a
                href="mailto:the-indigenous-beacon-ace6ceac@ctomail.io?subject=Working%20with%20The%20Indigenous%20Beacon"
                className="font-medium text-turquoise-dark underline underline-offset-2"
              >
                email us
              </a>
              . We answer personally, and we do not promise payment we cannot make.
            </p>
          </div>
        </div>
      </section>

      {/* ─────── Contact ─────── */}
      <section className="section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-heading mb-6 text-earth">Get in Touch</h2>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-earth-light/85">
            Have a story idea, feedback, or want to collaborate? We'd love to
            hear from you. Write to us using the information below.
          </p>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-ochre/10 text-ochre">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>
              <h3 className="mb-1 font-bold text-earth">Email</h3>
              <p className="text-sm text-earth-light/85">the-indigenous-beacon-ace6ceac@ctomail.io</p>
            </div>

            <div className="rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-turquoise/10 text-turquoise">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </div>
              <h3 className="mb-1 font-bold text-earth">Location</h3>
              <p className="text-sm text-earth-light/85">Turtle Island (North America)</p>
            </div>

            <div className="rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-crimson/10 text-crimson">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <h3 className="mb-1 font-bold text-earth">Follow</h3>
              <p className="text-sm text-earth-light/85">
                <a href="/rss.xml" className="text-turquoise-dark underline underline-offset-2">
                  RSS feed
                </a>{" "}
                — we have no social accounts yet, and we will not list one until
                it exists.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-earth/10 bg-white p-8 shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-earth">Send us a message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const subject = encodeURIComponent(
                  `Website message from ${name || "a reader"}`,
                );
                const body = encodeURIComponent(
                  `${message}\n\n— ${name}\nReply to: ${email}`,
                );
                window.location.href = `mailto:the-indigenous-beacon-ace6ceac@ctomail.io?subject=${subject}&body=${body}`;
                setSent(true);
              }}
              className="space-y-4 text-left"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-earth">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full rounded-xl border border-earth/20 bg-cream px-4 py-2.5 text-earth placeholder:text-earth-light/40 focus:border-turquoise focus:outline-none focus:ring-2 focus:ring-turquoise/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-earth">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full rounded-xl border border-earth/20 bg-cream px-4 py-2.5 text-earth placeholder:text-earth-light/40 focus:border-turquoise focus:outline-none focus:ring-2 focus:ring-turquoise/20"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-earth">Message</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-earth/20 bg-cream px-4 py-2.5 text-earth placeholder:text-earth-light/40 focus:border-turquoise focus:outline-none focus:ring-2 focus:ring-turquoise/20"
                  placeholder="Tell us about your story idea, collaboration, or feedback..."
                />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-earth px-8 py-3 font-medium text-white shadow transition-colors hover:bg-earth-light hover:shadow-md">
                Open in your email app
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12L3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.876L5.999 12Zm0 0h7.5" />
                </svg>
              </button>
              {sent && (
                <p className="text-sm text-earth-light/85">
                  Your email app should have opened with this message ready to
                  send — press send there and it reaches us. If nothing opened,
                  email{" "}
                  <a
                    className="font-medium text-turquoise underline underline-offset-2"
                    href="mailto:the-indigenous-beacon-ace6ceac@ctomail.io"
                  >
                    the-indigenous-beacon-ace6ceac@ctomail.io
                  </a>{" "}
                  directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ─────── Footer ─────── */}
      <footer className="border-t border-earth/10 bg-earth px-6 py-12 text-cream-dark/70 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link to="/" className="font-serif text-xl font-bold text-white">
                <span className="text-ochre-light">✦</span> The Indigenous Beacon
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-dark/60">
                A Native-led publication explaining Native American history, policy
                and life today — reported from sources you can check, and corrected
                in public when we get it wrong.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold tracking-wider uppercase text-white">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="transition-colors hover:text-ochre-light">Home</Link></li>
                <li><Link to="/about" className="transition-colors hover:text-ochre-light">About</Link></li>
                <li><a href="/educators" className="transition-colors hover:text-ochre-light">For Educators</a></li>
                <li><a href="/corrections" className="transition-colors hover:text-ochre-light">Corrections</a></li>
                <li><a href="/#join" className="transition-colors hover:text-ochre-light">Support Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold tracking-wider uppercase text-white">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/rss.xml" className="transition-colors hover:text-ochre-light">RSS feed</a></li>
                <li><a href="/about" className="transition-colors hover:text-ochre-light">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-cream-dark/60">
            &copy; {new Date().getFullYear()} The Indigenous Beacon. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}