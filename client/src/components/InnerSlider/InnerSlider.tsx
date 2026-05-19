import { useState, useEffect, useRef } from "react";
import { Video } from "../../types";
import VideoSlide from "./VideoSlide";

interface Props {
  videos: Video[];
  initialIndex: number;
  onClose: () => void;
}

function InnerSlider({ videos, initialIndex, onClose }: Props) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActiveIndex((i) => Math.min(i + 1, videos.length - 1));
      if (e.key === "ArrowLeft") setActiveIndex((i) => Math.max(i - 1, 0));
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [videos.length, onClose]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const slide = container.children[activeIndex] as HTMLElement;
    if (slide) slide.scrollIntoView({ behavior: "smooth", inline: "center" });
  }, [activeIndex]);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">

      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 left-4 z-50 text-white text-xl bg-black/40 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/60 transition-colors"
      >
        ✕
      </button>

      {/* Counter */}
      <p className="absolute top-4 right-4 z-50 text-white/70 text-sm bg-black/40 px-3 py-1 rounded-full">
        {activeIndex + 1} / {videos.length}
      </p>

      {/* Desktop prev arrow */}
      <button
        onClick={() => setActiveIndex((i) => Math.max(i - 1, 0))}
        disabled={activeIndex === 0}
        className="hidden sm:flex absolute left-4 z-50 text-white bg-white/20 backdrop-blur-sm rounded-full w-10 h-10 items-center justify-center disabled:opacity-30 hover:bg-white/30 transition-colors"
      >
        ‹
      </button>

      {/* Desktop next arrow */}
      <button
        onClick={() => setActiveIndex((i) => Math.min(i + 1, videos.length - 1))}
        disabled={activeIndex === videos.length - 1}
        className="hidden sm:flex absolute right-4 z-50 text-white bg-white/20 backdrop-blur-sm rounded-full w-10 h-10 items-center justify-center disabled:opacity-30 hover:bg-white/30 transition-colors"
      >
        ›
      </button>

      {/* 9:16 reel container — horizontal swipe */}
      <div
        ref={containerRef}
        className="flex h-full items-center overflow-x-auto snap-x snap-mandatory gap-3"
        style={{ scrollbarWidth: "none" }}
      >
        {videos.map((video, index) => {
          const isNear = Math.abs(index - activeIndex) <= 2;
          return (
            <div
              key={video.id}
              className="flex-shrink-0 snap-center flex items-center justify-center"
              style={{ width: "100vw" }}
              onClick={() => setActiveIndex(index)}
            >
              {/* 9:16 aspect ratio card */}
              <div
                className="relative rounded-2xl overflow-hidden bg-black"
                style={{
                  height: "min(90vh, 100vw * 16 / 9)",
                  width: "min(calc(90vh * 9 / 16), 90vw)",
                  maxHeight: "90vh",
                  maxWidth: "420px",
                }}
              >
                {isNear ? (
                  <VideoSlide video={video} isActive={index === activeIndex} />
                ) : (
                  <div className="w-full h-full bg-gray-900" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InnerSlider;
