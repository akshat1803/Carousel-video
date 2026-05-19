import React from "react";

interface Props {
  progress: number;
}

function ProgressBar({ progress }: Props) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
      <div
        className="h-full bg-white transition-all duration-200"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default ProgressBar;
