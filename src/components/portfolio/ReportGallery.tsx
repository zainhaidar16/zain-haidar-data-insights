import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type ReportImage = { image_url: string; alt_text?: string | null; caption?: string | null };

export function ReportGallery({ images, title }: { images: ReportImage[]; title: string }) {
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const move = (direction: number) =>
    setActive((i) => (i === null ? 0 : (i + direction + images.length) % images.length));
  const image = active === null ? null : images[active];

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {images.map((img, i) => (
          <button
            key={img.image_url + i}
            type="button"
            onClick={(e) => {
              trigger.current = e.currentTarget;
              setActive(i);
            }}
            aria-label={`Enlarge ${title}, image ${i + 1}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-border-hairline bg-surface text-left transition-all duration-200 ease-out hover:-translate-y-[2px] hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-hairline bg-surface-secondary">
              <img
                src={img.image_url}
                alt={img.alt_text || `${title}, report page ${i + 1}`}
                width="1200"
                height="750"
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <span className="flex items-center justify-between gap-2 px-4 py-3 font-mono text-mono-sm text-on-surface-muted group-hover:text-accent">
              <span className="truncate">{img.caption || `Report view ${i + 1}`}</span>
              <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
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
          className="max-w-4xl border border-zinc-200/80 bg-white/95 p-6 text-on-surface shadow-xl backdrop-blur-lg"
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
          <DialogTitle className="font-headline text-headline-sm font-medium text-on-surface">
            {title} ·{" "}
            <span className="font-mono text-mono-md text-accent">
              {(active ?? 0) + 1} / {images.length}
            </span>
          </DialogTitle>
          <DialogDescription className="font-body text-body-sm text-on-surface-muted">
            {image?.caption || "Report screenshot"}
          </DialogDescription>
          {image && (
            <div className="overflow-hidden rounded-lg border border-border-hairline bg-surface-secondary">
              <img
                key={image.image_url}
                src={image.image_url}
                alt={image.alt_text || title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3 py-1.5 font-label text-label-md text-on-surface transition-colors hover:bg-surface-secondary"
                    onClick={() => move(-1)}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>
                  <span
                    className="px-2 font-mono text-mono-sm text-on-surface-muted"
                    aria-live="polite"
                  >
                    {(active ?? 0) + 1} of {images.length}
                  </span>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3 py-1.5 font-label text-label-md text-on-surface transition-colors hover:bg-surface-secondary"
                    onClick={() => move(1)}
                    aria-label="Next screenshot"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
            {image && (
              <a
                href={image.image_url}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-mono-sm text-accent hover:underline"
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
