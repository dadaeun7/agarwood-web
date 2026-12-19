"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface HeroSlide {
  id: number;
  video: string;
  poster?: string;
  title: string;
  alt: string;
  hasFormula?: boolean;
  overlayClassName?: string;
  objectPosition?: string;
  mobileObjectPosition?: string;
  scale?: number;
  mobileScale?: number;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: "산지와 연구가 함께 세운 침향의 기준",
    video: "/videos/hero/hero-1.mp4",
    poster: "/images/hero/hero-1.png",
    alt: "최상급 침향 원목 팔찌와 열매",
    overlayClassName: "bg-[color:var(--brand-dark)]/25",
    objectPosition: "50% 50%",
    scale: 1,
  },
  {
    id: 2,
    title: "DNA로 검증된 아퀼라리아 크라스나",
    video: "/videos/hero/hero-2.mp4",
    poster: "/images/hero/hero-2.png",
    alt: "Aquilaria crassna 침향 원목",
    overlayClassName: "bg-[color:var(--brand-dark)]/20",
    objectPosition: "0% 5%",
    mobileObjectPosition: "50% 50%",
    scale: 1,
  },
  {
    id: 3,
    title: "성분과 안전성으로 검증한 정품 침향",
    video: "/videos/hero/hero-3.mp4",
    poster: "/images/hero/hero-3.png",
    alt: "성분 분석이 완료된 정품 침향 원목",
    overlayClassName: "bg-[color:var(--brand-dark)]/30",
    objectPosition: "50% 50%",
    scale: 1,
  },
  {
    id: 4,
    title: "상처를 견디며 응축된 천연 침향 수지",
    video: "/videos/hero/hero-4.mp4",
    poster: "/images/hero/hero-4.png",
    alt: "베트남 침향나무 서식지",
    hasFormula: true,
    overlayClassName: "bg-[color:var(--brand-dark)]/30",
    objectPosition: "50% 50%",
    scale: 1,
  },
  {
    id: 5,
    title: "성분과 안전성으로 검증한 정품 침향",
    video: "none",
    poster: "/images/hero/hero-5-centered-web.png",
    alt: "천년의 시간이 응축된 침향 원목",
    overlayClassName: "bg-[color:var(--brand-dark)]/30",
    objectPosition: "20% 80%",
    mobileObjectPosition: "65% 82%",
    scale: 1.08,
    mobileScale: 1.12,
  },
];

const SLIDE_INTERVAL_MS = 5000;
const TRANSITION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function RunwayLogoTitle({
  title,
  triggerKey,
}: {
  title: string;
  triggerKey: string;
}) {
  const words = title.split(/\s+/);

  return (
    <motion.h1
      key={triggerKey}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.035,
            delayChildren: 0.12,
          },
        },
        exit: {
          opacity: 0,
          transition: {
            duration: 0.45,
            ease: TRANSITION_EASE,
          },
        },
      }}
      aria-label={title}
      className="w-full text-base md:text-lg lg:text-xl font-medium tracking-tight leading-snug text-center text-[color:var(--brand-bg)] drop-shadow-sm break-keep"
    >
      {words.map((word, wordIndex) => (
        <React.Fragment key={`${triggerKey}-word-${wordIndex}`}>
          {wordIndex > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, idx) => (
              <motion.span
                key={`${triggerKey}-${wordIndex}-${idx}`}
                variants={{
                  hidden: {
                    opacity: 0.08,
                    filter: "blur(10px)",
                  },
                  visible: {
                    opacity: 1,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.7,
                      ease: TRANSITION_EASE,
                    },
                  },
                }}
                style={{ willChange: "filter, opacity" }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </React.Fragment>
      ))}
    </motion.h1>
  );
}

