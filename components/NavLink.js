export default function NavLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      className={`relative inline-block pb-1 text-base font-medium text-[#2b2b2b]
        transition-colors duration-200 hover:text-accent
        after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full
        after:origin-right after:scale-x-0 after:bg-accent after:transition-transform
        after:duration-300 after:ease-out hover:after:origin-left hover:after:scale-x-100
        ${className}`}
    >
      {children}
    </a>
  );
}