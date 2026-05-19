import React from "react";

interface Props {
  isPlaying: boolean;
  isMuted: boolean;
  likes: number;
  liked: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onLike: () => void;
  onShare: () => void;
}

function VideoControls({
  isPlaying,
  isMuted,
  likes,
  liked,
  onTogglePlay,
  onToggleMute,
  onLike,
  onShare,
}: Props) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 z-10">
    <div className="flex justify-end">
      <button
        onClick={onToggleMute}
        className="bg-black/40 backdrop-blur-sm rounded-full p-2 text-white text-xl"
      >
        {isMuted ? "🔇" : "🔊"}
      </button>
    </div>

  <div className="flex-1 flex items-center justify-center" onClick={onTogglePlay}>
      {!isPlaying && (
        <div className="bg-black/50 backdrop-blur-sm rounded-full p-5">
          <span className="text-white text-3xl">▶</span>
        </div>
      )}
    </div>

    <div className="absolute right-4 bottom-16 flex flex-col gap-5 items-center">
      <button
        onClick={onLike}
        className={`flex flex-col items-center text-white transition-transform active:scale-125 ${
          liked ? "scale-110" : ""
        }`}
      >
        <span className="text-2xl">{liked ? "❤️" : "🤍"}</span>
        <span className="text-xs mt-1">{likes}</span>
      </button>

      <button
        onClick={onShare}
        className="flex flex-col items-center text-white"
      >
        <span className="text-2xl">↗️</span>
        <span className="text-xs mt-1">Share</span>
      </button>
    </div>
  </div>
);
}
export default VideoControls;
