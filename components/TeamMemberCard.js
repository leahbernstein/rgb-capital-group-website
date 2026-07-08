"use client";

import { useState } from "react";
import Image from "next/image";

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45z" />
    </svg>
  );
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

// Renders a bio: an array where each item is either a paragraph string
// or a { list: [...] } object rendered as a bullet list (e.g. degrees/designations).
function BioContent({ bio }) {
  return (
    <>
      {bio.map((block, i) =>
        typeof block === "string" ? (
          <p key={i} className="mt-3 first:mt-0">
            {block}
          </p>
        ) : (
          <ul key={i} className="mt-3 list-disc space-y-1 pl-5 first:mt-0">
            {block.list.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        )
      )}
    </>
  );
}

export default function TeamMemberCard({ member }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-md bg-[#EEEEEE]">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="mt-5 flex w-full items-center justify-between gap-4 text-left"
      >
        <h3 className="text-xl font-bold text-[#2b2b2b] transition-colors duration-200 hover:text-accent">
          {member.name}
        </h3>
        <span
          className={`shrink-0 text-3xl leading-none text-[#2b2b2b] transition-all duration-300 ease-out
            hover:text-accent ${isOpen ? "rotate-45 text-accent" : ""}`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-accent">
        {member.title}
      </p>

      <div className="mt-2 flex items-center gap-3">
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn`}
          className="text-[#2b2b2b] transition-colors duration-200 hover:text-accent"
        >
          <LinkedInIcon className="h-5 w-5" />
        </a>
        <a
          href={`mailto:${member.email}`}
          aria-label={`Email ${member.name}`}
          className="text-[#2b2b2b] transition-colors duration-200 hover:text-accent"
        >
          <MailIcon className="h-5 w-5" />
        </a>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "mt-4 max-h-[1200px]" : "max-h-0"
        }`}
      >
        <div className="text-sm leading-relaxed text-muted md:text-base">
          <BioContent bio={member.bio} />
        </div>
      </div>
    </div>
  );
}