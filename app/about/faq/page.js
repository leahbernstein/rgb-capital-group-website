import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FaqSearch from "@/components/FaqSearch";

export const metadata = {
  title: "FAQ | RGB Capital Group",
  description: "Frequently asked questions about RGB Capital Group.",
};

export default function FaqPage() {
  return (
    <>
      <Header />

      <section className="bg-[#EEEEEE] py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-muted">About Us</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
              Frequently Asked Questions
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
              Search for an answer below, or reach out directly if you can&apos;t find what
              you&apos;re looking for.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <FaqSearch />
        </div>
      </section>

      <Footer />
    </>
  );
}