import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { subscribeToNewsletter } from "../server-fns/newsletter";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    links: [{ rel: "canonical", href: "https://indigenousbeacon.com/" }],
    meta: [{ name: "og:type", content: "website" }],
  }),
});

/* ─── SVG Icon Components ─── */

function NewspaperIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9" />
      <path d="M10 7h6" />
      <path d="M10 11h6" />
      <path d="M10 15h4" />
      <path d="M6 7h.01" />
    </svg>
  );
}

function StorytellingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
      <polygon points="10 9 16 12 10 15 10 9" />
    </svg>
  );
}

function EducationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8 text-ochre/40"
      aria-hidden="true"
    >
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  );
}

/* ─── Section Component ─── */

function ContentCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <article className="group rounded-2xl border border-earth/10 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="mb-4 inline-flex rounded-xl bg-turquoise/10 p-3 text-turquoise">
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-bold text-earth">{title}</h3>
      <p className="leading-relaxed text-earth-light/80">{description}</p>
    </article>
  );
}

/* ─── Membership Button ─── */

function MembershipButton({ href, label }: { href: string; label: string }) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full rounded-full bg-turquoise px-6 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-turquoise-dark"
        >
          {label}
        </a>
      );
    }

/* ─── Newsletter Form ─── */

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [unavailable, setUnavailable] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");
    setUnavailable(false);

    try {
      const data = await subscribeToNewsletter({ data: { email: email.trim() } });

      if (data.success) {
        setStatus("success");
        setMessage(data.message);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message);
        setUnavailable(Boolean((data as { unavailable?: boolean }).unavailable));
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div>
      <form
        className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row"
        onSubmit={handleSubmit}
      >
        <label htmlFor="email-input" className="sr-only">
          Email address
        </label>
        <input
          id="email-input"
          type="email"
          required
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error" || status === "success") setStatus("idle");
          }}
          disabled={status === "loading"}
          className="flex-1 rounded-full border border-earth/20 bg-white px-6 py-3.5 text-earth placeholder:text-earth-light/40 focus:border-turquoise focus:outline-none focus:ring-2 focus:ring-turquoise/20 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full bg-crimson px-8 py-3.5 font-medium text-white shadow-md transition-all hover:bg-crimson-light hover:shadow-lg disabled:opacity-50"
        >
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </button>
      </form>
      {message && (
        <p
          className={`mt-3 text-sm ${
            status === "success" ? "text-turquoise" : "text-crimson"
          }`}
        >
          {message}
        </p>
      )}
      {unavailable && (
        <p className="mt-2 text-sm text-earth-light/85">
          In the meantime you can{" "}
          <a
            className="font-medium text-turquoise underline underline-offset-2 hover:text-turquoise-dark"
            href={`mailto:the-indigenous-beacon-ace6ceac@ctomail.io?subject=${encodeURIComponent(
              "Newsletter signup",
            )}`}
          >
            email us
          </a>{" "}
          and we will add you to the list by hand.
        </p>
      )}
    </div>
  );
}

/* ─── The eight live articles, listed on the home page ─── */

