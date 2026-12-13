import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/corrections")({
  component: Corrections,
  head: () => ({
    meta: [
      { title: "Corrections and Editorial Standards — The Indigenous Beacon" },
      {
        name: "description",
        content:
          "What we got wrong, what we withdrew, and the sourcing standard every article on this site is now held to.",
      },
      { name: "og:title", content: "Corrections and Editorial Standards — The Indigenous Beacon" },
      {
        name: "og:description",
        content:
          "Our corrections log, the five articles we withdrew, and the standard we now hold every piece to.",
      },
      { name: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://indigenousbeacon.com/corrections" }],
  }),
});

const WITHDRAWN = [
  {
    slug: "/article/5-stories-media-missed",
    title: "5 Stories Mainstream Media Missed This Month",
    reason:
      "Described five recent news events in specific detail. None could be verified against a source.",
  },
  {
    slug: "/article/meet-the-makers-sarah-ortegon",
    title: "Meet the Makers: Sarah Ortegon",
    reason:
      "Carried quotations attributed to a named weaver who did not give them. No interview took place.",
  },
  {
    slug: "/article/data-centers-tribal-lands",
    title: "The Cloud's New Frontier: Data Centers and Tribal Lands",
    reason:
      "Carried quotations attributed to named individuals and anonymous “experts”, and factual claims — dates, dollar figures, job numbers, a community benefits agreement — that did not survive checking.",
  },
  {
    slug: "/article/tribal-broadband-access",
    title: "The Last Mile: How Native Nations Are Building Their Way Out of the Digital Divide",
    reason:
      "Carried quotations attributed to a named tribal leader who did not give them, and anonymous sources we cannot produce.",
  },
  {
    slug: "/article/native-representation-in-tech",
    title: "Coded Invisibility: Native Americans in Tech and the Fight for Representation",
    reason:
      "Carried quotations attributed to named individuals who did not give them, and anonymous sources we cannot produce.",
  },
];

