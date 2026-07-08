"use client";

import { useState } from "react";

export default function EventsAccordion({ events }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="divide-y divide-line rounded-md border border-line">
      {events.map((event, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={event.title + event.date}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full flex-col gap-2 p-6 text-left transition-colors duration-200 hover:bg-[#f6f4f2] md:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                    event.type === "Webinar"
                      ? "bg-[#EEEEEE] text-[#2b2b2b]"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  {event.type}
                </span>
                <span className="text-sm text-muted">{event.date}</span>
                <span className="text-sm text-muted">·</span>
                <span className="text-sm text-muted">{event.time}</span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold text-[#2b2b2b] md:text-xl">{event.title}</h3>
                <span
                  className={`mt-1 shrink-0 text-xl transition-transform duration-300 ${
                    isOpen ? "rotate-45 text-accent" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </div>

              {event.location && (
                <p className="text-sm text-muted">{event.location}</p>
              )}
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-out ${
                isOpen ? "max-h-60" : "max-h-0"
              }`}
            >
              <div className="px-6 pb-6 md:px-8 md:pb-8">
                <p className="text-sm text-muted md:text-base">{event.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}