import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type ReportImage = { image_url: string; alt_text?: string | null; caption?: string | null };

export function ReportGallery({ images, title }: { images: ReportImage[]; title: string }) {
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const move = (direction: number) =>
    setActive((i) => (i === null ? 0 : (i + direction + images.length) % images.length));
  const image = active === null ? null : images[active];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
        {images.map((img, i) => {
          const label = img.caption || `Report view ${i + 1}`;
          const failed = Boolean(failedImages[img.image_url]);
          return (
            <button
              key={img.image_url + i}
              type="button"
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setActive(i);
              }}
              aria-label={`Inspect ${title}: ${label}`}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border-hairline bg-surface text-left transition-colors duration-150 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <div className="aspect-[16/9] w-full border-b border-border-hairline bg-surface-secondary p-2">
                {failed ? (
                  <div className="flex h-full w-full items-center justify-center rounded bg-surface p-4 text-center font-body text-body-sm text-on-surface-muted">
                    Preview unavailable. Select to open full-size image.
                  </div>
                ) : (
                  <img
                    src={img.image_url}
                    alt=""
                    aria-hidden="true"
                    width="1200"
                    height="675"
                    loading="lazy"
                    onError={() => setFailedImages((prev) => ({ ...prev, [img.image_url]: true }))}
                    className="h-full w-full rounded bg-surface object-contain"
                  />
                )}
              </div>
              <span className="flex min-h-[44px] items-center justify-between gap-2 px-4 py-2.5 font-mono text-mono-sm font-medium text-on-surface-muted group-hover:text-accent">
                <span className="min-w-0 break-words">{label}</span>
                <span className="shrink-0" aria-hidden="true">
                  ↗
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <DialogContent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            trigger.current?.focus();
          }}
          className="max-w-4xl border border-border-hairline bg-white text-on-surface shadow-xl"
          onKeyDown={(e) => {
            if (images.length > 1 && e.key === "ArrowRight") {
              e.preventDefault();
              move(1);
            }
            if (images.length > 1 && e.key === "ArrowLeft") {
              e.preventDefault();
              move(-1);
            }
          }}
        >
          <DialogTitle className="pr-12 font-headline text-headline-sm font-semibold text-on-surface text-pretty">
            {title} ·{" "}
            <span className="font-mono text-mono-md font-medium text-accent">
              {(active ?? 0) + 1} / {images.length}
            </span>
          </DialogTitle>
          <DialogDescription className="break-words font-body text-body-sm text-on-surface-muted text-pretty">
            {image?.caption || "Full-resolution report screenshot"}
          </DialogDescription>
          {image && (
            <div className="overflow-hidden rounded-lg border border-border-hairline bg-surface-secondary p-2">
              {failedImages[image.image_url] ? (
                <div className="p-6 text-center font-body text-body-sm text-on-surface-muted">
                  This screenshot could not be loaded inline. Use the full-size image link below.
                </div>
              ) : (
                <img
                  key={image.image_url}
                  src={image.image_url}
                  alt={image.alt_text || `${title} — ${image.caption || "Report screenshot"}`}
                  onError={() => setFailedImages((prev) => ({ ...prev, [image.image_url]: true }))}
                  className="max-h-[65vh] w-full rounded bg-surface object-contain"
                />
              )}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3.5 py-2 font-label text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    onClick={() => move(-1)}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <span
                    className="px-2 font-mono text-mono-sm font-medium text-on-surface-muted"
                    aria-live="polite"
                  >
                    {(active ?? 0) + 1} of {images.length}
                  </span>
                  <button
                    type="button"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3.5 py-2 font-label text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    onClick={() => move(1)}
                    aria-label="Next screenshot"
                  >
                    <span>Next</span>
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            {image && (
              <a
                href={image.image_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-lg px-2 font-mono text-mono-sm font-medium text-accent hover:text-accent-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Open full-size image ↗
              </a>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
