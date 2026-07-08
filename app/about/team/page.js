import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import TeamMemberCard from "@/components/TeamMemberCard";

export const metadata = {
  title: "Meet the Team | RGB Capital Group",
  description: "Meet the people behind RGB Capital Group.",
};

// Bios pulled from rgbcapitalgroup.com/team — update photos as needed.
// Each bio is an array: plain strings render as paragraphs,
// { list: [...] } renders as a bullet list (used for degrees/licenses/designations).
const TEAM = [
  {
    name: "Robert Bernstein",
    title: "President / Portfolio Manager",
    photo: "/images/robert-bernstein.jpg",
    bio: [
      "Robert Bernstein has been managing his personal money and money for family members since 2003. As a result of the 2008 Financial Crisis and his passion for helping others manage risk, Mr. Bernstein changed careers and started managing money professionally in 2009.",
      "Prior to starting RGB Capital Group, he was a consultant with Deloitte & Touche for over 11 years and then Chief Information Officer for Newland Communities, a residential real estate land developer. Mr. Bernstein is responsible for all client relationships and serves as the lead portfolio manager for all RGB Capital Group investment strategies. He holds the following degrees and designations:",
      {
        list: [
          "MBA, Finance and Accounting, University of Rochester, New York",
          "BA, Quantitative Economics and Decision Sciences, University of California, San Diego",
          "Series 65 License",
          "CPA (Retired)",
          "President – San Diego Chapter, American Association of Individual Investors (AAII)",
          "Secretary – National Association of Active Investment Managers (NAAIM)",
        ],
      },
      "When not following the markets, Rob enjoys spending time with his family, scuba diving, traveling, and is an avid pickleball player.",
    ],
    linkedin: "https://www.linkedin.com/in/rob-bernstein-0352291/",
    email: "rob@rgbcapitalgroup.com",
  },
  {
    name: "Ryan Redfern",
    title: "Assistant Portfolio Manager",
    photo: "/images/ryan-redfern.jpg",
    bio: [
      "Ryan Redfern has been managing investments as a licensed financial professional since 2003. He originally began working with Lincoln Investment Planning, helping college professors invest for retirement.",
      "Like Mr. Bernstein, Mr. Redfern watched the 2008 financial crisis and felt there was a better way to manage risk than what most people experienced. As a result, he designed his own portfolio strategies and branched out to form his own RIA firm in 2012.",
      "In 2014, Ryan joined the National Association of Active Investment Managers (NAAIM) and discovered other active managers of like mind. This further fueled his passion for researching, developing, and implementing risk-aware investment strategies to best serve his clients. Ryan's focus in trading is remaining calm, strategic, and deliberate while keeping risk management in mind.",
      "Ryan serves RGB Capital Group as Assistant Portfolio Manager. He is responsible for trading our models and implementing the strategies designed by Mr. Bernstein, whom he has known for nearly a decade. Mr. Redfern currently holds the following degrees and designations:",
      {
        list: [
          "BA, Political Science/Pre-Law, Capital University, Columbus, Ohio",
          "Series 3 License – Commodity Trading Advisor (CTA)",
          "Series 66 License",
          "Chartered Market Technician (CMT)",
          "Chartered Financial Consultant (ChFC)",
          "Chairman – National Association of Active Investment Managers (NAAIM)",
        ],
      },
      "Ryan currently lives in Austin, Texas with his wife Laura. They enjoy traveling, concerts, and movies. A lifelong Disney fan, Ryan might be found eating churros at one of the parks when he isn't focused on technical analysis and trading.",
    ],
    linkedin: "https://www.linkedin.com/in/ryanredfern/",
    email: "info@rgbcapitalgroup.com",
  },
  {
    name: "Stephanie Platt",
    title: "Client Services Representative",
    photo: "/images/stephanie-platt.jpg",
    bio: [
      "Stephanie began her career in Financial Services in 1992 with Prudential Insurance, where she obtained her Series 6 and Life Insurance licenses. She graduated in 1994 with a Bachelor of Business Administration in Finance and Economics. Shortly after, she accepted a position at Dean Witter Reynolds, assisting several top producers with sales and marketing. In spring 1995, she was recruited by Vestax Corporation, a small Broker/Dealer, where she headed up their product division concentrating on Mutual Funds and Variable Annuities. Stephanie obtained her Series 7 in January 1997.",
      "In March 1997, she was presented with the opportunity to help develop a new RIA that focused on specific money management strategies for registered representatives to use with their clients. Once the securities department was fully functional, she transitioned into the retirement plans area, helping develop a group annuity platform through ING Reliastar for use with 401(k) and 401(a) plans.",
      "Stephanie went on to hold positions as a Regional Sales Manager of an insurance marketing organization, as well as Director of Sales and Product Development for a mid-size Broker Dealer. In April 2007, she started Financial Services Outsourcing Solutions, Inc., which specializes in assisting Registered Investment Advisors with their back-office operations.",
      "Stephanie is an Ohio native and continues to live in NE Ohio with her husband David. They have three children, Kaelyn, Haleigh, and Gabriel. She enjoys camping with her family, quilting and embroidery, and reading.",
    ],
    linkedin: "https://www.linkedin.com/",
    email: "cs@rgbcapitalgroup.com",
  },
  {
    name: "Lois Bernstein",
    title: "Financial Reporting / Admin Support",
    photo: "/images/lois-bernstein.jpg",
    bio: [
      "Lois is responsible for financial reporting, billing, and general administrative support. Prior to her role with RGB Capital Group, Lois worked for Touche Ross as a Senior Auditor, as Assistant Corporate Controller at Calmark Properties, and as Controller for The Oak Knoll Group, Inc. (formerly Gemtel Corporation). Ms. Bernstein also ran her own accounting consulting practice for over 14 years, serving clients including the California State University System, California Institute of Technology, The Vons Companies, Inc., and Kaufman & Broad Home Corp, to name a few. She is a Certified Public Accountant (retired) and has her Bachelor of Science degree in Business Administration from the University of Southern California, Los Angeles.",
      "In her spare time, Lois enjoys the arts, reading, swimming, pickleball, SCUBA diving, and travel. She has participated in pickleball tournaments and many races throughout her running and triathlon career. Mostly, you'll find her spending time with her family and their Golden Retriever, Reagan.",
    ],
    linkedin: "https://www.linkedin.com/in/lois-bernstein-98882b10/",
    email: "lois@rgbcapitalgroup.com",
  },
  {
    name: "Haleigh Platt",
    title: "Client Services Representative",
    photo: "/images/haleigh-platt.jpg",
    bio: [
      "Haleigh Platt is a Client Services Representative with more than five years of administrative experience in the financial services industry and eight years of editorial expertise. She graduated from Ursuline College in 2021 with a degree in Graphic Design and English Literature. During her time at Ursuline, Haleigh worked closely with the English Department to revitalize Inscape, the college’s fine arts magazine. Her contributions helped the publication earn recognition as an Outstanding Literary Arts Journal, and she was inducted into Sigma Tau Delta, the International English Honor Society, that same year.",
      "Based in Northeast Ohio, Haleigh lives with her partner and enjoys reading, listening to music, and creating art.",
    ],
    linkedin: "https://www.linkedin.com/",
    email: "team4@rgbcapitalgroup.com",
  },
];

export default function TeamPage() {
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
              Meet the RGB Team
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
              Get to know the people behind RGB Capital Group.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, index) => (
              <Reveal key={member.name + index} delay={index * 90}>
                <TeamMemberCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}