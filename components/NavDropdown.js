export default function NavDropdown({ label, href, items }) {
  return (
    <div className="group relative">
      <a
        href={href}
        className="relative inline-block pb-1 text-base font-medium text-[#2b2b2b]
          transition-colors duration-200
          after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full
          after:origin-right after:scale-x-0 after:bg-accent after:transition-transform
          after:duration-300 after:ease-out
          group-hover:text-accent group-hover:after:origin-left group-hover:after:scale-x-100"
      >
        {label}
      </a>

      <div
        className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 translate-y-2
          rounded-md border border-line bg-white opacity-0 shadow-lg
          transition-all duration-200 ease-out
          group-hover:visible group-hover:translate-y-3 group-hover:opacity-100"
      >
        <ul className="py-2">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block px-5 py-2.5 text-sm text-[#2b2b2b] transition-colors
                  duration-150 hover:bg-[#f6f4f2] hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}