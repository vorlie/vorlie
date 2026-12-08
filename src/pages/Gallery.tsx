import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Image as ImageIcon, X, ZoomIn } from "lucide-react";

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 240 : -240,
    opacity: 0,
    scale: 0.94,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 240 : -240,
    opacity: 0,
    scale: 0.94,
  }),
};

interface GalleryImage {
  id: number;
  url: string;
  title: string;
  uploadedAt: string;
}

const WORKER_URL = "https://gallery-api.vorlie.pl/";

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    fetch(WORKER_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Worker not giving valid response yet");
        return res.json();
      })
      .then((data) => {
        const validImages = data.filter((img: GalleryImage) => {
          try {
            const url = new URL(img.url, window.location.origin);
            const isInImagesPath = url.pathname.startsWith("/images/");
            const isImage = /\.(png|jpe?g|webp|gif|avif)$/i.test(url.pathname);
            return isInImagesPath && isImage;
          } catch {
            return false;
          }
        });
        setImages(validImages);
      })
      .catch((error: unknown) => {
        console.error("Failed to load gallery:", error);
        setImages([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setSelectedIndex((prev) => {
        if (prev === null) return 0;
        return (prev + newDirection + images.length) % images.length;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, paginate]);

  const modalContent = (
    <AnimatePresence>
      {selectedIndex !== null && images.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={images[selectedIndex].title}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox__button gallery-lightbox__button--close"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex(null);
            }}
            aria-label="Close gallery"
          >
            <X size={18} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="gallery-lightbox__button gallery-lightbox__button--previous"
            onClick={(event) => {
              event.stopPropagation();
              paginate(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="gallery-lightbox__button gallery-lightbox__button--next"
            onClick={(event) => {
              event.stopPropagation();
              paginate(1);
            }}
            aria-label="Next image"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={selectedIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "tween", duration: 0.18, ease: "easeOut" },
                opacity: { duration: 0.15 },
              }}
              className="gallery-lightbox__content"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={images[selectedIndex].url}
                alt={images[selectedIndex].title}
                className="gallery-lightbox__image"
              />

              <div className="gallery-lightbox__caption">
                <h2>{images[selectedIndex].title}</h2>
                <p className="tabular">
                  {new Date(images[selectedIndex].uploadedAt).toLocaleDateString(
                    undefined,
                    { year: "numeric", month: "short", day: "numeric" },
                  )}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="page gallery-page">
      <header className="page-bar">
        <div className="page-bar__main">
          <span className="page-bar__eyebrow">Visuals</span>
          <h1 className="page-bar__title">Gallery</h1>
          <p className="page-bar__description">
            Screenshots, setups, and snapshots.
          </p>
        </div>

        {!isLoading && images.length > 0 && (
          <div className="page-bar__actions">
            <span className="mono-tag tabular">{images.length} items</span>
          </div>
        )}
      </header>

      {isLoading ? (
        <div className="gallery-page__loading">
          <div className="gallery-page__spinner" />
        </div>
      ) : images.length === 0 ? (
        <div className="gallery-page__empty">
          <ImageIcon size={22} aria-hidden="true" />
          <h2>No images found</h2>
          <p>The gallery is currently empty.</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {images.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              className="gallery-card"
              aria-label={`View ${image.title}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="gallery-card__image"
                loading="lazy"
              />

              <div className="gallery-card__overlay">
                <div>
                  <h3>{image.title}</h3>
                  <time className="tabular">
                    {new Date(image.uploadedAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>

                <ZoomIn size={16} aria-hidden="true" />
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {typeof document !== "undefined" &&
        createPortal(modalContent, document.body)}
    </div>
  );
}
