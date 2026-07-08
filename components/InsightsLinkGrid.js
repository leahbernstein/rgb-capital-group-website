import Reveal from "./Reveal";

const LINKS = [
  {
    title: "Blog",
    description: "RGB Perspectives — our weekly newsletter, in blog form.",
    href: "/insights/blog",
  },
  {
    title: "Events",
    description: "Upcoming and past webinars and in-person events.",
    href: "/insights/events",
  },
  {
    title: "RGB Tools",
    description: "Explore the tools we use to monitor markets.",
    href: "/insights/tools",
  },
];

export default function InsightsLinkGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {LINKS.map((link, index) => (
        <Reveal key={link.href} delay={index * 90}>
          <a
            href={link.href}
            className="group flex h-full flex-col justify-between rounded-md border
              border-line bg-white p-8 shadow-sm transition-all duration-300 ease-out
              hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-black/10"
          >
            <div>
              <h3 className="text-xl font-bold text-[#2b2b2b]">{link.title}</h3>
              <p className="mt-3 text-sm text-muted md:text-base">{link.description}</p>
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