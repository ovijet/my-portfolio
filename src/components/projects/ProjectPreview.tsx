import Image from "next/image";

interface ProjectPreviewProps {
  src: string;
  alt: string;
  badge: string;
}

export function ProjectPreview({ src, alt, badge }: ProjectPreviewProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#080d19] select-none">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 88vw, (max-width: 900px) 48vw, 380px"
        draggable={false}
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Subtle bottom & top scrim so badges stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d19]/45 via-transparent to-[#080d19]/25"
      />

      {/* Floating badge overlay */}
      <div className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold backdrop-blur-md bg-[#0b111e]/80 text-[#5eead4] border border-teal-400/35 shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        {badge}
      </div>
    </div>
  );
}
