"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

interface HistoryItem {
  month: string;
  title: string;
  description: string;
}

interface HistoryYearBlock {
  year: string;
  progressThreshold: number;
  items: HistoryItem[];
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const INTRO_VIDEO = {
  src: "/videos/history/intro-agarwood.mp4",
  poster: "/images/history-intro-poster.jpg",
  alt: "침향 연구와 산지의 기록 영상",
};

const INTRO_TITLE = "Shared Standard";
const INTRO_SUBTITLE = "침향을 다루는 기준을 함께 세우는 일";

const JOURNEY_BANNER = {
  image: "/images/history-hands.jpg",
  imageAlt: "수지와 치유의 손길",
  title: "IAA & IAMA가 걸어온 길",
  body: "IAA & IAMA는 침향과 함께 살아가는 모든 ‘현장’을 위해 존재합니다. 가장 깊은 산지와 연구실의 경계에서, 흔들리지 않는 기준이 되기 위해 걸어왔습니다. 시간이 쌓아 올린 발자취를 만나보세요.",
};

const HISTORY_TIMELINE: HistoryYearBlock[] = [
  {
    year: "2024년",
    progressThreshold: 0.04,
    items: [
      {
        month: "10월",
        title: "IAA & IAMA 국제침향문화축제 개최",
        description:
          "10월 20일 축제를 열고 침향 연구부터 전통 문화와 체험 프로그램을 공유했습니다.",
      },
      {
        month: "06월",
        title: "공동 대표 선언 및 중장기 비전 발표",
        description: "친환경 침향 농장 연계와 상생 협력 방향을 정리했습니다.",
      },
    ],
  },
  {
    year: "2023년",
    progressThreshold: 0.22,
    items: [
      {
        month: "11월",
        title: "베트남 인민위원회 IAMA 추가 승인",
        description:
          "현지 행정 승인 기반을 넓히며 국제 협력 체계를 공고히 했습니다.",
      },
      {
        month: "08월",
        title: "침향상담사 45명 배출",
        description: "체계적인 교육 과정을 거쳐 전문 상담 인력을 양성했습니다.",
      },
      {
        month: "03월",
        title: "활성 성분 36종 연구 DB 고도화",
        description: "침향 내 주요 성분 분석과 활용 기준을 정리했습니다.",
      },
    ],
  },
  {
    year: "2022년",
    progressThreshold: 0.44,
    items: [
      {
        month: "09월",
        title: "침향 전문 서적 발간",
        description:
          "「천상의 보물, 침향 아퀼라리아 크라스나」를 출간했습니다.",
      },
      {
        month: "05월",
        title: "사단법인 IAMA 허가",
        description:
          "침향 생활문화 및 명상 보급을 위한 법인 허가를 받았습니다.",
      },
    ],
  },
  {
    year: "2018년",
    progressThreshold: 0.64,
    items: [
      {
        month: "07월",
        title: "사단법인 IAA 허가 & IAMA 설립",
        description: "사단법인 IAA 허가와 함께 IAMA 설립 기반을 마련했습니다.",
      },
      {
        month: "04월",
        title: "베트남 하띤성 공식 방문",
        description: "당서기 초청 만찬 및 현지 주요 언론 보도로 이어졌습니다.",
      },
    ],
  },
  {
    year: "2017년",
    progressThreshold: 0.8,
    items: [
      {
        month: "11월",
        title: "KAA-VAA-하띤성 인민위원회 MOU 체결",
        description:
          "한국·베트남 협회와 하띤성 인민위원회가 인증·교류 틀을 세웠습니다.",
      },
      {
        month: "06월",
        title: "IAA 설립 선포식",
        description: "국제침향협회(IAA)의 출범과 비전을 공식 선포했습니다.",
      },
    ],
  },
  {
    year: "2015년",
    progressThreshold: 0.94,
    items: [
      {
        month: "10월",
        title: "IAA 국제침향협회 연구소 설립 및 KAA·VAA 협의",
        description:
          "베트남 침향나무 DNA·안전성 연구와 한·베 협회 간 MOU 협의를 시작했습니다.",
      },
    ],
  },
];

const TIMELINE_PASSED_GRAY = "#CCCAC6";

function BurningTimelineTrack({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const trackTop = useMotionValue(0);
  const trackHeight = useMotionValue(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const markers = Array.from(
      container.querySelectorAll<HTMLElement>("[data-history-year-dot]"),
    );
    const first = markers[0];
    const last = markers[markers.length - 1];
    if (!first || !last) return;

    // Layout offsets exclude each year row’s entrance translation.
    const center = (marker: HTMLElement) =>
      (marker.parentElement?.offsetTop ?? 0) + marker.offsetTop + marker.offsetHeight / 2;
    const measure = () => {
      const start = center(first);
      trackTop.set(start);
      trackHeight.set(Math.max(0, center(last) - start));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    for (const marker of markers) {
      if (marker.parentElement) observer.observe(marker.parentElement);
    }
    return () => observer.disconnect();
  }, [containerRef, trackHeight, trackTop]);

  return (
    <motion.div
      aria-hidden="true"
      data-history-track
      style={{ top: trackTop, height: trackHeight }}
      className="pointer-events-none absolute left-[11px] sm:left-[15px] w-[2px]"
    >
      {/* 아직 지나지 않은 흰색 선 */}
      <div className="h-full w-full rounded-full bg-white" />

      {/* 지나간 구간은 점과 같은 회색 */}
      <motion.div
        style={{
          scaleY: smoothProgress,
          transformOrigin: "top center",
          backgroundColor: TIMELINE_PASSED_GRAY,
        }}
        className="absolute inset-0 w-full rounded-full"
      />
    </motion.div>
  );
}

const wordContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.85,
      staggerChildren: 0.06,
    },
  },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

