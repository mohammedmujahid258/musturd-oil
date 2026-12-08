"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Film, Play, Video, X } from "lucide-react";
import { PREPARATION_VIDEOS, PreparationVideoItem } from "@/lib/data";

export function PreparationVideosSection({
  videos = PREPARATION_VIDEOS,
  heading = "From Seeds to Pure Oil",
}: {
  videos?: PreparationVideoItem[];
  heading?: string;
}) {
  const [activeVideo, setActiveVideo] = useState<PreparationVideoItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      videoRef.current?.pause();
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", onClose);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const openVideo = (item: PreparationVideoItem) => {
    setActiveVideo(item);
    dialogRef.current?.showModal();
  };

  return (
    <section
      id="oil-preparation-videos"
      aria-labelledby="preparation-videos-heading"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#3A4F2B]/25 bg-gradient-to-br from-[#FAF6EC] via-[#F4ECD8] to-[#EEF2E6] p-6 shadow-sm sm:p-10"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#3A4F2B]/15 pb-7 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3A4F2B]/30 bg-[#3A4F2B] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#F4C531]">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            Millhouse Video Gallery
          </div>
          <h2
            id="preparation-videos-heading"
            className="mt-3 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3F3729] sm:text-base">
            Watch our real oil preparation videos step by step—each clip documents the actual equipment and handling used in our facility.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#3A4F2B]/30 bg-[#FFFDF7] px-5 text-xs font-semibold text-[#24361A] transition-colors hover:bg-[#3A4F2B] hover:text-white"
        >
          Ask About Our Mill Process
        </Link>
      </div>

      {videos.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#3A4F2B]/20 bg-[#FFFDF7] shadow-2xs transition-shadow hover:shadow-md"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openVideo(item)}
                  className="relative block aspect-video w-full overflow-hidden bg-[#24361A] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D49B1A]"
                  aria-label={`Play video: ${item.title}`}
                >
                  {item.posterUrl ? (
                    <Image
                      src={item.posterUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <video
                      src={item.videoUrl}
                      preload="metadata"
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FAF6EC] bg-[#D49B1A] text-[#1C1912] shadow-md transition-transform group-hover:scale-105">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-[#24361A]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#F4C531]">
                    Step {item.stepNumber}
                  </span>
                  {item.durationLabel && (
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[11px] text-white">
                      {item.durationLabel}
                    </span>
                  )}
                </button>

                <div className="p-5">
                  <h3 className="font-serif text-xl font-bold text-[#1C1912]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B4333]">
                    {item.shortDescription}
                  </p>
                </div>
              </div>

              <div className="border-t border-amber-900/10 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => openVideo(item)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#3A4F2B] hover:text-[#1C1912]"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Watch Step {item.stepNumber}
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-[#3A4F2B]/35 bg-[#FFFDF7] p-8 text-center sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3A4F2B]/10 text-[#3A4F2B]">
            <Video className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-serif text-2xl font-bold text-[#1C1912]">
            Preparation videos coming soon
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#4B4333]">
            No preparation video files have been added to the project yet. Once your real preparation videos are placed in{" "}
            <code className="rounded bg-[#F3EBD8] px-1.5 py-0.5 font-mono text-xs text-[#8C3B14]">
              public/videos/
            </code>
            , this gallery will display each step with thumbnails, a responsive player, and step-by-step descriptions based strictly on what is shown.
          </p>
        </div>
      )}

      {/* Native Modal Video Player */}
      <dialog
        ref={dialogRef}
        aria-labelledby="video-modal-title"
        className="quick-view-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeVideo && (
          <div className="bg-[#FAF6EC] text-[#1C1912]">
            <div className="flex items-start justify-between gap-4 border-b border-amber-900/15 px-6 py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#3A4F2B]">
                  Step {activeVideo.stepNumber}
                </p>
                <h1 id="video-modal-title" className="mt-0.5 font-serif text-xl font-bold sm:text-2xl">
                  {activeVideo.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20 bg-white text-[#1C1912]"
                aria-label="Close video player"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6">
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster={activeVideo.posterUrl}
                width={1280}
                height={720}
                className="aspect-video w-full rounded-2xl bg-black"
                src={activeVideo.videoUrl}
              />
              <p className="mt-4 text-sm leading-relaxed text-[#4B4333]">
                {activeVideo.shortDescription}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
