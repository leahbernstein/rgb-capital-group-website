import Image from "next/image";
import Button from "./Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[520px] items-center overflow-hidden
        md:min-h-[600px] lg:min-h-[680px] xl:min-h-[760px] 2xl:min-h-[860px]"
    >
      <Image
        src="/images/lighthouse.jpg"
        alt="Lighthouse on the coast at sunset"
        fill
        priority
        className="object-cover"
      />


      <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-20">
        <div className="max-w-[620px]">
          <h1 className="mb-3 text-3xl font-bold leading-tight text-[#2b2b2b] md:text-[40px]">
            Retire With Confidence.
            <br />
            Protect What You&apos;ve Earned.
          </h1>
          <p className="mb-7 text-base text-muted">
            Plan for retirement with an active, risk-managed approach.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="#contact" variant="dark">
              Book A Free Consultation
            </Button>
            <Button href="#insights" variant="outline">
              Weekly Market Insight
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}