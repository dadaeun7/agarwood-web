"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

interface AgarwoodItem {
  id: string;
  keyword: string;
  title: string;
  description: string;
  image: string;
  href: string;
  align: "right" | "left";
}

const AGARWOOD_ITEMS: AgarwoodItem[] = [
  {
    id: "birth",
    keyword: "Origin",
    title: "침향의 탄생",
    description: "나무가 스스로를 지켜내며 수십~수백 년간 응축한 수지의 기록",
    image: "/images/agarwood-birth.jpg",
    href: "#agarwood-birth",
    align: "right",
  },
  {
    id: "efficacy",
    keyword: "Efficacy",
    title: "침향의 효능",
    description: "고대 문헌의 지혜와 현대 과학 연구로 입증된 활성 성분의 가치",
    image: "/images/agarwood-efficacy-hd.jpg",
    href: "#agarwood-efficacy",
    align: "left",
  },
  {
    id: "difference",
    keyword: "Difference",
    title: "자연산과 재배산",
    description: "수지 형성 과정과 성분 밀도로 구분하는 명확한 품질 기준",
    image: "/images/agarwood-appreciation.jpg",
    href: "#agarwood-appreciation",
    align: "right",
  },
  {
    id: "gallery",
    keyword: "Gallery",
    title: "침향 갤러리",
    description: "IAA가 직접 수집하고 감정한 주요 산지별 침향 원목 컬렉션",
    image: "/images/agarwood-grade.jpg",
    href: "#agarwood-grade",
    align: "left",
  },
];

