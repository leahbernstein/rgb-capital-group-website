import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhilosophyIntro from "@/components/PhilosophyIntro";
import OurApproach from "@/components/OurApproach";

export const metadata = {
  title: "Investment Philosophy | RGB Capital Group",
  description:
    "Capital grows best when it is first protected — explore RGB Capital Group's investment philosophy and approach.",
};

export default function PhilosophyPage() {
  return (
    <>
      <Header />
      <PhilosophyIntro />
      <OurApproach />
      <Footer />
    </>
  );
}