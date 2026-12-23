"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, Loader2, AlertCircle, RotateCcw } from "lucide-react";
import { VideoFormat } from "@/lib/types";
import { isDirectVideoUrl } from "@/lib/video";
import VideoModal from "@/components/VideoModal";

interface CaseStudyVideoPlayerProps {
  videoUrl: string;
  posterUrl: string;
  title: string;
  format?: VideoFormat;
}

export default function CaseStudyVideoPlayer({
  videoUrl,
  posterUrl,
  title,
  format,
}: CaseStudyVideoPlayerProps) {
  const isDirectVideo = isDirectVideoUrl(videoUrl);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlayClick = () => {
    if (isDirectVideo) {
      setHasError(false);
      setIsLoading(true);
      setIsPlayingInline(true);
    } else {
      setIsModalOpen(true);
    }
  };

  const handleRetry = () => {
    const videoEl = videoRef.current;
    setHasError(false);
    setIsLoading(true);
    if (videoEl) {
      videoEl.load();
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  };

  return (
    <>
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-[#0C0A08] border border-[#B88E44]/40 shadow-2xl mb-14 group">
        {isDirectVideo && isPlayingInline ? (
          <>
            <video
              ref={videoRef}
              src={videoUrl}
              poster={posterUrl}
              controls
              autoPlay
              playsInline
              preload="metadata"
              controlsList="nodownload"
              onLoadStart={() => setIsLoading(true)}
              onWaiting={() => setIsLoading(true)}
              onCanPlay={() => setIsLoading(false)}
              onPlaying={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
              className="w-full h-full object-contain bg-black"
              aria-label={title}
            >
              Your browser does not support HTML5 video playback.
            </video>

            {isLoading && !hasError && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/35">
                <Loader2 className="w-10 h-10 text-[#E5927F] animate-spin" />
              </div>
            )}

            {hasError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0C0A08]/95 px-6 text-center">
                <AlertCircle className="w-10 h-10 text-[#E5927F]" />
                <p className="text-sm text-[#F7EEDF] max-w-md">
                  Unable to load the video for <span className="font-semibold">{title}</span>. Please try again.
                </p>
                <button
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] hover:scale-105 transition-transform"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <Image
              src={posterUrl}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <button
              type="button"
              onClick={handlePlayClick}
              className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform"
              aria-label={`Watch video reel for ${title}`}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] flex items-center justify-center shadow-[0_10px_30px_rgba(229,146,127,0.45)]">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
            </button>
          </>
        )}
      </div>

      {!isDirectVideo && isModalOpen && (
        <VideoModal
          isOpen={true}
          onClose={() => setIsModalOpen(false)}
          videoUrl={videoUrl}
          title={title}
          posterUrl={posterUrl}
          format={format}
        />
      )}
    </>
  );
}

