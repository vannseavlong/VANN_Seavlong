import React from "react";
import Image from "next/image";

interface FrameBase {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** macOS-style browser window. Content is cropped to a 16:10 viewport. */
export const BrowserFrame = ({
  src,
  alt,
  url,
  className = "",
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: FrameBase & { url?: string }) => (
  <div
    className={`overflow-hidden rounded-xl border border-white/10 bg-gray-900 shadow-2xl shadow-black/30 ring-1 ring-black/10 ${className}`}
  >
    <div className="flex items-center gap-3 bg-gray-800 px-3 py-2.5">
      <div className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
      </div>
      <div className="mx-auto flex h-5 w-full max-w-[70%] items-center justify-center truncate rounded-md bg-gray-700/70 px-3 text-[10px] text-gray-300">
        {url ?? "localhost"}
      </div>
      <div className="w-10" aria-hidden />
    </div>
    <div className="relative aspect-[16/10] w-full bg-gray-100">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top"
      />
    </div>
  </div>
);

/** Modern phone bezel with notch. Screenshots are 9:20. */
export const PhoneFrame = ({
  src,
  alt,
  className = "",
  priority,
  sizes = "(min-width: 1024px) 15vw, 40vw",
}: FrameBase) => (
  <div
    className={`relative rounded-[2rem] bg-gray-900 p-[6px] shadow-2xl shadow-black/40 ring-1 ring-white/20 ${className}`}
  >
    <div className="relative aspect-[9/20] w-full overflow-hidden rounded-[1.6rem] bg-white">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top"
      />
      <span
        aria-hidden
        className="absolute left-1/2 top-1.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/80"
      />
    </div>
  </div>
);

/** Terminal / editor window for code snippets. */
export const TerminalFrame = ({
  filename,
  language,
  code,
  className = "",
}: {
  filename: string;
  language: string;
  code: string;
  className?: string;
}) => (
  <div
    className={`overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] shadow-2xl shadow-black/30 ${className}`}
  >
    <div className="flex items-center gap-3 border-b border-white/10 bg-[#161b22] px-3 py-2.5">
      <div className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
      </div>
      <span className="text-xs text-gray-400">{filename}</span>
      <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-gray-400">
        {language}
      </span>
    </div>
    <pre className="overflow-x-auto p-4 text-[12.5px] leading-relaxed text-gray-200">
      <code>{code}</code>
    </pre>
  </div>
);

/** Plain rounded card used for illustrated (SVG) mockups. */
export const IllustrationFrame = ({
  src,
  alt,
  className = "",
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: FrameBase) => (
  <div
    className={`relative aspect-[8/5] overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/30 ring-1 ring-white/20 ${className}`}
  >
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
    />
  </div>
);