const LIVE_ARTICLES = [
  {
    slug: "/article/why-we-exist",
    kicker: "About this site",
    title: "Why The Indigenous Beacon Exists",
    line: "What this site is for, what it is not, and what it is trying to do that mainstream coverage does not.",
  },
  {
    slug: "/article/what-does-it-mean-to-be-native-today",
    kicker: "Culture & Identity",
    title: "What Does It Mean to Be Native Today?",
    line: "An introduction to the complexity, diversity and resilience of contemporary Native American identity.",
  },
  {
    slug: "/article/land-back-what-it-really-means",
    kicker: "Policy Explainer",
    title: "Land Back: What It Really Means",
    line: "The movement to return land to Indigenous stewardship — what it is, what it is not, and the returns that are documented.",
  },
  {
    slug: "/article/teaching-native-history-beyond-november",
    kicker: "Education",
    title: "Teaching Native History Beyond November",
    line: "How teachers can put Indigenous perspectives into the classroom all year, with sources a school board can check.",
  },
  {
    slug: "/article/indigenous-language-revitalization",
    kicker: "Language",
    title: "Speaking the Language Home",
    line: "Communities reviving languages that were forced into silence, and what the work actually takes.",
  },
  {
    slug: "/article/native-food-sovereignty",
    kicker: "Culture & Storytelling",
    title: "The Three Sisters Return: Native Food Sovereignty",
    line: "Seed rematriation and community gardens — rebuilding food systems that nourish both people and land.",
  },
  {
    slug: "/article/icwa-after-brackeen",
    kicker: "Law & Sovereignty",
    title: "ICWA After Brackeen",
    line: "The Indian Child Welfare Act survived the Supreme Court in 2023. Here is what it requires of state agencies.",
  },
  {
    slug: "/article/indian-boarding-schools-federal-record",
    kicker: "History",
    title: "What the Federal Record Shows About Boarding Schools",
    line: "408 schools, 431 sites, more than 500 documented child deaths at 19 of them — from the government's own investigation.",
  },
];

/* ─── Home Page Component ─── */

