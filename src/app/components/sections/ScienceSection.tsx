"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

interface ScienceMetric {
  label: string;
  value: string;
}

interface ScienceSlide {
  id: "origin" | "analysis" | "verification";
  category: string;
  subTitle: string[];
  description: string;
  video: string;
  metrics: ScienceMetric[];
}

const SCIENCE_SLIDES: ScienceSlide[] = [
  {
    id: "origin", // 0번 (첫 시작, 가운데 메인)
    category: "Origin",
    subTitle: ["Aquilaria", "crassna", "Habitat"],
    description:
      "IAA는 다년간의 성분 분석과 연구를 통해 침향의 효능을 과학적으로 입증하고 독자적인 특허와 기준을 구축했습니다.",
    video: "/videos/science-origin-hq.mp4",
    metrics: [
      { label: "확인된 침향 성분", value: "176종" },
      { label: "생리활성 유익 성분", value: "36종" },
      { label: "최종 선정 핵심 성분", value: "14종" },
    ],
  },
  {
    id: "analysis", // 1번 (오른쪽 썸네일)
    category: "Analysis",
    subTitle: ["Scientific Quality", "Report"],
    description:
      "IAA는 다년간의 성분 분석과 연구를 통해 침향의 효능을 과학적으로 입증하고 독자적인 특허와 기준을 구축했습니다.",
    video: "/videos/science-analysis-hq.mp4",
    metrics: [
      { label: "침향 관련 연구 보고서", value: "190+" },
      { label: "비교 분석 침향 산지", value: "7개국" },
      { label: "전문 학술지 게재 논문", value: "3편" },
    ],
  },
  {
    id: "verification", // 2번 (왼쪽 썸네일)
    category: "Verification",
    subTitle: ["Registered Trademark", "& Patent"],
    description:
      "IAA는 다년간의 성분 분석과 연구를 통해 침향의 효능을 과학적으로 입증하고 독자적인 특허와 기준을 구축했습니다.",
    video: "/videos/science-verification-hq.mp4",
    metrics: [
      { label: "침향 국내·미국 특허", value: "8종" },
      { label: "침향 관련 상표 등록", value: "14종" },
      { label: "공식 인증 마크", value: "2종" },
    ],
  },
];

// 도트 클릭 시 이동할 각 슬라이드의 scrollYProgress 기준점
const SLIDE_SCROLL_TARGETS = [0.32, 0.58, 0.84];

