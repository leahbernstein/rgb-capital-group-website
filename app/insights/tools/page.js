import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import EmbeddedTool from "@/components/EmbeddedTool";

export const metadata = {
  title: "RGB Tools | RGB Capital Group",
  description: "Explore the market monitoring and planning tools RGB Capital Group uses.",
};

export default function ToolsPage() {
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
              RGB Tools
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
              The same tools we use to monitor markets and manage risk — updated nightly and
              available for you to explore.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 sm:px-10">
          <EmbeddedTool
            title="RGB Stock Market Scorecard"
            description="A weight-of-the-evidence summary of overall market conditions, combining technical indicators (short-, intermediate-, and long-term trend, momentum, and breadth) with credit indicators that gauge bond market health."
            src="https://data.rgbcapitalgroup.com/"
            delay={0}
          />

          <EmbeddedTool
            title="Dynamic Equity Allocation Guide"
            description="A weight-of-the-evidence guide to overall equity market exposure, built from the same indicators as the Scorecard. Intended to help confirm your exposure relative to your own risk tolerance — not as a standalone recommendation."
            src="https://data.rgbcapitalgroup.com/equity"
            delay={80}
          />

          <EmbeddedTool
            title="Early Warning"
            description="Flags when the market may have moved too far in one direction using overbought/oversold and investor sentiment indicators — like a rubber band stretched too far and likely to snap back toward its mean."
            src="https://data.rgbcapitalgroup.com/earlyWarning"
            delay={160}
          />

          <EmbeddedTool
            title="RGB Bond / Income Dashboard"
            description="Tracks the low-volatility bond groups we follow, split into economically sensitive and interest-rate sensitive categories. Each index is measured against its 50-day moving average and updated nightly."
            src="https://data.rgbcapitalgroup.com/bondIncome"
            delay={240}
          />

          <Reveal delay={320}>
            <p className="text-xs text-muted">
              These tools are provided for general educational purposes and are not investment
              advice or a recommendation to buy or sell any security. Past performance is not a
              guarantee of future results.
            </p>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}