function Home() {
  return (
    <>
      {/* ─────── Navigation ─────── */}
      <header className="fixed top-0 z-50 w-full border-b border-earth/10 bg-cream/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <a
            href="/"
            className="font-serif text-xl font-bold tracking-tight text-earth"
          >
            <span className="text-ochre">✦</span> The Indigenous Beacon
          </a>
          <div className="hidden items-center gap-8 sm:flex">
            <a
              href="#mission"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              Mission
            </a>
            <a
              href="#content"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              What We Cover
            </a>
            <Link
              to="/articles"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              Articles
            </Link>
            <Link
              to="/write-for-us"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              Write for Us
            </Link>
            <Link
              to="/educators"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              For Educators
            </Link>
            <a
              href="#join"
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
              <a href="#mission" className="rounded-lg px-3 py-2 text-sm font-medium text-earth-light/85 hover:bg-cream-dark hover:text-earth">Mission</a>
              <a href="#content" className="rounded-lg px-3 py-2 text-sm font-medium text-earth-light/85 hover:bg-cream-dark hover:text-earth">What We Cover</a>
              <Link to="/articles" className="rounded-lg px-3 py-2 text-sm font-medium text-earth-light/85 hover:bg-cream-dark hover:text-earth">Articles</Link>
              <Link to="/write-for-us" className="rounded-lg px-3 py-2 text-sm font-medium text-earth-light/85 hover:bg-cream-dark hover:text-earth">Write for Us</Link>
              <Link to="/educators" className="rounded-lg px-3 py-2 text-sm font-medium text-earth-light/85 hover:bg-cream-dark hover:text-earth">For Educators</Link>
              <a href="#join" className="rounded-full bg-turquoise px-4 py-2 text-center text-sm font-medium text-white hover:bg-turquoise-dark">Join Us</a>
            </div>
          </details>
        </nav>
      </header>

      {/* ─────── Hero Section ─────── */}
      <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center sm:px-10">
        {/* Decorative background elements */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-ochre/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-turquoise/5 blur-3xl" />
          <div className="absolute top-1/3 left-1/4 h-2 w-2 rounded-full bg-ochre/30" />
          <div className="absolute top-1/2 right-1/3 h-3 w-3 rounded-full bg-turquoise/20" />
          <div className="absolute bottom-1/3 right-1/4 h-1.5 w-1.5 rounded-full bg-crimson/20" />
        </div>

        <div className="relative z-10 max-w-4xl">
          <span className="mb-6 inline-block rounded-full bg-ochre/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-ochre-ink">
            Native-Led Media &amp; Education
          </span>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-earth">The Indigenous</span>
            <br />
            <span className="text-ochre">Beacon</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-earth-light/80 sm:text-xl">
            Explaining Native American history, policy and life today —
            reported from sources you can check, and corrected in public when
            we get it wrong.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#join"
              className="inline-flex items-center gap-2 rounded-full bg-earth px-8 py-3.5 font-medium text-white shadow-lg transition-all hover:bg-earth-light hover:shadow-xl"
            >
              Support Our Mission
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a
              href="#content"
              className="inline-flex items-center gap-2 rounded-full border border-earth/20 px-8 py-3.5 font-medium text-earth transition-all hover:bg-earth hover:text-white hover:border-earth"
            >
              Explore Our Work
            </a>
            <Link
              to="/article/why-we-exist"
              className="text-sm font-medium text-ochre underline underline-offset-4 transition-colors hover:text-ochre-dark"
            >
              Read Our Launch Story →
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
          <svg className="h-6 w-6 text-earth-light/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ─────── Mission Section ─────── */}
      <section
        id="mission"
        className="section-padding relative overflow-hidden bg-earth"
      >
        {/* Decorative pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-5" aria-hidden="true">
          <div className="absolute top-0 right-0 h-64 w-64 border-r-2 border-t-2 border-ochre/30 rounded-tr-[100px]" />
          <div className="absolute bottom-0 left-0 h-64 w-64 border-b-2 border-l-2 border-turquoise/30 rounded-bl-[100px]" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-ochre/20 px-4 py-1 text-xs font-semibold tracking-widest uppercase text-ochre-light">
              Our Mission
            </span>
            <h2 className="section-heading mb-6 text-white">
              Truth, told by those who live it
            </h2>
            <p className="text-lg leading-relaxed text-cream-dark/80">
              For generations, Native American stories have been told by
              outsiders — filtered, distorted, or erased entirely. The Indigenous
              Beacon exists to change that. We are a Native-led platform
              dedicated to accurate, respectful, and powerful storytelling that
              centers Indigenous perspectives.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ochre/20 text-ochre-light">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">Amplify</h3>
              <p className="text-cream-dark/70">
                Center Native voices in conversations about history, culture, and
                the issues that matter today.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-turquoise/20 text-turquoise-light">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">Educate</h3>
              <p className="text-cream-dark/70">
                Explain the law, history and policy behind the headlines, sourced
                well enough for a teacher to put in front of a class.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-crimson/20 text-crimson-light">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.048 8.287 8.287 0 0 0 9 9.6a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">Connect</h3>
              <p className="text-cream-dark/70">
                Build bridges between Indigenous communities and the broader
                public through genuine understanding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── Content Pillars Section ─────── */}
      <section id="content" className="section-padding mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-turquoise/10 px-4 py-1 text-xs font-semibold tracking-widest uppercase text-turquoise">
            What We Cover
          </span>
          <h2 className="section-heading mb-6 text-earth">
            What we publish, and what we do not
          </h2>
          <p className="text-lg leading-relaxed text-earth-light/85">
            We are early, and we would rather tell you that than describe a
            publication we have not built yet. Here is the honest list.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ContentCard
            icon={<NewspaperIcon />}
            title="Sourced explainers"
            description="Law, policy and history explained from documents you can check yourself — statutes, court opinions and government reports. Eight pieces published so far."
          />
          <ContentCard
            icon={<StorytellingIcon />}
            title="A visible record of our mistakes"
            description="Corrections are dated and shown, and withdrawn pieces stay online with a notice. Our standards and our correction log are public."
          />
          <ContentCard
            icon={<EducationIcon />}
            title="For classrooms"
            description="Our explainers are written to be read by students. Teachers and librarians can tell us what their curriculum needs — we read every message."
          />
          <ContentCard
            icon={<VideoIcon />}
            title="Not built yet"
            description="No video, no podcast, no lesson plans, no curriculum packs. When any of those exists, this card will describe it instead of promising it."
          />
        </div>
      </section>

      {/* ─────── Read Section ─────── */}
      <section id="read" className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-turquoise/10 px-4 py-1 text-xs font-semibold tracking-widest uppercase text-turquoise">
              Read
            </span>
            <h2 className="section-heading mb-4 text-earth">
              Eight pieces, all of them sourced
            </h2>
            <p className="text-lg leading-relaxed text-earth-light/85">
              Every explainer below was checked against the document it cites —
              and where a figure could not be traced, we say so in the text
              instead of printing the number.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {LIVE_ARTICLES.map((a) => (
              <Link
                key={a.slug}
                to={a.slug}
                className="group flex flex-col rounded-2xl border border-earth/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="mb-2 text-xs font-semibold tracking-widest uppercase text-ochre-ink">
                  {a.kicker}
                </span>
                <h3 className="mb-2 font-serif text-lg font-bold text-earth transition-colors group-hover:text-ochre-ink">
                  {a.title}
                </h3>
                <p className="text-sm leading-relaxed text-earth-light/85">
                  {a.line}
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-earth-light/85">
            <Link to="/articles" className="font-medium text-turquoise underline underline-offset-2">
              All articles, including the five we withdrew
            </Link>{" "}
            — each one listed with the reason it came down.
          </p>
        </div>
      </section>

      {/* ─────── Editorial Rule Section ─────── */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-4xl text-center">
          <QuoteIcon />
          <blockquote className="mx-auto max-w-3xl">
            <p className="text-2xl font-serif italic leading-relaxed text-earth sm:text-3xl">
              No figure and no quotation goes on this site unless we can point to
              the document it came from. When we cannot find that document, we
              describe what is known instead of dressing it up as a number.
            </p>
          </blockquote>
          <div className="mt-8">
            <p className="font-semibold text-earth">— The rule this site runs on</p>
            <p className="mt-2 text-sm text-earth-light/85">
              We wrote it after publishing things we could not source.{" "}
              <a href="/corrections" className="underline hover:text-ochre">
                Every correction is logged here.
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ─────── Join / Membership CTA ─────── */}
      <section
        id="join"
        className="section-padding relative overflow-hidden"
      >
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-ochre/5 via-transparent to-turquoise/5" />
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-crimson/10 px-4 py-1 text-xs font-semibold tracking-widest uppercase text-crimson">
            Get Involved
          </span>
          <h2 className="section-heading mb-6 text-earth">
            Get new pieces by email
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-earth-light/85">
            There is no newsletter yet. The form below is built but not
            connected to a list, so it will tell you so and offer to add you by
            hand. We are not running events either — when there is anything to
            announce, it will be here first.
          </p>

          <NewsletterForm />

          <p className="mt-4 text-sm text-earth-light/50">
            The list is not connected yet, so nothing is being sent and no address is being stored.
          </p>

          {/* Support options — one-time contributions */}
          <div className="mt-16">
            <h3 className="mb-3 font-serif text-2xl font-bold text-earth">
              Support the Beacon
            </h3>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-earth-light/85">
              Every amount below is a <strong>one-time contribution</strong> — you
              are charged once, and there is no automatic renewal. Choose the
              level that fits, and thank you for backing Native-led journalism.
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="flex flex-col rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-lg font-bold text-earth">Supporter</h3>
              <div className="mb-4">
                <p className="text-2xl font-bold text-turquoise">$5</p>
                <p className="text-xs text-earth-light/85">one-time contribution</p>
              </div>
              <ul className="mb-6 flex-1 space-y-2 text-left text-sm text-earth-light/85">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-ochre">✦</span> Pays part of the hours
                  spent checking one piece against its sources
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-ochre">✦</span> Buys no access — the site
                  is free and carries no ads
                </li>
              </ul>
              <div className="flex flex-col items-center gap-2">
                <MembershipButton href="https://buy.stripe.com/7sYeVd3ms9t5esj9VJ3Nm00" label="$5 once" />
                <a
                  href="https://buy.stripe.com/4gM00jaOU20D3NF8RF3Nm03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-earth-light/85 underline underline-offset-2 transition-colors hover:text-earth"
                >
                  or contribute $50
                </a>
              </div>
            </div>

            <div className="relative flex flex-col rounded-2xl border-2 border-turquoise bg-white p-6 shadow-md">
              <h3 className="mb-2 text-lg font-bold text-earth">Beacon</h3>
              <div className="mb-4">
                <p className="text-2xl font-bold text-turquoise">$15</p>
                <p className="text-xs text-earth-light/85">one-time contribution</p>
              </div>
              <ul className="mb-6 flex-1 space-y-2 text-left text-sm text-earth-light/85">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-ochre">✦</span> Pays more of that
                  checking time
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-ochre">✦</span> Buys no access either —
                  same site, same articles
                </li>
              </ul>
              <div className="flex flex-col items-center gap-2">
                <MembershipButton href="https://buy.stripe.com/28E28rcX220D3NF7NB3Nm01" label="$15 once" />
                <a
                  href="https://buy.stripe.com/fZu8wP6yE5cP6ZRgk73Nm04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-earth-light/85 underline underline-offset-2 transition-colors hover:text-earth"
                >
                  or contribute $150
                </a>
              </div>
            </div>

            <div className="flex flex-col rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-lg font-bold text-earth">Elder</h3>
              <div className="mb-4">
                <p className="text-2xl font-bold text-turquoise">$30</p>
                <p className="text-xs text-earth-light/85">one-time contribution</p>
              </div>
              <ul className="mb-6 flex-1 space-y-2 text-left text-sm text-earth-light/85">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-ochre">✦</span> The largest single amount
                  we ask for
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-ochre">✦</span> Still buys no access — it
                  pays for the next article
                </li>
              </ul>
              <div className="flex flex-col items-center gap-2">
                <MembershipButton href="https://buy.stripe.com/cNicN58GM0Wz6ZRfg33Nm02" label="$30 once" />
                <a
                  href="https://buy.stripe.com/9B63cvf5agVxfwn3xl3Nm05"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-earth-light/85 underline underline-offset-2 transition-colors hover:text-earth"
                >
                  or contribute $300
                </a>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-earth-light/85">
            None of these are memberships, and none of them unlock anything.
            There is no members' area, no newsletter, no events and no licensing
            yet. The payment page is run by Stripe and its headings still say
            &ldquo;membership&rdquo; and &ldquo;monthly&rdquo;: they are wrong,
            you are charged once, and nothing renews. If any of that changes, this page will say so before it says
            anything else.
          </p>
        </div>
      </section>

      {/* ─────── Footer ─────── */}
      <footer className="border-t border-earth/10 bg-earth px-6 py-12 text-cream-dark/70 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="lg:col-span-2">
              <a href="/" className="font-serif text-xl font-bold text-white">
                <span className="text-ochre-light">✦</span> The Indigenous Beacon
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-dark/60">
                A Native-led publication explaining Native American history, policy
                and life today — reported from sources you can check, and corrected
                in public when we get it wrong.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold tracking-wider uppercase text-white">
                Explore
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#mission" className="transition-colors hover:text-ochre-light">
                    Our Mission
                  </a>
                </li>
                <li>
                  <a href="#content" className="transition-colors hover:text-ochre-light">
                    What We Cover
                  </a>
                </li>
                <li>
                  <a href="/articles" className="transition-colors hover:text-ochre-light">
                    Articles
                  </a>
                </li>
                <li>
                  <a href="/educators" className="transition-colors hover:text-ochre-light">
                    For Educators
                  </a>
                </li>
                <li>
                  <a href="/about" className="transition-colors hover:text-ochre-light">
                    About
                  </a>
                </li>
                <li>
                  <a href="#join" className="transition-colors hover:text-ochre-light">
                    Support Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="mb-4 text-sm font-semibold tracking-wider uppercase text-white">
                Connect
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/rss.xml" className="transition-colors hover:text-ochre-light">
                    RSS feed
                  </a>
                </li>
                <li>
                  <a href="/about" className="transition-colors hover:text-ochre-light">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-cream-dark/60">
            &copy; {new Date().getFullYear()} The Indigenous Beacon. All rights
            reserved.
          </div>
        </div>
      </footer>
    </>
  );
}