import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Bio from "@/components/Bio";
import NewsletterSignup from "@/components/NewsletterSignup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <Bio />
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-[700px]">
          <NewsletterSignup />
        </div>
      </section>
      <Footer />
    </>
  );
}