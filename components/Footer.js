const FOOTER_COLUMNS = [
  {
    label: "Features",
    links: ["Core Features", "Pro Experience", "Integrations"],
  },
  {
    label: "Resources",
    links: ["Blog", "Events", "Market Monitor Tools", "Bond/Income Dashboard"],
  },
  {
    label: "About",
    links: [
      { text: "Contact", href: "#" },
      { text: "Client Login", href: "/login" },
      { text: "ADV Form", href: "#" },
      { text: "Privacy Policy", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="insights" className="bg-footer px-6 py-14 text-footer-text">
      <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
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