const LOG = [
  {
    date: "9 December 2026",
    entries: [
      "Removed a promise of a series from “What Does It Mean to Be Native Today”. The piece opened by calling itself “the first in a four-part series” and closed by naming the next instalment, “Native Identity in the Age of DNA Tests and Tribal Enrollment”. There is no series and no second part. It now reads as a standalone piece and says so.",
      "Removed an unsourced quotation from “Indigenous Language Revitalization”. It put the words “We are reclaiming what was always ours” in the mouth of the linguist Jessie Little Doe Baird, with no source anywhere in the article or its Sources block. Her documented role in the Wôpanâak revival and her MacArthur Fellowship remain; the quotation does not.",
      "Removed an attribution to the National Congress of American Indians from “Teaching Native History Beyond November”. The piece said NCAI’s reviews of state academic standards had found that required Native American history content tends to stop around 1900. We could not find a review we could point a reader at, so the finding is now described rather than attributed to anyone, and the Sources block says why.",
      "Added a line under every contribution button on the eight articles stating that the payment page is run by Stripe, that its headings still say “membership” and “monthly”, that they are wrong, and that the charge is one-time. The Stripe product names themselves have not yet been changed.",
    ],
  },
  {
    date: "30 November 2026",
    entries: [
      "Removed a testimonial from the home page. It was a quote praising this site, attributed to “The Indigenous Beacon Editorial Team” and signed with the initials “TB”. There is no editorial team and nobody said it. The space now carries the sourcing rule the site is meant to run on.",
      "Changed the byline on all eight live articles. Each was credited to “The Indigenous Beacon Editorial Team”, which does not exist — the About page says so. They now read “The Indigenous Beacon — one writer, no newsroom”, which is true.",
      "Removed the benefit lists from the three contribution tiers. They promised ad-free reading, a monthly newsletter, exclusive deep dives, live Q&A access, educational licensing and event invitations — none of which exist. The tiers now say what a contribution pays for and state plainly that it unlocks nothing.",
      "Removed the “Popular” badge from the $15 tier. We have no basis for calling it popular.",
      "Changed a home-page mission card that promised “Indigenous-led curriculum materials”. We do not produce curriculum; the card now describes the explainers we do publish.",
      "Corrected the newsletter line “No spam. Unsubscribe anytime.” There is no list and no unsubscribe, because the form is not connected to a database yet. It now says so.",
      "Corrected the Write for Us page, which promised things we do not have: an “editorial team” that decides on pitches, review of drafts by “cultural experts”, and publication “promoted across our platforms”. There is no team, no cultural reviewer and no platform to promote on. The page now says one person reads every pitch and draft, and that nothing beyond this site and its RSS feed will happen to your work.",
      "Narrowed the pitch format on Write for Us. It asked whether you were proposing “a written article, photo essay, video, or multimedia piece” while the same page said we do not publish video or audio.",
      "Removed “educational resources” from the footer of every page, from the home-page hero, from the site’s social preview description and from the articles index description. We do not produce any. The footer now says what we actually do: explain Native American history, policy and life today from sources a reader can check.",
      "Corrected “Why We Exist”, which claimed our “educational resources give teachers and students access to accurate, Native-authored curriculum materials”. There are no such materials. The piece now says so and points a teacher at the sourcing instead.",
      "Corrected the home-page newsletter section, which promised “new stories, educational resources, and events” and invited readers to “sign up to receive our newsletter”. There is no newsletter and there are no events; the section now says that plainly and explains what the form does.",
      "Made the sources under our articles clickable. They had been printed as plain text, so a reader who wanted to check a citation had to copy it into a search bar. Every link was tested before it went up; where we could not reach a site, the citation is left as plain text rather than pointed somewhere that might not load.",
      "Replaced a Wikipedia link for Haaland v. Brackeen with the Supreme Court’s own opinion, and linked the Indian Child Welfare Act to the statute text.",
      "Added a Sources block to the Land Back explainer, which named three statutes without giving a reader any way to check them.",
      "“Why We Exist” still described four “content pillars”, two of which do not exist: it advertised curriculum resources “developed by Native educators, aligned with state and national standards” and live events and Q&amp;As. There are no curriculum materials, no events and no members’ area. The section now separates what we publish from what we have not built, and says so on both.",
      "Removed a newsroom-employment percentage from “Why We Exist”. We could not trace the figure to a document a reader could open, so the piece now describes the finding without quoting a number.",
      "Added Sources blocks to “Teaching Native History Beyond November” and “What Does It Mean to Be Native Today”, and replaced a two-thirds urban-population figure in the latter with a description of the finding.",
      "Renamed the contribution button on all eight articles. It said “Support Our Mission”, which led to a payment page headed “Membership”. Every article now says “Contribute once” and states, under the button, that the payment page is run by Stripe and its headings still say “membership” and “monthly” — that they are wrong, that the charge is one-time and that nothing renews. The Stripe product names themselves have not yet been changed; the correction there is pending.",
    ],
  },
  {
    date: "23 November 2026",
    entries: [
      "Removed six invented staff profiles from our About page. “Maya Littlefeather”, “Joseph Black Owl”, “Leilani Whitehorse”, “Thomas Yellow Bird”, “Sage Morningstar” and “River Stonechild” do not exist; the names, job titles, tribal affiliations and awards were made up. The page now states that there is no newsroom.",
      "Removed a social handle (“@IndigenousBeacon”) from the About page. We do not know of an account by that name and will not list one until it exists.",
      "Rewrote the “Our Story” and values sections of the About page, which described a “collective of Native journalists, educators and storytellers”, a “growing community of readers” and fact-checking “every story” — none of it true. They now describe what exists and what we are working toward.",
      "Removed pitch categories on Write for Us for lesson plans, video and podcast episodes. We do not publish or commission any of them.",
      "Removed a sentence inside “Teaching Native History Beyond November” claiming we offer “free and licensed curriculum resources”. We do not.",
      "Replaced four statistics we could not trace to a document with plain descriptions of the finding: a reservation-population percentage, two counts of Indigenous languages still spoken, and a Cherokee speaker figure. The 574-nation figure is now attributed to the Bureau of Indian Affairs recognition list.",
      "Rewrote the four “content pillars” on the home page. They advertised documentary video, interview series, oral histories and curriculum packs — none of which we have. The page now lists what exists and says plainly what does not.",
    ],
  },
  {
    date: "22 November 2026",
    entries: [
      "Withdrew “5 Stories Mainstream Media Missed This Month”. Its five news items could not be verified.",
      "Corrected “Land Back: What It Really Means”. Four land-return examples it carried — a transfer to the Pueblo of Jemez, a Trust for Public Land return at Sáttítla, a Mount Graham return and a “Pronghorn” site — could not be verified and were replaced with documented returns.",
      "Removed two statistics whose source documents we could not trace: an “87%” figure on state history standards, and a newsroom-diversity figure attributed to a named report.",
      "Replaced ICWA removal-rate percentages with the findings Congress wrote into the statute at 25 U.S.C. § 1901, which a reader can check.",
    ],
  },
  {
    date: "21 November 2026",
    entries: [
      "Withdrew “Meet the Makers: Sarah Ortegon”, “The Cloud's New Frontier”, “The Last Mile” and “Coded Invisibility” for quotations and claims we could not verify.",
      "Removed advertised contributor rates from our Write for Us page. We had offered $300–$800 per article against a budget of zero.",
    ],
  },
];