function StaggeredWords({ text }: { text: string }) {
  return (
    <>
      {text.split(/\s+/).map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={wordVariants}
          className="inline-block mr-[0.28em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </>
  );
}

export default function HistorySection() {
  const introRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [introActive, setIntroActive] = useState(false);

  useEffect(() => {
    const el = introRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIntroActive(true);
            const video = videoRef.current;
            if (video) {
              video.currentTime = 0;
              video.play().catch(() => {});
            }
          } else {
            setIntroActive(false);
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const timelineRef = useRef<HTMLDivElement>(null);
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>(
    {},
  );

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 85%"],
  });

  const toggleYear = (year: string) => {
    setExpandedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  return (
    <section
      id="about-history"
      aria-label="IAA & IAMA가 걸어온 길"
      className="w-full overflow-x-clip bg-[color:var(--brand-bg)] text-[var(--brand-dark)]"
    >
      {/* 1. 인트로 영상 -> 가운데 정렬 단어 순차 등장 */}
      <div
        ref={introRef}
        className="relative w-full min-h-[72vh] md:min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#1D241E]"
      >
        <video
          ref={videoRef}
          src={INTRO_VIDEO.src}
          poster={INTRO_VIDEO.poster}
          aria-label={INTRO_VIDEO.alt}
          muted
          playsInline
          loop
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[color:var(--brand-dark)]/45" />

        <div className="relative z-10 max-w-[900px] mx-auto px-6 md:px-14 py-16 text-center text-[color:var(--brand-bg)] font-asta-stat">
          <motion.div
            key={introActive ? "intro-play" : "intro-idle"}
            variants={wordContainerVariants}
            initial="hidden"
            animate={introActive ? "visible" : "hidden"}
            className="space-y-4"
          >
            <h2 className="text-4xl sm:text-5xl md:text-[58px] font-semibold tracking-tight leading-tight">
              <StaggeredWords text={INTRO_TITLE} />
            </h2>
            <p className="text-lg sm:text-xl md:text-[22px] font-medium text-[color:var(--brand-bg)]/90">
              <StaggeredWords text={INTRO_SUBTITLE} />
            </p>
          </motion.div>
        </div>
      </div>

      {/* 2. 타이틀 아래 설명 배치 + 3. 세로 타임라인 본체 동일 컨테이너 정렬 */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-14 pt-16 md:pt-24 pb-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="mb-16 md:mb-24 space-y-8 font-asta-stat"
        >
          <h3 className="section-heading-size font-semibold tracking-tight leading-[1.15] text-[var(--brand-dark)] whitespace-pre-line break-keep">
            {JOURNEY_BANNER.title}
          </h3>
          <p className="max-w-[665px] text-base sm:text-lg md:text-[19px] leading-relaxed text-[var(--brand-dark)]/85 break-keep">
            {JOURNEY_BANNER.body}
          </p>
        </motion.div>

        {/* 세로 타임라인 본체 */}
        <div
          ref={timelineRef}
          className="relative pl-11 sm:pl-14 space-y-14 md:space-y-16"
        >
          <BurningTimelineTrack containerRef={timelineRef} />

          {HISTORY_TIMELINE.map((block) => {
            const isExpanded = Boolean(expandedYears[block.year]);
            const visibleItems = isExpanded
              ? block.items
              : block.items.slice(0, 2);
            const hasMore = block.items.length > 2;

            return (
              <YearRow
                key={block.year}
                block={block}
                scrollYProgress={scrollYProgress}
                visibleItems={visibleItems}
                hasMore={hasMore}
                isExpanded={isExpanded}
                onToggle={() => toggleYear(block.year)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function YearRow({
  block,
  scrollYProgress,
  visibleItems,
}: {
  block: HistoryYearBlock;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  visibleItems: HistoryItem[];
  hasMore: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const isLit = useTransform(
    scrollYProgress,
    [block.progressThreshold - 0.04, block.progressThreshold],
    [0, 1],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
    >
      {/* 미도달: 흰색 / 지나간 점: 회색 */}
      <motion.span
        aria-hidden="true"
        data-history-year-dot
        style={{
          backgroundColor: useTransform(
            isLit,
            [0, 1],
            ["#FFFFFF", TIMELINE_PASSED_GRAY],
          ),
        }}
        className="absolute z-10 -left-11 sm:-left-14 top-2.5 h-3.5 w-3.5 rounded-full translate-x-[5px] sm:translate-x-[9px]"
      />

      {/* 연도 */}
      <div className="md:col-span-3">
        <span className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[var(--brand-dark)] tabular-nums">
          {block.year}
        </span>
      </div>

      {/* 월별 항목 리스트 + 더보기 */}
      <div className="md:col-span-9 space-y-5">
        <ul className="space-y-4">
          {visibleItems.map((item) => (
            <li
              key={`${block.year}-${item.month}-${item.title}`}
              className="group flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6"
            >
              <span className="shrink-0 text-[15.5px] font-semibold text-[var(--brand-dark)]/65 tabular-nums w-12">
                {item.month}
              </span>
              <div className="space-y-1">
                <p className="text-base sm:text-[19px] font-medium text-[var(--brand-dark)] group-hover:text-[#4E6151] transition-colors break-keep">
                  {item.title}{" "}
                  <span
                    aria-hidden="true"
                    className="text-[var(--brand-dark)]/45"
                  >
                    ›
                  </span>
                </p>
                <p className="text-[16px] leading-relaxed text-[var(--brand-dark)]/75 break-keep">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
