import Reveal from "./Reveal";

const POINTS = [
  "Active, risk-managed approach to every portfolio",
  "Transparent communication — you'll always know what you own and why",
  "Personalized retirement planning, not one-size-fits-all advice",
];

export default function WhyChooseUsSmall() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1000px] px-6 text-center sm:px-10">
        <Reveal>
          <h2 className="font-serif text-3xl text-[#2b2b2b] md:text-4xl">Why Choose Us</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted">
            Preserving capital during market downturns creates opportunity to create wealth.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {POINTS.map((point, index) => (
            <Reveal key={point} delay={160 + index * 90}>
              <div className="h-full rounded-md border border-line bg-[#EEEEEE] p-6 text-sm text-[#2b2b2b]">
                {point}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}