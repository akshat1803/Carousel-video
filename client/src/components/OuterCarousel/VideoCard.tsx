import React from "react";
import { Video } from "../../types";

interface Props {
  video: Video;
  onClick: () => void;
}

function VideoCard({ video, onClick }: Props){
  return (
    <div
      className="flex-shrink-0 w-32 h-56 sm:w-40 sm:h-72 rounded-xl overflow-hidden cursor-pointer snap-center relative group"
      onClick={onClick}
    >
      <img
        src={video.thumbnail}
        alt={video.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-2">
        <p className="text-white text-xs font-semibold truncate">{video.title}</p>
        <p className="text-white/70 text-xs mt-0.5">❤️ {video.likes}</p>
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
          <span className="text-white text-xl">▶</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
