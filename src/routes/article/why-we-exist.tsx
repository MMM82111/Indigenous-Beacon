import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/article/why-we-exist")({
  component: WhyWeExistArticle,
  head: () => ({
    meta: [
      { title: "Why The Indigenous Beacon Exists — The Indigenous Beacon" },
      {
        name: "description",
        content:
          "A Native-led platform for truth, told by those who live it. Read our launch story about why Indigenous representation in media matters.",
      },
      { name: "og:title", content: "Why The Indigenous Beacon Exists" },
      {
        name: "og:description",
        content:
          "A Native-led platform for truth, told by those who live it. Read our launch story.",
      },
      { name: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://indigenousbeacon.com/article/why-we-exist" }],
  }),
});

/* ─── Article Page ─── */

function WhyWeExistArticle() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"NewsArticle\", \"headline\": \"Why The Indigenous Beacon Exists\", \"description\": \"A Native-led platform for truth, told by those who live it. Read our launch story about why Indigenous representation in media matters.\", \"datePublished\": \"2026-07-15\", \"dateModified\": \"2026-07-15\", \"author\": {\"@type\": \"Organization\", \"name\": \"The Indigenous Beacon\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"The Indigenous Beacon\", \"url\": \"https://indigenousbeacon.com\"}, \"mainEntityOfPage\": {\"@type\": \"WebPage\", \"@id\": \"https://indigenousbeacon.com/article/why-we-exist\"}, \"url\": \"https://indigenousbeacon.com/article/why-we-exist\"}" }}
      />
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
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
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
              <Link to="/about" className="rounded-lg px-3 py-2 text-sm font-medium text-earth-light/85 hover:bg-cream-dark hover:text-earth">About</Link>
              <a href="/#join" className="rounded-full bg-turquoise px-4 py-2 text-center text-sm font-medium text-white hover:bg-turquoise-dark">Join Us</a>
            </div>
          </details>
        </nav>
      </header>

      {/* ─────── Article Hero ─────── */}
      <section className="relative flex min-h-[40vh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center sm:px-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-ochre/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-turquoise/5 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <span className="mb-4 inline-block rounded-full bg-ochre/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-ochre-ink">
            Launch Article
          </span>
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-earth sm:text-4xl md:text-5xl">
            Why The Indigenous Beacon Exists
          </h1>
          <p className="mb-6 text-lg font-medium italic text-earth-light/80">
            A Native-led platform for truth, told by those who live it.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-earth-light/85">
            <span>The Indigenous Beacon — one writer, no newsroom</span>
            <span aria-hidden="true">·</span>
            <time dateTime="2026-07-15">July 15, 2026</time>
          </div>
        </div>
      </section>

      {/* ─────── Article Content ─────── */}
      <article className="section-padding">
        <div className="prose-custom mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-earth-light/80">
            There is a story that America has been telling about Native peoples for
            more than five hundred years. It is a story written by colonizers,
            missionaries, historians, and Hollywood screenwriters — a story of
            vanishing cultures, tragic victims, and noble savages frozen in time.
            It is a story that has been told <em>about</em> us, but rarely{" "}
            <em>by</em> us.
          </p>
          <p className="text-lg font-semibold leading-relaxed text-earth">
            The Indigenous Beacon exists to change that.
          </p>

          <hr className="my-10 border-earth/10" />

          {/* The Stories That Go Untold */}
          <h2 className="mb-6 text-2xl font-bold text-earth sm:text-3xl">
            The Stories That Go Untold
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            Every day, Native communities across Turtle Island are living stories
            that the mainstream media never covers. The Diné weaver reviving
            ancestral patterns with contemporary designs. The youth-led water
            protectors defending sacred sites. The tribal college student becoming
            the first in their family to earn a PhD. The elders teaching
            endangered languages to a new generation over Zoom.
          </p>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            These are not stories of tragedy — they are stories of resilience,
            creativity, and thriving. Yet when Native Americans appear in national
            news, the narrative is often narrow and deficit-focused: poverty,
            addiction, Missing and Murdered Indigenous Women, boarding school
            trauma. These are real and urgent crises that deserve coverage. But
            they are not the <em>only</em> story.
          </p>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            The problem is not just <em>what</em> gets covered, but{" "}
            <em>who</em> does the covering. Native American journalists are a
            vanishingly small share of the people employed in American
            newsrooms — the annual diversity surveys that track the industry
            have consistently reported Native Americans as among the smallest
            groups in it. This
            means the vast majority of stories about Native communities are
            filtered through non-Native perspectives — well-intentioned but
            lacking the context, relationships, and cultural understanding that
            only lived experience can provide.
          </p>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            The result is a media landscape that consistently misrepresents,
            oversimplifies, or simply ignores the 574 federally recognized tribal
            nations and millions of Indigenous people living in the United States
            today.
          </p>

          <hr className="my-10 border-earth/10" />

          {/* A Different Kind of Platform */}
          <h2 className="mb-6 text-2xl font-bold text-earth sm:text-3xl">
            A Different Kind of Platform
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            The Indigenous Beacon is built on a simple premise:{" "}
            <strong className="text-earth">
              Native people should tell Native stories.
            </strong>
          </p>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            We are a publication rooted in Indigenous perspectives. Our
            journalism covers sovereignty, policy, environmental justice, and the
            issues that shape contemporary Native life. Our storytelling covers
            the artists, language keepers, chefs and innovators carrying
            traditions forward. We do not produce curriculum materials — that is
            the part of this we have not built. What a teacher can use today is
            the sourcing: every piece names the document, report or court record
            behind it, so it can be checked and handed to a class.
          </p>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            We are not here to replace existing Native media — organizations like
            Indian Country Today, Native News Online, and the Navajo Times have
            been doing vital work for years. We are here to <em>expand</em> the
            ecosystem: to reach new audiences, experiment with new formats, and
            build a bridge between journalism and education that currently does
            not exist.
          </p>

          <hr className="my-10 border-earth/10" />

          {/* Four Pillars, One Mission */}
          <h2 className="mb-6 text-2xl font-bold text-earth sm:text-3xl">
            What We Publish — and What We Have Not Built
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            Two of these exist today. Two do not, and they are marked as such.
          </p>

          <div className="mb-8 space-y-6">
            <div className="rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-earth">
                Reporting &amp; News
              </h3>
              <p className="text-base leading-relaxed text-earth-light/85">
                Original journalism covering the issues that matter to Native
                communities, from Supreme Court decisions on tribal sovereignty
                to the fight for clean water on reservations. We report with
                rigor and context, always centering Native perspectives.
              </p>
            </div>
            <div className="rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-earth">
                Culture &amp; Storytelling
              </h3>
              <p className="text-base leading-relaxed text-earth-light/85">
                Deeply human stories about Native life today: the artists,
                musicians, language revitalizers, and everyday people who are
                shaping Indigenous futures. We believe joy and creativity are as
                newsworthy as struggle and resistance.
              </p>
            </div>
            <div className="rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-earth">
                Education &amp; Curriculum — not built
              </h3>
              <p className="text-base leading-relaxed text-earth-light/85">
                There are no lesson plans, no curriculum packs and nothing
                aligned to state or national standards, because none of it has
                been made. We are not going to describe work we have not done.
                What a teacher can use today is the sourcing under each piece.
              </p>
            </div>
            <div className="rounded-2xl border border-earth/10 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-earth">
                Community &amp; Dialogue — not built
              </h3>
              <p className="text-base leading-relaxed text-earth-light/85">
                There are no events, no Q&amp;As and no members' area. There is
                no way to talk to us other than email. When any of that
                changes it will say so here.
              </p>
            </div>
          </div>

          <hr className="my-10 border-earth/10" />

          {/* What We Believe */}
          <h2 className="mb-6 text-2xl font-bold text-earth sm:text-3xl">
            What We Believe
          </h2>
          <div className="mb-6 space-y-4">
            <div className="flex gap-4 rounded-xl border border-earth/10 bg-cream p-5">
              <span className="mt-1 text-ochre" aria-hidden="true">✦</span>
              <p className="text-base leading-relaxed text-earth-light/80">
                <strong>We believe</strong> that storytelling is a form of
                sovereignty. When we control our own narratives, we reclaim our
                history and shape our future.
              </p>
            </div>
            <div className="flex gap-4 rounded-xl border border-earth/10 bg-cream p-5">
              <span className="mt-1 text-turquoise" aria-hidden="true">✦</span>
              <p className="text-base leading-relaxed text-earth-light/80">
                <strong>We believe</strong> that accurate representation matters
                — not just for Native people, but for everyone. A society that
                understands Indigenous history and contemporary life is better
                equipped to honor treaties, protect sacred lands, and build a
                more just future.
              </p>
            </div>
            <div className="flex gap-4 rounded-xl border border-earth/10 bg-cream p-5">
              <span className="mt-1 text-crimson" aria-hidden="true">✦</span>
              <p className="text-base leading-relaxed text-earth-light/80">
                <strong>We believe</strong> that education is the foundation of
                change. The reason most Americans know so little about Native
                peoples is not malice — it is absence. Absence from textbooks,
                from news coverage, from popular culture. We are here to fill
                that absence with truth.
              </p>
            </div>
            <div className="flex gap-4 rounded-xl border border-earth/10 bg-cream p-5">
              <span className="mt-1 text-sage" aria-hidden="true">✦</span>
              <p className="text-base leading-relaxed text-earth-light/80">
                <strong>We believe</strong> that Native communities face serious
                challenges <em>and</em> experience profound joy, creativity, and
                triumph. One does not cancel out the other.
              </p>
            </div>
          </div>

          <hr className="my-10 border-earth/10" />

          {/* An Invitation */}
          <h2 className="mb-6 text-2xl font-bold text-earth sm:text-3xl">
            An Invitation
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            If you are reading this, you are part of what comes next. Whether
            you are Native, non-Native, a student, an educator, a journalist, or
            simply someone who wants to understand the full story of this land
            and its people — you are welcome here.
          </p>
          <p className="mb-4 text-lg leading-relaxed text-earth-light/80">
            Subscribe to our newsletter. Share our stories. Bring our resources
            into your classroom. If you are able, become a member and support
            Indigenous-led media with your subscription.
          </p>
          <p className="mb-8 text-lg leading-relaxed text-earth-light/80">
            The Indigenous Beacon is a small light in a vast landscape of
            misinformation and omission. But lights have a way of gathering.
            Join us, and together we will illuminate the stories that have been
            hidden for too long.
          </p>

          <div className="mb-10 rounded-2xl border border-earth/10 bg-cream-dark p-8 text-center">
            <p className="mb-1 text-lg font-bold text-earth">
              — The Indigenous Beacon
            </p>
            <p className="text-sm italic text-earth-light/85">
              The Indigenous Beacon is a Native-led digital media and education
              platform. It has no members, no licensing deals and no grants yet.
              It runs on one-off contributions and on the time of the person who
              writes it.
            </p>
          </div>

          <div className="mb-10 rounded-2xl border border-earth/10 bg-cream-dark p-8">
            <h3 className="mb-3 text-sm font-semibold tracking-wider uppercase text-earth">
              Sources
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-earth-light/85">
              <li>· <a href="https://www.bia.gov/service/tribal-leaders-directory" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-earth">Bureau of Indian Affairs, Tribal Leaders Directory</a> — the recognition list behind the 574 figure.</li>
            </ul>
            <p className="mt-4 text-xs italic text-earth-light/50">
              This piece is an essay about the publication itself, so its sources are few. The 574 figure is the Bureau of Indian Affairs’ own count of federally recognised tribal nations.
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://buy.stripe.com/28E28rcX220D3NF7NB3Nm01"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-earth px-8 py-3.5 font-medium text-white shadow-lg transition-all hover:bg-earth-light hover:shadow-xl"
            >
              Contribute once
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-earth/20 px-8 py-3.5 font-medium text-earth transition-all hover:bg-earth hover:text-white"
            >
              Learn More About Us
            </Link>
          </div>
          <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-relaxed text-earth-light/85">
            Contributions are one-time: you are charged once and nothing
            renews. The payment page is run by Stripe and its headings still
            say &ldquo;membership&rdquo; and &ldquo;monthly&rdquo;. They are
            wrong. We are trying to get them changed.
          </p>
        </div>
      </article>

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