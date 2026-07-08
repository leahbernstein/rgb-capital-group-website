import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import AboutLinkGrid from "@/components/AboutLinkGrid";
import WhyChooseUsSmall from "@/components/WhyChooseUsSmall";

export const metadata = {
  title: "About Us | RGB Capital Group",
  description:
    "Meet the RGB Capital Group team, browse FAQs, read our blog, and explore our tools.",
};

export default function AboutPage() {
  return (
    <>
      <Header />

      <section className="bg-[#EEEEEE] py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-muted">About Us</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
              Get to know RGB Capital Group
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
              From the people managing your portfolio to the tools we use to monitor markets —
              here&apos;s everything you need to know about who we are and how we work.
            </p>
          </Reveal>

          <div className="mt-14">
            <AboutLinkGrid />
          </div>
        </div>
      </section>

      <WhyChooseUsSmall />

      <Footer />
    </>
  );
}