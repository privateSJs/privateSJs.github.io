import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import type { Photo } from "../../../content/photos.ts";

const AUTO_ADVANCE_MS = 4000;

type Props = {
  photos: Photo[];
};

/** Cross-fading photos with a caption. Moves on by itself every few seconds. */
export function PhotoSlideshow({ photos }: Props) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % photos.length), AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [index, photos.length]);

  if (!photo) return null;
  const caption = t(`about.photos.${photo.captionKey}`);

  return (
    <figure className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
        <AnimatePresence initial={false}>
          <motion.img
            key={photo.src}
            src={photo.src}
            alt={caption}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas/90 to-transparent p-5 pt-16">
          <figcaption className="font-mono text-sm text-ink">{caption}</figcaption>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          {photos.map((item, dotIndex) => (
            <span
              key={item.src}
              aria-hidden="true"
              className={`h-1 rounded-full transition-all duration-500 ${
                dotIndex === index ? "w-8 bg-signal" : "w-3 bg-line"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={t("about.previousPhoto")}
            onClick={() => setIndex((index - 1 + photos.length) % photos.length)}
            className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-signal hover:text-signal"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label={t("about.nextPhoto")}
            onClick={() => setIndex((index + 1) % photos.length)}
            className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-signal hover:text-signal"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </figure>
  );
}
