export default function LearnMore({ href = "#", className = "" }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b2b2b]
        transition-transform duration-200 ease-out hover:scale-105 hover:text-accent
        ${className}`}
    >
      Learn More
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        &rarr;
      </span>
    </a>
  );
}