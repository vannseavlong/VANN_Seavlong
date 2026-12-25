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

/**
 * Phone mockup. Every measurement is in cqw (a share of the frame's own width),
 * so the corners and bezel keep the same proportions at any size.
 * Web captures have no status bar, so one is drawn above them to stop the
 * rounded corners cutting into the page. Set `hasStatusBar` for native app
 * screenshots, which already include their own.
 */
export const PhoneFrame = ({
  src,
  alt,
  className = "",
  priority,
  sizes = "(min-width: 1024px) 15vw, 40vw",
  hasStatusBar = false,
}: FrameBase & { hasStatusBar?: boolean }) => (
  <div className={className} style={{ containerType: "inline-size" }}>
    <div className="relative rounded-[15cqw] bg-gradient-to-b from-gray-500 via-gray-800 to-gray-600 p-[1cqw] shadow-2xl shadow-black/40">
      {/* side buttons */}
      <span aria-hidden className="absolute -left-[1.2cqw] top-[38cqw] h-[14cqw] w-[1.4cqw] rounded-l-full bg-gray-600" />
      <span aria-hidden className="absolute -left-[1.2cqw] top-[55cqw] h-[14cqw] w-[1.4cqw] rounded-l-full bg-gray-600" />
      <span aria-hidden className="absolute -right-[1.2cqw] top-[48cqw] h-[22cqw] w-[1.4cqw] rounded-r-full bg-gray-600" />
      <div className="rounded-[14cqw] bg-black p-[2cqw]">
        <div className="relative overflow-hidden rounded-[12cqw] bg-black">
          {!hasStatusBar && (
            <div aria-hidden className="relative h-[11cqw] w-full">
              {/* stretches the top row of the capture, so the bar matches the page */}
              <div
                className="absolute inset-0"
                style={{ backgroundImage: `url("${src}")`, backgroundSize: "100% 20000%" }}
              />
              <div className="absolute inset-0 flex items-center justify-between px-[8cqw] text-white mix-blend-difference">
                <span className="text-[4.2cqw] font-semibold leading-none">9:41</span>
                <span className="flex items-center gap-[1.5cqw]">
                  <span className="flex h-[3cqw] items-end gap-[0.6cqw]">
                    <span className="h-[35%] w-[0.9cqw] bg-white" />
                    <span className="h-[55%] w-[0.9cqw] bg-white" />
                    <span className="h-[78%] w-[0.9cqw] bg-white" />
                    <span className="h-full w-[0.9cqw] bg-white" />
                  </span>
                  <span className="h-[3cqw] w-[6cqw] rounded-[0.8cqw] border border-white p-[0.4cqw]">
                    <span className="block h-full w-3/4 bg-white" />
                  </span>
                </span>
              </div>
            </div>
          )}
          <div className={`relative w-full ${hasStatusBar ? "aspect-[9/20]" : "aspect-[390/844]"}`}>
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top"
            />
          </div>
          {hasStatusBar ? (
            <span aria-hidden className="absolute left-1/2 top-[2.4cqw] h-[3.6cqw] w-[3.6cqw] -translate-x-1/2 rounded-full bg-black" />
          ) : (
            <>
              <span aria-hidden className="absolute left-1/2 top-[2cqw] h-[7cqw] w-[26cqw] -translate-x-1/2 rounded-full bg-black" />
              <span aria-hidden className="absolute bottom-[2cqw] left-1/2 h-[1.2cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-white/80 mix-blend-difference" />
            </>
          )}
        </div>
      </div>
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
