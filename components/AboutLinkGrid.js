import Reveal from "./Reveal";

const LINKS = [
  {
    title: "Meet the Team",
    description: "Get to know the people managing your portfolio.",
    href: "/about/team",
  },
  {
    title: "FAQ",
    description: "Find quick answers to common questions.",
    href: "/about/faq",
  },
];

export default function AboutLinkGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {LINKS.map((link, index) => (
        <Reveal key={link.href} delay={index * 90}>
          <a
            href={link.href}
            className="group flex h-full flex-col justify-between rounded-md border
              border-line bg-white p-7 shadow-sm transition-all duration-300 ease-out
              hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-black/10"
          >
            <div>
              <h3 className="text-lg font-bold text-[#2b2b2b]">{link.title}</h3>
              <p className="mt-2 text-sm text-muted">{link.description}</p>
            </div>
            <span
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b2b2b]
                transition-all duration-200 group-hover:gap-2.5 group-hover:text-accent"
            >
              Explore <span aria-hidden="true">&rarr;</span>
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}