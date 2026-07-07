const VARIANTS = {
  dark: "bg-dark text-white hover:bg-dark-hover hover:shadow-lg hover:shadow-dark/30",
  brand: "bg-brand text-white hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/30",
  outline:
    "bg-white/85 text-dark border border-dark hover:bg-white hover:shadow-lg hover:shadow-black/10",
};

const SIZES = {
  md: "px-6 py-3.5 text-sm",
  sm: "px-5 py-2.5 text-[13px]",
};

export default function Button({
  href = "#",
  variant = "dark",
  size = "md",
  children,
  className = "",
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold
        transition-all duration-200 ease-out
        hover:-translate-y-0.5 active:translate-y-0 active:shadow-none
        ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {children}
    </a>
  );
}