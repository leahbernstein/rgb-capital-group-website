import Image from "next/image";
import Button from "./Button";

export default function Bio() {
  return (
    <section id="about" className="bg-white py-18">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 text-center md:flex-row md:gap-14 md:text-left">
        <div className="flex-[1.2]">
          <h2 className="mb-3 text-2xl font-bold md:text-[26px]">Robert Bernstein</h2>
          <p className="mx-auto mb-5 max-w-[520px] text-[15px] text-muted md:mx-0">
            Rob has been managing money since 2003 — first his own and his family&apos;s, then
            professionally from 2009. His background as a CPA and his quantitative training at
            UC San Diego and the University of Rochester shape a distinct edge: he thinks in
            risk-adjusted terms before he thinks in returns, with a particular focus on helping
            clients navigate the transition into retirement.
          </p>
          <Button href="#about" variant="brand">
            Learn More
          </Button>
        </div>

        <div className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-md md:max-w-[320px]">
          <Image
            src="/images/robert-bernstein.jpg"
            alt="Robert Bernstein"
            fill
            sizes="(min-width: 768px) 320px, 220px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}