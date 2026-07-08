import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import EventsAccordion from "@/components/EventsAccordion";

export const metadata = {
  title: "Events | RGB Capital Group",
  description: "Upcoming and past investment education events from RGB Capital Group.",
};

// Pulled from the live events archive — add new entries here as events are scheduled or held.
const PAST_EVENTS = [
  {
    date: "February 28 – March 21, 2026",
    time: "9:00a – 12:00p",
    type: "Webinar",
    title: "AAII Risk Management SIG — Generating Better Risk Adjusted Returns",
    description:
      "A four-session Risk Management SIG course providing a practical framework for improving risk-adjusted returns using mutual funds and ETFs.",
  },
  {
    date: "January 28, 2026",
    time: "5:00p – 6:30p",
    type: "Webinar",
    title: "Staying Disciplined in Uncertain Times",
    description:
      "An update on current market conditions and how RGB Capital Group approaches portfolio management during uncertain environments.",
  },
  {
    date: "June 4, 2025",
    time: "5:00p – 6:30p",
    type: "Webinar",
    title: "Navigating Market Volatility: Insights, Strategy & Expectations",
    description:
      "A timely market update designed to bring clarity amid recent market volatility.",
  },
  {
    date: "January 25, 2023",
    time: "5:00p – 7:00p",
    type: "Webinar",
    title: "RGB Capital Group Strategy and Operations Update",
    description:
      "Rob Bernstein provided an overview of the previous year and how RGB Capital Group managed volatility during that time.",
  },
  {
    date: "June 22, 2022",
    time: "5:00p – 7:00p",
    type: "Webinar",
    title: "San Diego AAII Risk Management SIG",
    description: "Rob Bernstein hosted the AAII Risk Management Special Interest Group (SIG).",
  },
  {
    date: "March 7, 2020",
    time: "9:30a – 11:30a",
    type: "In-Person",
    location: "Solana Beach Presbyterian Church, Room C-111",
    title: "San Diego AAII Risk Management SIG",
    description:
      "Featured two speakers: Dr. Randall Olsen on leveraging the best minds in the hedge fund business, and Rob Bernstein with a market update using the proprietary Stock Market Scorecard.",
  },
  {
    date: "November 2, 2019",
    time: "10:00a – 1:00p",
    type: "In-Person",
    location: "DoubleTree by Hilton San Diego – Del Mar",
    title: "RGB Annual Meeting — Live Meeting",
    description:
      "RGB Capital Group's annual meeting for current clients and those wanting to learn more about our risk management techniques and services.",
  },
  {
    date: "October 19, 2019",
    time: "9:00a – 12:00p",
    type: "In-Person",
    location: "Shoup Park Garden House",
    title: "AAII — Silicon Valley",
    description:
      "Two presentations to AAII Silicon Valley: A Practical Approach for Conservative Investors, and Managing Equity Risk in Uncertain Times.",
  },
];

export default function EventsPage() {
  return (
    <>
      <Header />

      <section className="bg-[#EEEEEE] py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-muted">Insights</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
              Events
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
              RGB Capital Group regularly provides investment education events. Robert Bernstein
              speaks at events like the ones below — click one to learn more.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1000px] px-6 sm:px-10">
          <Reveal>
            <h2 className="text-xl font-bold text-[#2b2b2b] md:text-2xl">Upcoming Events</h2>
            <p className="mt-3 text-sm text-muted md:text-base">
              More events are on the way! Check back soon for more information.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-12">
            <h2 className="text-xl font-bold text-[#2b2b2b] md:text-2xl">Past Events</h2>
            <div className="mt-6">
              <EventsAccordion events={PAST_EVENTS} />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}