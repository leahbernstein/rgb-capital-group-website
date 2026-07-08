import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Client Login | RGB Capital Group",
  description: "Access your RGB Client Portal or Wealthscape Investor account.",
};

const PORTALS = [
  {
    title: "RGB Client Portal",
    description: "Access your RGB Capital Group account and documents.",
    href: "https://main.yhlsoft.com/auth/users/webportal/rgb",
  },
  {
    title: "Wealthscape Investor Login",
    description: "Access your brokerage account through Wealthscape Investor.",
    href: "https://www.mystreetscape.com/auth/access/login",
  },
];

export default function LoginPage() {
  return (
    <>
      <Header />

      <section className="bg-[#EEEEEE] py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-muted">
              Client Login
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#2b2b2b] md:text-6xl">
              Access your account
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base text-muted md:text-lg">
              Choose your portal below to log in.
            </p>
          </Reveal>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
            {PORTALS.map((portal, index) => (
              <Reveal key={portal.href} delay={220 + index * 60}>
                <a
                  href={portal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col items-center justify-center rounded-md
                    border border-line bg-white px-8 py-12 text-center shadow-sm
                    transition-all duration-300 ease-out hover:-translate-y-1.5
                    hover:border-transparent hover:shadow-xl hover:shadow-black/10"
                >
                  <h3 className="text-2xl font-bold text-[#2b2b2b] transition-colors duration-200 group-hover:text-accent">
                    {portal.title}
                  </h3>
                  <p className="mt-3 text-base text-muted">{portal.description}</p>
                  <span
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold
                      text-[#2b2b2b] transition-all duration-200 group-hover:gap-2.5 group-hover:text-accent"
                  >
                    Log In <span aria-hidden="true">&rarr;</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}