export default function AgarwoodSection() {
  const videoSectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const isVideoInView = useInView(videoSectionRef, { amount: 0.1 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVideoInView) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [isVideoInView]);

  const { scrollYProgress: videoProgress } = useScroll({
    target: videoSectionRef,
    offset: ["start 72px", "end end"],
  });

  const textOpacity = useTransform(videoProgress, [0.25, 0.5], [0, 1]);
  const textY = useTransform(videoProgress, [0.25, 0.5], [24, 0]);

  const { scrollYProgress: showcaseProgress } = useScroll({
    target: showcaseRef,
    offset: ["start 72px", "end end"],
  });

  useMotionValueEvent(showcaseProgress, "change", (latest) => {
    if (latest < 0.25) {
      if (activeIndex !== 0) setActiveIndex(0);
    } else if (latest < 0.5) {
      if (activeIndex !== 1) setActiveIndex(1);
    } else if (latest < 0.75) {
      if (activeIndex !== 2) setActiveIndex(2);
    } else {
      if (activeIndex !== 3) setActiveIndex(3);
    }
  });

  const activeItem = AGARWOOD_ITEMS[activeIndex];
  const isImageRight = activeItem.align === "right";

  return (
    <section
      id="agarwood"
      aria-label="AGARWOOD 섹션"
      className="relative w-full bg-[var(--brand-bg)] mb-12 lg:mb-20"
    >
      {/* 1. 상단 깎는 동영상 영역 (h-[140vh]로 여백 축소) */}
      <div
        ref={videoSectionRef}
        className="relative w-full bg-[var(--brand-bg)] py-7 sm:py-9 lg:h-[140vh] lg:py-0"
      >
        <div className="w-full flex items-center justify-center lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:overflow-hidden">
          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-14">
            <div className="relative w-full min-h-52 sm:min-h-56 lg:min-h-0 h-[24vh] sm:h-[26vh] md:h-[28vh] rounded-[4px] overflow-hidden bg-[color:var(--brand-dark)]">
              <video
                ref={videoRef}
                src="/videos/agarwood-carving.mp4"
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[color:var(--brand-dark)]/[0.58] pointer-events-none" />
              <motion.div
                style={{ opacity: textOpacity, y: textY }}
                className="absolute inset-0 z-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 px-6 pointer-events-none text-center sm:text-left max-lg:opacity-100! max-lg:transform-none!"
              >
                <h2 className="section-heading-size text-[color:var(--brand-bg)]/95 font-medium tracking-wide shrink-0">
                  AGARWOOD
                </h2>
                <p className="max-w-[460px] text-base md:text-[17px] leading-relaxed text-[color:var(--brand-bg)]/90 break-keep">
                  탄생 과정부터 효능, 감상법까지. 국제침향협회가 직접 검증하고
                  기록한 진짜 침향의 이야기입니다.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-6 gap-y-8 px-6 sm:grid-cols-2 md:px-10 lg:hidden">
        {AGARWOOD_ITEMS.map((item) => (
          <article key={item.id} className="min-w-0">
            <h3 className="text-lg font-semibold text-[var(--brand-primary)]">
              {item.title}
            </h3>
            <p className="mt-1 break-keep text-base leading-relaxed text-[var(--brand-primary)]">
              {item.description}
            </p>
            <Link
              href={item.href}
              aria-label={`${item.title} 더 보기`}
              className="mt-3 block overflow-hidden bg-[color:var(--brand-dark)]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </Link>
            <Link
              href={item.href}
              className="mt-2 inline-flex min-h-11 items-center text-base tracking-wide text-[var(--brand-primary)]"
            >
              MORE{" "}
              <span aria-hidden="true" className="ml-1">
                ↗
              </span>
            </Link>
          </article>
        ))}
      </div>

      {/* 2. 스크롤 전환 4개 섹션 (top-[72px] 복구 + -mt-[24vh]로 간격 당김) */}
      <div
        ref={showcaseRef}
        className="relative z-10 hidden -mt-[24vh] w-full h-[440vh] bg-[var(--brand-bg)] lg:block"
      >
        <div className="sticky top-[72px] h-[calc(100vh-72px)] w-full overflow-hidden flex items-center">
          <div className="relative w-full max-w-[1440px] h-full mx-auto px-6 md:px-14 py-8 md:py-12 flex flex-col justify-center gap-8 md:gap-4">
            {/* 상단 설명 블록: 이미지와 바로 붙도록 여백 최소화 */}
            <div
              className={`mb-2 w-full md:w-[50%] lg:w-[46%] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isImageRight ? "md:ml-auto text-right" : "md:mr-auto text-left"
              }`}
            >
              <h2 className="text-[16px] xl:text-[24px] font-semibold text-[var(--brand-primary)]">
                {activeItem.title}
              </h2>
              <p className="mt-0.5 text-[16px] md:text-[16.5px] text-[var(--brand-primary)]/70">
                {activeItem.description}
              </p>
            </div>

            {/* 중앙 메인 영역: flex-1 제거해서 남는 세로 여백으로 안 늘어나게 고정 */}
            <div className="relative flex-initial flex items-center justify-center">
              {/* 배경 이미지 박스 (우측/좌측 교차) */}
              <div
                className={`relative w-full sm:w-[78%] md:w-[52%] lg:w-[46%] aspect-[4/3] max-h-[520px] overflow-hidden bg-[color:var(--brand-dark)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isImageRight ? "md:ml-auto" : "md:mr-auto"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Link
                      href={activeItem.href}
                      className="block w-full h-full group"
                    >
                      <img
                        src={activeItem.image}
                        alt={activeItem.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 이미지 위를 가로지르는 초대형 영문: 기존 크기감 유지 + 가로/세로 동시 축소 */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={activeItem.keyword}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      fontSize: "clamp(3.25rem, min(14vw, 18vh), 10.5rem)",
                    }}
                    className="font-semibold tracking-tight leading-none text-[var(--brand-primary)] mix-blend-difference select-none text-center whitespace-nowrap"
                  >
                    {activeItem.keyword}
                  </motion.h3>
                </AnimatePresence>
              </div>
            </div>
            {/* 하단 MORE 링크 */}
            <div className="flex items-center justify-center pt-16">
              <Link
                href={activeItem.href}
                className="group inline-flex items-center gap-1.5 text-[15px] md:text-[15px] font-medium tracking-wider text-[var(--brand-primary)]/65 hover:opacity-70 transition-opacity"
              >
                <span>MORE</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path
                    d="M7 17L17 7M17 7H8M17 7V16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
