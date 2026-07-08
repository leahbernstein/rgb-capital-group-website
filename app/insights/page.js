import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import InsightsLinkGrid from "@/components/InsightsLinkGrid";

export const metadata = {
  title: "Insights | RGB Capital Group",
  description: "RGB Capital Group's blog and events.",
};

export default function InsightsPage() {
  return (
    <>
      <Header />

      <section className="bg-[#EEEEEE] py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-muted">Insights</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
              Stay up to date with RGB Capital Group
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
              Weekly market commentary and a calendar of upcoming and past events — all in one
              place.
            </p>
          </Reveal>

          <div className="mt-14">
            <InsightsLinkGrid />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}