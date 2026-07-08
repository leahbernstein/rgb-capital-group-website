import Reveal from "./Reveal";

// Placeholder value copy — swap in your finalized wording whenever you're ready.
const VALUES = [
  {
    number: "01",
    title: "Preservation First",
    description:
      "We prioritize protecting your principal before pursuing additional growth.",
  },
  {
    number: "02",
    title: "Active Risk Management",
    description:
      "We continuously monitor markets and adjust exposure to manage downside risk.",
  },
  {
    number: "03",
    title: "Long-Term Discipline",
    description:
      "We make decisions based on your retirement timeline, not short-term market noise.",
  },
  {
    number: "04",
    title: "Full Transparency",
    description: "You'll always know what you're invested in and why.",
  },
];

export default function ValuesGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {VALUES.map((value, index) => (
        <Reveal key={value.number} delay={index * 90}>
          <div
            className="group h-full rounded-md border border-line bg-white p-7 shadow-sm
              transition-all duration-300 ease-out hover:-translate-y-1.5
              hover:shadow-xl hover:shadow-black/10"
          >
            <span className="font-serif text-3xl text-accent">{value.number}</span>
            <h3 className="mt-4 text-lg font-bold text-[#2b2b2b]">{value.title}</h3>
            <p className="mt-2 text-sm text-muted">{value.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}