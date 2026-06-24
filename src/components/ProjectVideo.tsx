import { useEffect, useRef, useState } from "react";

interface ProjectVideoProps {
  src: string;
  title: string;
}

export default function ProjectVideo({ src, title }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      {
        threshold: 0.25, // 25% of the video element visible to play
        rootMargin: "0px"
      }
    );

    observer.observe(videoElement);

    return () => {
      observer.unobserve(videoElement);
    };
  }, []);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isIntersecting) {
      const playPromise = videoElement.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsLoading(false);
          })
          .catch((err) => {
            console.log("Auto-play was prevented or failed:", err);
          });
      }
    } else {
      videoElement.pause();
    }
  }, [isIntersecting]);

  return (
    <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] bg-[#0b0b12] overflow-hidden flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-700 rounded-[28px]">
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-[#0b0b12] flex items-center justify-center z-10">
          <div className="w-8 h-8 border-2 border-[oklch(0.74_0.23_38)]/20 border-t-[oklch(0.74_0.23_38)] rounded-full animate-spin" />
        </div>
      )}
      
      {/* Absolute video */}
      <video
        ref={videoRef}
        src={src}
        title={title}
        loop
        muted
        playsInline
        className="w-full h-full object-contain object-center bg-[#0b0b12] absolute inset-0 pointer-events-none select-none"
        onLoadedData={() => setIsLoading(false)}
      />
      
      {/* Subtle overlay gradient to keep the integration slick */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
