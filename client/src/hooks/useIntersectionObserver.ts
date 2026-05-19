import { useEffect, useRef } from "react";

export const useIntersectionObserver = (
  callback: (isVisible: boolean) => void,
  options?: IntersectionObserverInit
) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => callback(entry.isIntersecting),
      { threshold: 0.6, ...options }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [callback, options]);

  return ref;
};
