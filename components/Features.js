import Image from "next/image";
import LearnMore from "./LearnMore";

const FEATURES = [
  {
    title: "Who We Are",
    description:
      "We take an active approach to investment management with a primary goal of preserving our clients' capital and managing their financial risk.",
    image: "/images/who-we-are.jpg",
    imageAlt: "Hands forming a paper chain",
    href: "/about",
  },
  {
    title: "What We Do",
    description:
      "The strategies of Capital Preservation and Managing Financial Risk are core goals to RGB Capital Group's investment approach.",
    image: "/images/what-we-do.jpg",
    imageAlt: "Market chart screens",
    href: "/philosophy#approach",
  },
  {
    title: "Why Choose Us",
    description:
      "Preserving capital during market downturns creates opportunity to create wealth.",
    image: "/images/why-choose-us.jpg",
    imageAlt: "Team working on laptops",
    href: "/philosophy#investment-philosophy",
  },
];

export default function Features() {
  return (
    <section id="philosophy" className="bg-[#EEEEEE] py-16">
      <div className="mx-auto grid w-full max-w-[1400px] gap-7 px-6 sm:px-10 md:grid-cols-3">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="group overflow-hidden rounded-md border border-line bg-white pb-6
              shadow-sm transition-all duration-300 ease-out
              hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-black/10"
          >
            <div className="relative h-[170px] overflow-hidden">
              <Image
                src={feature.image}
                alt={feature.imageAlt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
            </div>

            <h3 className="mt-5 px-6 text-2xl font-bold">{feature.title}</h3>
            <p className="mt-2 px-6 text-base text-muted">{feature.description}</p>
            <div className="mt-2 px-6">
              <LearnMore href={feature.href} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}