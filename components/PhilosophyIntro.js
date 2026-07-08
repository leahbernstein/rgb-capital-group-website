import Reveal from "./Reveal";
import ValuesGrid from "./ValuesGrid";

export default function PhilosophyIntro() {
  return (
    <section id="investment-philosophy" className="scroll-mt-[104px] bg-[#EEEEEE] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-muted">
            Investment Philosophy
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
            Capital grows best
            <br className="hidden md:block" />
            when it is first protected.
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
            RGB Capital Group&apos;s investment philosophy is built on a single conviction:
            preserving what you have earned is as important as growing it. Every decision we
            make flows from this principle.
          </p>
        </Reveal>

        <Reveal delay={200} className="mt-20 md:mt-28">
          <h2 className="text-center font-serif text-3xl text-[#2b2b2b] md:text-4xl">
            Our Values
          </h2>
        </Reveal>

        <div className="mt-10">
          <ValuesGrid />
        </div>
      </div>
    </section>
  );
}