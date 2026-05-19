import React, { useState } from "react";
import { useVideos } from "../../hooks/useVideos";
import VideoCard from "./VideoCard";
import InnerSlider from "../InnerSlider/InnerSlider";

function OuterCarousel() {
  const { data: videos, isLoading, error } = useVideos();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (isLoading) return (
    <div className="flex gap-4 overflow-x-auto pb-4 px-4">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="flex-shrink-0 w-40 h-72 rounded-xl bg-gray-800 animate-pulse" />
      ))}
    </div>
  );

  if (error) return (
    <div className="text-center p-8 text-red-400">
      Failed to load videos. Make sure the server is running on port 5000.
    </div>
  );

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4 px-4 snap-x snap-mandatory scrollbar-hide">
        {videos?.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      {selectedIndex !== null && videos && (
        <InnerSlider
          videos={videos}
          initialIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </>
  );
};

export default OuterCarousel;
