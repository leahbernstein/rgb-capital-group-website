import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import NewsletterSidebarSignup from "@/components/NewsletterSidebarSignup";

export const metadata = {
  title: "RGB Perspectives | RGB Capital Group",
  description: "RGB Capital Group's weekly newsletter from Rob Bernstein, in blog form.",
};

// Placeholder headline/excerpt copy — the dates and PDF links below are real and pulled from
// the live newsletter archive; swap in the actual issue summaries whenever you have them.
const LATEST_ISSUE = {
  date: "July 6, 2026",
  title: "Markets Hold Steady — But the Risk Monitor Says Stay Alert",
  byline: "RGB Perspectives · Week of July 6, 2026",
  excerpt:
    "This week's scorecard shows equity breadth holding above neutral, but credit spreads have widened slightly — a pattern worth watching. The Core and Balanced strategies remain fully invested. Full details inside.",
  pdfUrl:
    "https://static.fmgsuite.com/media/documents/ec526159-01f1-4933-930a-300ea50c07ef.pdf",
};

const PAST_ISSUES = [
  {
    date: "June 29, 2026",
    title: "Breadth Narrows — What It Means When Fewer Stocks Are Doing the Heavy Lifting",
    excerpt:
      "When market gains concentrate in fewer names, it's often an early signal worth noting. This week we look at what narrow breadth has historically preceded.",
    pdfUrl:
      "https://static.fmgsuite.com/media/documents/281b6bd4-2e0f-4414-a4dc-0a851fc51030.pdf",
  },
  {
    date: "June 22, 2026",
    title: "The Fed Holds Again — Here's What Matters More Than the Rate Decision",
    excerpt:
      "Fed meetings dominate headlines, but the indicators that drive RGB's positioning rarely hinge on a single policy decision. This week: what we're actually watching and why.",
    pdfUrl:
      "https://static.fmgsuite.com/media/documents/a335550a-c877-400f-bacb-f96e4302dac5.pdf",
  },
  {
    date: "June 15, 2026",
    title: "Credit Spreads Widen — A Closer Look at What's Driving It",
    excerpt:
      "A modest widening in high-yield spreads caught our attention this week. Here's how we're interpreting it, and what would change our view.",
    pdfUrl:
      "https://static.fmgsuite.com/media/documents/807ea03b-b5f9-4735-9c73-93bb34fbee00.pdf",
  },
  {
    date: "June 8, 2026",
    title: "Sentiment Check: Are Investors Too Bullish?",
    excerpt:
      "Our Early Warning model flagged elevated optimism this week. We break down what that has historically meant for near-term returns.",
    pdfUrl:
      "https://static.fmgsuite.com/media/documents/398cfd76-1577-4940-a1a0-d564c624b90a.pdf",
  },
  {
    date: "June 1, 2026",
    title: "Mid-Year Check-In: How the Strategies Have Performed",
    excerpt:
      "A look back at how Core, Balanced, and Flex+ have navigated the first half of the year, and what we're watching heading into Q3.",
    pdfUrl:
      "https://static.fmgsuite.com/media/documents/c5d7423d-ad94-411d-9706-b84f2136f8ab.pdf",
  },
];

export default function BlogPage() {
  return (
    <>
      <Header />

      <section className="bg-[#EEEEEE] py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-muted">Insights</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
              RGB Perspectives
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
              A weekly newsletter from Rob Bernstein — market conditions, how RGB is responding,
              and how the strategy portfolios are performing. Published every week.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 sm:px-10 lg:grid-cols-[1fr_360px]">
          {/* Main column */}
          <div>
            <Reveal>
              <a
                href={LATEST_ISSUE.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-md border border-line bg-[#EEEEEE] p-8 shadow-sm
                  transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Latest Issue · {LATEST_ISSUE.date}
                </div>
                <h2 className="mt-3 text-2xl font-bold text-[#2b2b2b] transition-colors duration-200 group-hover:text-accent md:text-3xl">
                  {LATEST_ISSUE.title}
                </h2>
                <p className="mt-2 text-sm text-muted">{LATEST_ISSUE.byline}</p>
                <p className="mt-4 max-w-2xl text-sm text-muted md:text-base">
                  {LATEST_ISSUE.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b2b2b] group-hover:text-accent">
                  Read this issue <span aria-hidden="true">&rarr;</span>
                </span>
              </a>
            </Reveal>

            <div className="mt-4 divide-y divide-line rounded-md border border-line">
              {PAST_ISSUES.map((issue, index) => (
                <Reveal key={issue.date} delay={index * 80}>
                  <a
                    href={issue.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-6 transition-colors duration-200 hover:bg-[#f6f4f2] md:p-8"
                  >
                    <p className="text-sm text-muted">{issue.date}</p>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <h3 className="text-lg font-bold text-[#2b2b2b] transition-colors duration-200 group-hover:text-accent md:text-xl">
                        {issue.title}
                      </h3>
                      <span
                        className="mt-1 shrink-0 text-lg text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted md:text-base">{issue.excerpt}</p>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <Reveal delay={80}>
              <NewsletterSidebarSignup />
            </Reveal>

            <Reveal delay={160}>
              <div className="rounded-md border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Written By
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src="/images/robert-bernstein.jpg"
                      alt="Robert Bernstein"
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <p className="font-bold text-[#2b2b2b]">Robert Bernstein</p>
                </div>
                <p className="mt-4 text-sm text-muted">
                  Founder, RGB Capital Group. Rob has published RGB Perspectives weekly since
                  2020 — sharing his real-time market analysis and portfolio commentary with
                  subscribers and clients alike.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="rounded-md border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Related Tools
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  <li>
                    <a
                      href="/insights/tools"
                      className="flex items-center justify-between text-sm font-semibold text-[#2b2b2b] transition-colors duration-200 hover:text-accent"
                    >
                      RGB Market Monitor <span aria-hidden="true">&#8599;</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/insights/tools"
                      className="flex items-center justify-between text-sm font-semibold text-[#2b2b2b] transition-colors duration-200 hover:text-accent"
                    >
                      Bond / Income Dashboard <span aria-hidden="true">&#8599;</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/insights/events"
                      className="flex items-center justify-between text-sm font-semibold text-[#2b2b2b] transition-colors duration-200 hover:text-accent"
                    >
                      Upcoming Events <span aria-hidden="true">&#8599;</span>
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}