import React, { useRef, useState, useCallback, useEffect } from "react";
import { Video } from "../../types";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import VideoControls from "./VideoControls";
import ProgressBar from "./ProgressBar";
import { postLike, postShare } from "../../services/api";

interface Props {
  video: Video;
  isActive: boolean;
}

function VideoSlide({ video, isActive }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [likes, setLikes] = useState(video.likes);
  const [liked, setLiked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVisibilityChange = useCallback(
    (isVisible: boolean) => {
      const vid = videoRef.current;
      if (!vid) return;
      if (isVisible && isActive) {
        vid.play().catch(() => {});
        setIsPlaying(true);
      } else {
        vid.pause();
        setIsPlaying(false);
      }
    },
    [isActive]
  );

  const observerRef = useIntersectionObserver(handleVisibilityChange);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isActive) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleLike = async () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
    await postLike({ videoId: video.id });
  };

  const handleShare = async () => {
    const url = `${window.location.href}?v=${video.id}`;

    if (navigator.share) {
      await navigator.share({ title: video.title, text: video.description, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link copied!");
    }

    await postShare({ videoId: video.id, platform: "copy" });
  };

  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/50">
          <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      <video
        ref={(el) => {
          (videoRef as React.MutableRefObject<HTMLVideoElement | null>).current = el;
          (observerRef as React.MutableRefObject<HTMLVideoElement | null>).current = el;
        }}
        src={video.url}
        poster={video.thumbnail}
        muted={isMuted}
        loop
        playsInline
        preload="none"
        className="w-full h-full object-cover"
        onTimeUpdate={handleTimeUpdate}
        onCanPlay={() => setIsLoading(false)}
        onWaiting={() => setIsLoading(true)}
      />

      <ProgressBar progress={progress} />

      <VideoControls
        isPlaying={isPlaying}
        isMuted={isMuted}
        likes={likes}
        liked={liked}
        onTogglePlay={togglePlay}
        onToggleMute={toggleMute}
        onLike={handleLike}
        onShare={handleShare}
      />

      {/* Video title overlay */}
      <div className="absolute bottom-8 left-4 right-16 z-10 pointer-events-none">
        <p className="text-white font-semibold text-sm drop-shadow">{video.title}</p>
        <p className="text-white/70 text-xs mt-1">{video.description}</p>
      </div>
    </div>
  );
}

export default VideoSlide;
