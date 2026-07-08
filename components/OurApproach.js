import Reveal from "./Reveal";

const STRATEGIES = [
  {
    label: "Strategy 01",
    title: "Core",
    description:
      "Maximum capital gains with volatility and risk kept well below the market. Preservation-first, with risk management easing when conditions are favorable.",
  },
  {
    label: "Strategy 02",
    title: "Balanced",
    description:
      "Below-market volatility with added flexibility to pursue capital growth when conditions warrant — without abandoning the preservation mandate.",
  },
  {
    label: "Strategy 03",
    title: "Flex+",
    description:
      "Growth-oriented for long-term investors. Captures appreciation in positive markets, preserves capital in severe downturns, and moves to leveraged equity when conditions warrant.",
  },
];

export default function OurApproach() {
  return (
    <section id="approach" className="scroll-mt-[104px] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-muted">
            Our Approach
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight text-[#2b2b2b] md:text-5xl">
            How we review markets and build your portfolio
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
            RGB Capital Group reviews macro- and micro-market conditions and market sectors on
            an ongoing basis to help guide the investment selection process. The review process
            helps guide the amount of risk appropriate for certain market conditions and
            identifies opportunities for above-average, risk-adjusted returns.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {STRATEGIES.map((strategy, index) => (
            <Reveal
              key={strategy.title}
              delay={index * 100}
              className="md:px-10 md:first:pl-0 md:last:pr-0"
            >
              <div className="group transition-transform duration-300 ease-out hover:-translate-y-1.5">
                <p className="text-sm font-medium text-muted">{strategy.label}</p>
                <h3 className="mt-2 font-serif text-3xl text-[#2b2b2b] transition-colors duration-300 group-hover:text-accent md:text-4xl">
                  {strategy.title}
                </h3>
                <p className="mt-4 text-sm text-muted md:text-base">{strategy.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}