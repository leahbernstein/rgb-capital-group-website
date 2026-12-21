const FOOTER_COLUMNS = [
  {
    label: "Resources",
    links: [
      { text: "Blog", href: "/insights/blog" },
      { text: "Events", href: "/insights/events" },
      { text: "Market Monitor Tools", href: "/insights/tools" },
      { text: "Bond/Income Dashboard", href: "/insights/tools" },
    ],
  },
  {
    label: "About",
    links: [
      { text: "Contact", href: "/contact" },
      { text: "Client Login", href: "/login" },
      { text: "ADV Form Part 2", href: "https://static.fmgsuite.com/media/documents/9464fa7f-9407-43cc-83cf-c16689064c80.pdf" },
      { text: "Privacy Policy", href: "https://static.fmgsuite.com/media/documents/bca3d0b4-83d1-49a6-a6f6-1541b5666a68.pdf" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-footer px-6 py-14 text-footer-text">
      <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <h4 className="mb-4 text-[17px] font-bold text-white">RGB Capital Group</h4>
          <p className="mb-3.5 text-[13px] font-bold text-white">Contact</p>
          <address className="text-[13px] not-italic leading-loose text-footer-muted">
            RGB Capital Group
            <br />
            Office: 858.367.5200
            <br />
            Fax: 858.324.2050
            <br />
            <a
              href="mailto:info@rgbcapitalgroup.com"
              className="transition-colors duration-200 hover:text-white"
            >
              info@rgbcapitalgroup.com
            </a>
          </address>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.label}>
            <p className="mb-3.5 text-[13px] font-bold text-white">{col.label}</p>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => {
                const isObj = typeof link === "object";
                const text = isObj ? link.text : link;
                const href = isObj ? link.href : "#";
                return (
                  <li key={text}>
                    <a
                      href={href}
                      className="text-[13px] text-footer-muted transition-colors duration-200 hover:text-white"
                    >
                      {text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}