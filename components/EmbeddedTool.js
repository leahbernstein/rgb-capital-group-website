import Reveal from "./Reveal";

export default function EmbeddedTool({ title, description, src, height = 800, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="rounded-md border border-line bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-xl font-bold text-[#2b2b2b] md:text-2xl">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted md:text-base">{description}</p>
        <div className="mt-6 overflow-hidden rounded-md border border-line">
          <iframe
            src={src}
            title={title}
            loading="lazy"
            className="w-full"
            style={{ height, border: "none" }}
          />
        </div>
      </div>
    </Reveal>
  );
}