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
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <button
        onClick={onClose}
        className="absolute top-4 left-4 z-50 text-white text-xl bg-black/40 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/60 transition-colors"
      >
        ✕
      </button>

      <p className="absolute top-4 right-4 z-50 text-white/70 text-sm bg-black/40 px-3 py-1 rounded-full">
        {activeIndex + 1} / {videos.length}
      </p>

      <div
        ref={containerRef}
        className="flex h-full overflow-x-auto snap-x snap-mandatory gap-4 px-[15%] py-4"
        style={{ scrollbarWidth: "none" }}
      >
        {videos.map((video, index) => {
          const isNear = Math.abs(index - activeIndex) <= 2;
          return (
            <div
              key={video.id}
              className="flex-shrink-0 w-full h-full snap-center"
              onClick={() => setActiveIndex(index)}
            >
              {isNear ? (
                <VideoSlide video={video} isActive={index === activeIndex} />
              ) : (
                <div className="w-full h-full bg-gray-900 rounded-2xl" />
              )}
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-6 z-50">
        <button
          onClick={() => setActiveIndex((i) => Math.max(i - 1, 0))}
          disabled={activeIndex === 0}
          className="text-white bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 disabled:opacity-30 hover:bg-white/30 transition-colors"
        >
          ← Prev
        </button>
        <button
          onClick={() => setActiveIndex((i) => Math.min(i + 1, videos.length - 1))}
          disabled={activeIndex === videos.length - 1}
          className="text-white bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 disabled:opacity-30 hover:bg-white/30 transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default InnerSlider;
