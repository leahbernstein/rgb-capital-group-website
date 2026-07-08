"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "./Button";
import NavLink from "./NavLink";
import NavDropdown from "./NavDropdown";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Philosophy", href: "/philosophy" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Meet the Team", href: "/about/team" },
      { label: "FAQ", href: "/about/faq" },
    ],
  },
  {
    label: "Insights",
    href: "/insights",
    children: [
      { label: "Blog", href: "/insights/blog" },
      { label: "Events", href: "/insights/events" },
      { label: "RGB Tools", href: "/insights/tools" },
    ],
  },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-50">
        {/* Top utility bar */}
        <div className="border-b border-line bg-[#544B4A]">
          <div className="flex w-full justify-end px-6 py-2 sm:px-10">
            <a
              href="/login"
              className="relative inline-block pb-0.5 text-xs text-white/75 transition-colors
                duration-200 hover:text-white
                after:absolute after:bottom-0 after:left-0 after:h-px after:w-full
                after:origin-right after:scale-x-0 after:bg-current after:transition-transform
                after:duration-300 hover:after:origin-left hover:after:scale-x-100"
            >
              Client Login
            </a>
          </div>
        </div>

        {/* Header / Nav */}
        <header className="border-b border-line bg-white">
          <div className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-8 px-6 py-3.5 sm:px-10">
            <a href="/" className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="RGB Capital Group"
                width={160}
                height={160}
                quality={100}
                className="h-11 w-auto"
                priority
              />
            </a>

            <nav className="hidden items-center justify-center gap-14 md:flex">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <NavDropdown
                    key={link.href}
                    label={link.label}
                    href={link.href}
                    items={link.children}
                  />
                ) : (
                  <NavLink key={link.href} href={link.href}>
                    {link.label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="flex items-center justify-end gap-4">
              <Button href="/contact" variant="brand" size="sm" className="hidden md:inline-flex">
                Contact Us
              </Button>

              <button
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
              >
                <span
                  className={`block h-0.5 w-6 rounded bg-[#2b2b2b] transition-transform duration-200 ${
                    isOpen ? "translate-y-2 rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 rounded bg-[#2b2b2b] transition-opacity duration-200 ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 rounded bg-[#2b2b2b] transition-transform duration-200 ${
                    isOpen ? "-translate-y-2 -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Mobile menu panel */}
          <div
            className={`overflow-hidden border-t border-line transition-all duration-300 ease-out md:hidden ${
              isOpen ? "max-h-96" : "max-h-0 border-t-0"
            }`}
          >
            <div className="flex flex-col gap-1 px-6 pb-5 pt-2">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.href} className="border-b border-line">
                    <button
                      onClick={() =>
                        setOpenMobileSubmenu((prev) => (prev === link.label ? null : link.label))
                      }
                      aria-expanded={openMobileSubmenu === link.label}
                      className="flex w-full items-center justify-between py-3 text-base
                        font-medium transition-colors duration-200 hover:text-accent"
                    >
                      {link.label}
                      <span
                        className={`transition-transform duration-200 ${
                          openMobileSubmenu === link.label ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      >
                        &#9662;
                      </span>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-out ${
                        openMobileSubmenu === link.label ? "max-h-60" : "max-h-0"
                      }`}
                    >
                      <div className="flex flex-col gap-1 pb-3 pl-4">
                        {link.children.map((child) => (
                          <a
                            key={child.href}
                            href={child.href}
                            onClick={() => setIsOpen(false)}
                            className="py-2 text-sm text-muted transition-colors duration-200 hover:text-accent"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="border-b border-line py-3 text-base font-medium
                      transition-[color,padding-left] duration-200 hover:pl-1.5 hover:text-accent"
                  >
                    {link.label}
                  </a>
                )
              )}
              <Button href="/contact" variant="brand" size="sm" className="mt-3 w-fit">
                Contact Us
              </Button>
            </div>
          </div>
        </header>
      </div>

      {/* Spacer so fixed header doesn't cover page content underneath it */}
      <div className="h-[104px]" aria-hidden="true" />
    </>
  );
}