import React, { useEffect, useRef, useState } from 'react';
import { type CaseStudyVideo } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectVideoPlayerProps {
  video: CaseStudyVideo;
  projectTitle: string;
}

function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ProjectVideoPlayer({
  video,
  projectTitle,
}: ProjectVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalDuration = video.durationSec;

  // Reset when switching projects
  useEffect(() => {
    setIsPlaying(false);
    setElapsed(0);
  }, [video]);

  useEffect(() => {
    if (!isPlaying) return;

    let lastTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const deltaSec = (now - lastTime) / 1000;
      lastTime = now;

      setElapsed((prev) => {
        const next = prev + deltaSec;
        if (next >= totalDuration) {
          return 0; // loop smoothly while playing
        }
        return next;
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, totalDuration]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const togglePlay = () => setIsPlaying((prev) => !prev);

  const handleRestart = () => {
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleScrub = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setElapsed(ratio * totalDuration);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (document.fullscreenElement === containerRef.current) {
        await document.exitFullscreen();
      } else if (containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in sandboxed iframes; fail gracefully
    }
  };

  const slideCount = video.slides.length;
  const slideDuration = totalDuration / slideCount;
  const activeSlideIndex = Math.min(
    slideCount - 1,
    Math.floor(elapsed / slideDuration)
  );
  const slideProgress = (elapsed % slideDuration) / slideDuration;
  const activeSlide = video.slides[activeSlideIndex];
  const progressPercent = (elapsed / totalDuration) * 100;

  return (
    <div className="flex flex-col gap-gutter-md">
      <div
        ref={containerRef}
        className="relative w-full aspect-video rounded-lg overflow-hidden bg-deep-navy shadow-md select-none group"
      >
        {/* Active animated visual layer */}
        <div
          key={activeSlideIndex}
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: isPlaying
              ? `scale(${1.02 + slideProgress * 0.08})`
              : 'scale(1.02)',
          }}
        >
          <SafeImage
            src={isPlaying || elapsed > 0 ? activeSlide.imageUrl : video.posterUrl}
            alt={video.title}
            fallbackLabel={projectTitle}
            fallbackBgClass="bg-deep-navy text-white"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Measured contrast scrim for kinetic typography & controls */}
        <div className="absolute inset-0 bg-gradient-to-t from-on-canvas/85 via-deep-navy/25 to-on-canvas/20 pointer-events-none" />

        {/* Subtle kinetic editorial overlay while playing */}
        <div
          className={`absolute inset-x-gutter-lg md:inset-x-gutter-xl bottom-20 md:bottom-24 pointer-events-none transition-all duration-300 ${
            isPlaying || elapsed > 0 ? 'opacity-100 translate-y-0' : 'opacity-90 translate-y-0'
          }`}
        >
          <p className="font-label text-label-sm text-punchy-mint mb-gutter-xs">
            {activeSlide.kicker}
          </p>
          <p className="font-display text-headline-lg-mobile md:text-display-lg text-white text-balance max-w-2xl">
            {activeSlide.headline}
          </p>
        </div>

        {/* Center Play Trigger when paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Speel video ${video.title} af`}
            className="absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-punchy-mint"
          >
            <span className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-punchy-mint text-on-punchy-mint shadow-lg transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3">
              <span
                className="material-symbols-outlined text-[40px] md:text-[46px] ml-1"
                aria-hidden="true"
              >
                play_arrow
              </span>
            </span>
          </button>
        )}

        {/* Click canvas to pause while playing */}
        {isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Pauzeer video"
            className="absolute inset-0 bottom-16 cursor-pointer focus-visible:outline-none"
          />
        )}

        {/* Bottom control bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-gutter-md md:px-gutter-lg pb-gutter-md pt-gutter-lg bg-gradient-to-t from-on-canvas/90 to-transparent flex flex-col gap-gutter-sm">
          {/* Interactive scrubber bar */}
          <button
            type="button"
            onClick={handleScrub}
            aria-label="Spoel video door"
            className="relative w-full h-3 flex items-center cursor-pointer group/scrub focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-punchy-mint rounded-full"
          >
            <span className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
              <span
                className="block h-full bg-punchy-mint transition-[width] duration-75"
                style={{ width: `${progressPercent}%` }}
              />
            </span>
          </button>

          <div className="flex items-center justify-between gap-gutter-md text-white">
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pauzeer' : 'Afspelen'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-punchy-mint hover:text-on-punchy-mint transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-punchy-mint"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label="Opnieuw afspelen"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-punchy-mint hover:text-on-punchy-mint transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-punchy-mint"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  replay
                </span>
              </button>

              <span className="font-label text-label-sm text-white/90 tabular-nums ml-gutter-xs">
                {formatTime(elapsed)} / {formatTime(totalDuration)}
              </span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <span className="hidden sm:inline font-label text-label-sm text-white/75 truncate max-w-xs">
                {video.title}
              </span>
              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? 'Verlaat volledig scherm' : 'Volledig scherm'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-punchy-mint hover:text-on-punchy-mint transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-punchy-mint"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="font-body text-body-md text-light-on-surface-variant">
        {video.caption}
      </p>
    </div>
  );
}