function Corrections() {
  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-earth/10 bg-cream/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <Link to="/" className="font-serif text-xl font-bold tracking-tight text-earth">
            <span className="text-ochre">✦</span> The Indigenous Beacon
          </Link>
          <div className="hidden items-center gap-8 sm:flex">
            <Link
              to="/articles"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              Articles
            </Link>
            <a
              href="/educators"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              For Educators
            </a>
            <Link
              to="/about"
              className="text-sm font-medium text-earth-light/85 transition-colors hover:text-earth"
            >
              About
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24 pt-36 sm:px-10">
        <p className="mb-3 text-xs font-semibold tracking-widest uppercase text-ochre-ink">
          Trust and standards
        </p>
        <h1 className="section-heading mb-6 text-earth">Corrections and Editorial Standards</h1>

        <p className="mb-6 text-lg leading-relaxed text-earth-light/85">
          In November 2026 we audited our own archive and found that it did not
          meet the standard this subject deserves. Five articles carried specific
          claims about dates, acreages, dollars and events that we could not
          verify against any source — and four of them also carried quotations
          attributed to real people who never gave them. We withdrew them. This
          page records that, and states what we now hold every piece to.
        </p>

        <p className="mb-10 text-lg leading-relaxed text-earth-light/85">
          We are a small publication without a reporting staff. That is an
          explanation, not an excuse: if we cannot report something properly, we
          should not publish it as though we had.
        </p>

        <h2 className="mb-4 text-2xl font-bold text-earth">The standard we hold</h2>
        <ul className="mb-12 space-y-3 text-lg leading-relaxed text-earth-light/85">
          <li className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden="true" />
            <span>
              <strong className="text-earth">No quotation without a source.</strong> A
              quote appears only if we hold a recording, a transcript, a published
              document, or a named person's own writing that contains it.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden="true" />
            <span>
              <strong className="text-earth">Every figure is traced or described.</strong>{" "}
              Numbers come from a statute, a court opinion, a government report, or a
              named study we can point to. Where we cannot trace one, we describe the
              finding without inventing precision.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden="true" />
            <span>
              <strong className="text-earth">No anonymous “experts”.</strong> An unnamed
              source is not a source, and we do not use one to carry a claim.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden="true" />
            <span>
              <strong className="text-earth">No event we did not confirm.</strong> If we
              cannot verify that something happened, we do not describe it happening.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden="true" />
            <span>
              <strong className="text-earth">Corrections are dated and visible.</strong>{" "}
              We add a note to the article rather than quietly editing it, and the note
              says what the earlier version got wrong.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden="true" />
            <span>
              <strong className="text-earth">Withdrawal, not deletion.</strong> When a
              piece cannot be salvaged we leave the page up with a notice, take it out
              of search and our feed, and keep the record here.
            </span>
          </li>
        </ul>

        <h2 className="mb-4 text-2xl font-bold text-earth">Withdrawn articles</h2>
        <p className="mb-6 text-lg leading-relaxed text-earth-light/85">
          These five pieces remain online with a notice explaining why they were
          withdrawn. They are not indexed by search engines and do not appear in our
          feed. They will not be republished unless they are rebuilt from primary
          documents and named, on-the-record sources.
        </p>
        <ul className="mb-12 space-y-4">
          {WITHDRAWN.map((item) => (
            <li
              key={item.slug}
              className="rounded-2xl border border-earth/10 bg-white p-5 shadow-sm"
            >
              <a
                href={item.slug}
                className="font-semibold text-earth underline underline-offset-2 hover:text-turquoise-dark"
              >
                {item.title}
              </a>
              <p className="mt-2 text-base leading-relaxed text-earth-light/85">
                {item.reason}
              </p>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 text-2xl font-bold text-earth">Corrections log</h2>
        <div className="mb-12 space-y-8">
          {LOG.map((day) => (
            <div key={day.date}>
              <h3 className="mb-2 text-sm font-semibold tracking-widest uppercase text-ochre-ink">
                {day.date}
              </h3>
              <ul className="space-y-2 text-base leading-relaxed text-earth-light/85">
                {day.entries.map((entry) => (
                  <li key={entry} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ochre"
                      aria-hidden="true"
                    />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-earth/10 bg-cream-dark p-6">
          <h2 className="mb-3 text-xl font-bold text-earth">If we have something wrong</h2>
          <p className="text-base leading-relaxed text-earth-light/85">
            Write to{" "}
            <a
              className="font-medium text-turquoise-dark underline underline-offset-2"
              href="mailto:the-indigenous-beacon-ace6ceac@ctomail.io?subject=Correction"
            >
              the-indigenous-beacon-ace6ceac@ctomail.io
            </a>{" "}
            with the article, the sentence, and the document that settles it. We will
            check it against the source, correct the page with a dated note, and log it
            above. If you are one of the people quoted in a withdrawn piece, tell us —
            we will answer you directly.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/articles"
            className="rounded-full bg-earth px-7 py-3 font-medium text-white transition-colors hover:bg-earth-light"
          >
            Read our articles
          </Link>
          <Link
            to="/about"
            className="rounded-full border border-earth/20 px-7 py-3 font-medium text-earth transition-colors hover:bg-cream-dark"
          >
            About us
          </Link>
        </div>
      </main>

      <footer className="border-t border-earth/10 bg-earth px-6 py-10 text-cream-dark/70 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl text-center text-sm text-cream-dark/60">
          &copy; {new Date().getFullYear()} The Indigenous Beacon. All rights reserved.
        </div>
      </footer>
    </>
  );
}