function SlideVideoLayer({
  slide,
  isActive,
  isPlaying,
  position,
  scale,
}: {
  slide: HeroSlide;
  isActive: boolean;
  isPlaying: boolean;
  position: string;
  scale: number;
}) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const hasVideo = Boolean(slide.video && slide.video !== "none");

  useEffect(() => {
    if (!hasVideo) return;
    const video = videoRef.current;
    if (!video) return;

    if (isActive && isPlaying) {
      video.play().catch(() => {});
    } else if (!isPlaying) {
      video.pause();
    }
  }, [hasVideo, isActive, isPlaying]);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: isActive ? 1 : 0 }}
      transition={{ duration: 1.15, ease: TRANSITION_EASE }}
      style={{ zIndex: isActive ? 2 : 1, pointerEvents: "none" }}
      className="absolute inset-0 w-full h-full overflow-hidden bg-[var(--brand-bg,#F6F4EF)]"
    >
      {hasVideo ? (
        <video
          ref={videoRef}
          src={slide.video}
          poster={slide.poster}
          aria-label={slide.alt}
          autoPlay
          loop
          muted
          playsInline
          preload={isActive ? "auto" : "metadata"}
          style={{
            objectPosition: position,
            transform: `scale(${scale})`,
            transformOrigin: "center center",
            willChange: "transform",
          }}
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          src={slide.poster}
          alt={slide.alt}
          style={{
            objectPosition: position,
            transform: `scale(${scale})`,
            transformOrigin: "center center",
            willChange: "transform",
          }}
          className="w-full h-full object-cover"
        />
      )}
      <div
        className={`absolute inset-0 ${
          slide.overlayClassName ?? "bg-[color:var(--brand-dark)]/25"
        } pointer-events-none`}
      />
    </motion.div>
  );
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(max-width: 1024px), (max-aspect-ratio: 4/3)",
    );
    const update = () => setIsCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // activeIndex가 바뀔 때마다 타이머를 새로 잡아, 클릭 직후 바로 다음 슬라이드로 넘어가는 현상을 방지
  useEffect(() => {
    if (!isPlaying || HERO_SLIDES.length <= 1) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPlaying]);

  const activeSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero"
      aria-label="메인 비주얼"
      className="w-full bg-[var(--brand-bg,#F6F4EF)] pt-[76px] pb-8 md:pb-12"
    >
      {/* 헤더 아래 단정한 여백 + 가운데 정렬된 프레임 */}
      <div className="w-full max-w-[1650px] mx-auto px-6 md:px-14">
        <div className="relative w-full h-[calc(100vh-124px)] min-h-[520px] max-h-[820px] overflow-hidden bg-[var(--brand-bg,#F6F4EF)]">
          {HERO_SLIDES.map((slide, idx) => {
            const position =
              (isCompact ? slide.mobileObjectPosition : slide.objectPosition) ??
              slide.objectPosition ??
              "50% 50%";
            const scale =
              (isCompact ? slide.mobileScale : slide.scale) ?? slide.scale ?? 1;

            return (
              <SlideVideoLayer
                key={slide.id}
                slide={slide}
                isActive={idx === activeIndex}
                isPlaying={isPlaying}
                position={position}
                scale={scale}
              />
            );
          })}

          {/* 하단 컨트롤 바 */}
          <div className="relative z-10 w-full h-full flex flex-col justify-end">
            <div className="hero-controls-scrim px-2 sm:px-5 md:px-8 py-4 md:py-5 text-[color:var(--brand-bg)]">
              <div className="grid grid-cols-[auto_auto] items-center justify-between gap-x-2 gap-y-3 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-4">
                <div className="col-span-2 row-start-1 min-w-0 px-1 lg:col-span-1 lg:col-start-2 lg:px-2">
                  <AnimatePresence mode="wait" initial={false}>
                    <RunwayLogoTitle
                      key={activeSlide.id}
                      title={activeSlide.title}
                      triggerKey={String(activeSlide.id)}
                    />
                  </AnimatePresence>
                </div>
                {/* Scroll 대신 좌/우 수동 넘김 화살표 */}
                <div className="col-start-1 row-start-2 flex shrink-0 items-center gap-1.5 sm:gap-2 lg:row-start-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="이전 슬라이드"
                    className="hero-arrow-hit w-10 h-10 rounded-full border border-[color:var(--brand-bg)]/50 flex items-center justify-center text-[color:var(--brand-bg)]/90 hover:text-[color:var(--brand-bg)] hover:bg-[color:var(--brand-bg)]/15 transition-colors cursor-pointer"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        d="M15 18l-6-6 6-6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="다음 슬라이드"
                    className="hero-arrow-hit w-10 h-10 rounded-full border border-[color:var(--brand-bg)]/50 flex items-center justify-center text-[color:var(--brand-bg)]/90 hover:text-[color:var(--brand-bg)] hover:bg-[color:var(--brand-bg)]/15 transition-colors cursor-pointer"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                <div className="col-start-2 row-start-2 flex shrink-0 items-center gap-2 sm:gap-4 lg:col-start-3 lg:row-start-1">
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`${idx + 1}번 슬라이드 보기`}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            isActive
                              ? "w-8 bg-[color:var(--brand-bg)]"
                              : "w-2 bg-[color:var(--brand-bg)]/50 hover:bg-[color:var(--brand-bg)]/85"
                          }`}
                        />
                      );
                    })}
                  </div>

                  {HERO_SLIDES.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={
                        isPlaying ? "슬라이드 일시정지" : "슬라이드 재생"
                      }
                      className="w-10 h-10 rounded-full border border-[color:var(--brand-bg)]/50 flex items-center justify-center text-[color:var(--brand-bg)] hover:bg-[color:var(--brand-bg)]/15 transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <rect x="6" y="4" width="4" height="16" rx="1" />
                          <rect x="14" y="4" width="4" height="16" rx="1" />
                        </svg>
                      ) : (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