export default function ScienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72px", "end end"],
  });

  // 스크롤 위치에 따라 확대 상태 및 슬라이드 인덱스 전환
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest >= 0.25) {
      if (!isExpanded) setIsExpanded(true);

      if (latest < 0.5) {
        if (activeIndex !== 0) setActiveIndex(0);
      } else if (latest < 0.75) {
        if (activeIndex !== 1) setActiveIndex(1);
      } else {
        if (activeIndex !== 2) setActiveIndex(2);
      }
    } else {
      if (isExpanded) setIsExpanded(false);
      if (activeIndex !== 0) setActiveIndex(0);
    }
  });

  // 현재 활성화된 스크롤 구간에서만 해당 영상 재생, 나머지는 일시정지
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;

      if (isExpanded && idx === activeIndex) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // 브라우저 자동재생 정책 등으로 거부될 경우 무시
          });
        }
      } else {
        video.pause();
      }
    });
  }, [isExpanded, activeIndex]);

  // 도트 클릭 시 해당 스크롤 구간으로 부드럽게 이동
  const scrollToSlide = (idx: number) => {
    const container = containerRef.current;
    if (!container) return;

    const headerHeight = 72;
    const containerTop = container.offsetTop - headerHeight;
    const scrollableDistance =
      container.offsetHeight - (window.innerHeight - headerHeight);
    const targetY =
      containerTop + scrollableDistance * SLIDE_SCROLL_TARGETS[idx];

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  // 확대 연출 구간 (0.05 ~ 0.25)
  const sideCardOpacity = useTransform(scrollYProgress, [0.05, 0.2], [1, 0]);
  const sideLeftX = useTransform(scrollYProgress, [0.05, 0.22], ["0%", "-18%"]);
  const sideRightX = useTransform(scrollYProgress, [0.05, 0.22], ["0%", "18%"]);

  const centerWidth = useTransform(
    scrollYProgress,
    [0.05, 0.25],
    ["24vw", "100vw"],
  );
  const centerHeight = useTransform(
    scrollYProgress,
    [0.05, 0.25],
    ["24vh", "92vh"],
  );
  const centerRadius = useTransform(
    scrollYProgress,
    [0.05, 0.25],
    ["4px", "0px"],
  );

  const contentOpacity = useTransform(scrollYProgress, [0.22, 0.3], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.22, 0.3], [24, 0]);

  const activeSlide = SCIENCE_SLIDES[activeIndex];
  const targetVideoIndex = isExpanded ? activeIndex : 0;

  return (
    <section
      id="science"
      ref={containerRef}
      aria-label="SCIENCE 섹션"
      className="relative w-full h-[420vh] bg-[var(--brand-bg)]"
    >
      <div className="sticky top-[72px] h-[calc(100vh-72px)] w-full overflow-hidden flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center gap-4 md:gap-6">
          {/* 왼쪽 썸네일 (Verification: index 2) */}
          <motion.div
            style={{ opacity: sideCardOpacity, x: sideLeftX }}
            onClick={() => scrollToSlide(2)}
            className="hidden sm:block w-[24vw] h-[24vh] rounded-[4px] overflow-hidden bg-[color:var(--brand-dark)] shrink-0 cursor-pointer"
          >
            <video
              src={SCIENCE_SLIDES[2].video}
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover opacity-85"
            />
          </motion.div>

          {/* 가운데 메인 확장 컨테이너 */}
          <motion.div
            style={{
              width: centerWidth,
              height: centerHeight,
              borderRadius: centerRadius,
            }}
            className="relative overflow-hidden bg-[color:var(--brand-dark)] shrink-0"
          >
            {/* 바깥 래퍼에만 opacity 크로스페이드 적용 */}
            {SCIENCE_SLIDES.map((slide, idx) => {
              const isCurrent = idx === targetVideoIndex;
              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={{ opacity: isCurrent ? 1 : 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full pointer-events-none will-change-[opacity]"
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={slide.video}
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </motion.div>
              );
            })}

            {/* 가독성용 어두운 오버레이 */}
            <div className="absolute inset-0 z-10 bg-[color:var(--brand-dark)]/45 pointer-events-none" />

            {/* 확대 완료 후 나타나는 UI 콘텐츠 */}
            <motion.div
              style={{ opacity: contentOpacity, y: contentY }}
              className="absolute inset-0 z-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-14 py-6 md:py-10 lg:py-12 flex flex-col justify-between"
            >
              {/* 상단 바: 좌측 카테고리 / 중앙 MORE(고정) / 우측 영문 서브타이틀 */}
              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)] items-start gap-2 text-[color:var(--brand-bg)] md:grid-cols-3">
                <div className="overflow-hidden min-h-[28px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="font-asta-stat text-base md:text-[18px] font-medium tracking-wide"
                    >
                      {activeSlide.category}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex justify-center">
                  <Link
                    href={`#science-${activeSlide.id}`}
                    className="group inline-flex items-center gap-1.5 text-base lg:text-[14px] font-medium tracking-wider hover:opacity-75 transition-opacity"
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

                <div className="overflow-hidden text-right">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="text-base font-medium tracking-wide text-[color:var(--brand-bg)]/95"
                    >
                      {activeSlide.subTitle.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* 좌측 중앙 세로 도트 인디케이터 */}
              <div className="my-auto flex flex-col gap-3 w-fit">
                {SCIENCE_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`${slide.category} 보기`}
                      className={`transition-all duration-300 ${
                        isActive
                          ? "w-2 h-1 bg-[color:var(--brand-bg)] opacity-100"
                          : "w-2 h-1 bg-[color:var(--brand-bg)]/45 hover:bg-[color:var(--brand-bg)]/80"
                      }`}
                    />
                  );
                })}
              </div>

              {/* 하단 영역: 좌측 SCIENCE + 설명(고정) / 우측 수치 리스트(전환) */}
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-end lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-8">
                <div className="max-w-[460px] text-[color:var(--brand-bg)]">
                  <h2 className="section-heading-size font-medium tracking-wide mb-3 sm:mb-5 lg:mb-8">
                    SCIENCE
                  </h2>
                  <p className="text-[16px] md:text-[17px] leading-[1.8] text-[color:var(--brand-bg)]/90 break-keep">
                    {activeSlide.description}
                  </p>
                </div>

                <div className="w-full min-w-0 bg-[color:var(--brand-dark)]/55 px-3 sm:px-4 lg:bg-transparent lg:px-0">
                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={activeSlide.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col divide-y divide-[color:var(--brand-bg)]/25 border-b border-[color:var(--brand-bg)]/25"
                    >
                      {activeSlide.metrics.map((metric, idx) => (
                        <motion.li
                          key={metric.label}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{
                            duration: 0.38,
                            delay: idx * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="grid grid-cols-[minmax(0,1fr)_max-content] items-baseline gap-x-3 py-2.5 text-[color:var(--brand-bg)] lg:gap-x-4 lg:py-3.5"
                        >
                          <span className="min-w-0 break-keep text-base leading-snug text-[color:var(--brand-bg)]/95 lg:text-[20px]">
                            {metric.label}
                          </span>
                          <span className="whitespace-nowrap text-right text-xl sm:text-2xl lg:text-[30px] font-medium font-asta-stat tabular-nums">
                            {metric.value}
                          </span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* 오른쪽 썸네일 (Analysis: index 1) */}
          <motion.div
            style={{ opacity: sideCardOpacity, x: sideRightX }}
            onClick={() => scrollToSlide(1)}
            className="hidden sm:block w-[24vw] h-[24vh] rounded-[4px] overflow-hidden bg-[color:var(--brand-dark)] shrink-0 cursor-pointer"
          >
            <video
              src={SCIENCE_SLIDES[1].video}
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover opacity-85"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}