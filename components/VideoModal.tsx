"use client";

import { useEffect, useRef, useState } from "react";
import { X, Loader2, AlertCircle, RotateCcw } from "lucide-react";
import { VideoFormat } from "@/lib/types";
import { isDirectVideoUrl, buildEmbedAutoplayUrl } from "@/lib/video";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
  posterUrl?: string;
  format?: VideoFormat;
}

export default function VideoModal({
  isOpen,
  onClose,
  videoUrl,
  title,
  posterUrl,
  format,
}: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const isDirectVideo = isDirectVideoUrl(videoUrl);
  const isVertical = format === "9:16";

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [videoUrl, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!isOpen || !isDirectVideo || !videoEl) return;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Browser blocked unmuted autoplay; controls remain visible for user playback.
      });
    }

    return () => {
      videoEl.pause();
      videoEl.currentTime = 0;
    };
  }, [isOpen, isDirectVideo, videoUrl]);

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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0B0809]/95 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Playing video: ${title}`}
    >
      <div
        className={`relative w-full bg-black rounded-2xl overflow-hidden border border-[#B88E44]/40 shadow-2xl ${
          isVertical
            ? "max-w-sm sm:max-w-md aspect-[9/16] max-h-[85vh]"
            : "max-w-5xl aspect-video max-h-[85vh]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0C0A08]/80 hover:bg-gradient-to-r hover:from-[#F5C7B8] hover:to-[#E5927F] text-[#F7EEDF] hover:text-[#0C0A08] flex items-center justify-center transition-all duration-200 border border-[#B88E44]/40 shadow-lg"
          aria-label="Close video player"
        >
          <X className="w-5 h-5" />
        </button>

        {isDirectVideo ? (
          <>
            <video
              ref={videoRef}
              src={videoUrl}
              poster={posterUrl}
              controls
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
                <Loader2 className="w-9 h-9 text-[#E5927F] animate-spin" />
              </div>
            )}

            {hasError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0C0A08]/95 px-6 text-center">
                <AlertCircle className="w-10 h-10 text-[#E5927F]" />
                <p className="text-sm text-[#F7EEDF] max-w-md">
                  Unable to load the video for <span className="font-semibold">{title}</span>. Please check your connection and try again.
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
          <iframe
            src={buildEmbedAutoplayUrl(videoUrl)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        )}
      </div>
    </div>
  );
}
