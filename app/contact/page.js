import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | RGB Capital Group",
  description: "Schedule a consultation or send RGB Capital Group a general inquiry.",
};

export default function ContactPage() {
  return (
    <>
      <Header />

      <section className="bg-[#EEEEEE] py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-muted">Contact Us</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
              Let&apos;s talk about your situation
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base text-muted md:text-lg">
              Whether you&apos;re ready to start or just exploring your options — we&apos;re
              happy to have a conversation. No pressure, no obligation.
            </p>
          </Reveal>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
            <Reveal delay={220}>
              <a
                href="#schedule"
                className="group flex h-full flex-col items-center justify-center rounded-md
                  border border-line bg-white px-8 py-12 text-center shadow-sm
                  transition-all duration-300 ease-out hover:-translate-y-1.5
                  hover:border-transparent hover:shadow-xl hover:shadow-black/10"
              >
                <h3 className="text-2xl font-bold text-[#2b2b2b] transition-colors duration-200 group-hover:text-accent">
                  Schedule a consultation
                </h3>
                <p className="mt-3 text-base text-muted">
                  Talk through your financial situation with Rob — free and no obligation.
                </p>
              </a>
            </Reveal>

            <Reveal delay={280}>
              <a
                href="#inquiry"
                className="group flex h-full flex-col items-center justify-center rounded-md
                  border border-line bg-white px-8 py-12 text-center shadow-sm
                  transition-all duration-300 ease-out hover:-translate-y-1.5
                  hover:border-transparent hover:shadow-xl hover:shadow-black/10"
              >
                <h3 className="text-2xl font-bold text-[#2b2b2b] transition-colors duration-200 group-hover:text-accent">
                  General inquiry
                </h3>
                <p className="mt-3 text-base text-muted">
                  Questions about RGB, our strategies, events, or the newsletter.
                </p>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="schedule" className="scroll-mt-[104px] bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1000px] px-6 sm:px-10">
          <Reveal>
            <h2 className="font-serif text-3xl text-[#2b2b2b] md:text-4xl">
              Schedule a Consultation
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted md:text-base">
              Pick a time that works for you — Rob will walk through your situation, free and
              with no obligation.
            </p>
          </Reveal>

          {/*
            Swap the src below for your real Calendly (or other scheduler) embed link,
            e.g. https://calendly.com/your-handle/consultation?embed_domain=...&embed_type=Inline
          */}
          <Reveal delay={100} className="mt-8">
            <div className="overflow-hidden rounded-md border border-line">
              <iframe
                src="https://calendly.com/your-handle/consultation"
                title="Schedule a consultation"
                loading="lazy"
                className="w-full"
                style={{ height: 700, border: "none" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="inquiry" className="scroll-mt-[104px] bg-[#EEEEEE] py-16 md:py-20">
        <div className="mx-auto max-w-[700px] px-6 sm:px-10">
          <Reveal>
            <h2 className="font-serif text-3xl text-[#2b2b2b] md:text-4xl">General Inquiry</h2>
            <p className="mt-3 max-w-xl text-sm text-muted md:text-base">
              Questions about RGB, our strategies, events, or the newsletter? Send us a message.
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}