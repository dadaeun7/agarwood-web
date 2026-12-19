"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

interface AboutColumn {
  id: string;
  title: string;
  items: string[];
  roleLabel: string;
}

const ABOUT_COLUMNS: AboutColumn[] = [
  {
    id: "iaa",
    title: "IAA",
    items: [
      "한국침향협회(KAA)",
      "베트남 침향협회(VAA)",
      "베트남 하띤성 정부(A.C)",
    ],
    roleLabel: "설립 · 연구",
  },
  {
    id: "acrassna",
    title: "A.crassna",
    items: ["Agarwood", "Agallocha", "Aquilaria", "Aloeswood"],
    roleLabel: "인증 · 기준",
  },
  {
    id: "iama",
    title: "IAMA",
    items: ["침향생활문화", "침향 관광사업", "향도사 육성"],
    roleLabel: "보급 · 육성",
  },
];

function AboutItemText({ value }: { value: string }) {
  const splitAt = value.indexOf("(");
  if (splitAt < 0) return value;
  return <>{value.slice(0, splitAt)}<wbr /><span className="whitespace-nowrap">{value.slice(splitAt)}</span></>;
}

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMoreVisible, setIsMoreVisible] = useState(false);

  const isInView = useInView(containerRef, { amount: 0.05 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72px", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest >= 0.78 && !isMoreVisible) {
      setIsMoreVisible(true);
    } else if (latest < 0.78 && isMoreVisible) {
      setIsMoreVisible(false);
    }
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && !isMoreVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView, isMoreVisible]);

  // 도입부 24vh -> 전체 확장
  const mediaHeight = useTransform(
    scrollYProgress,
    [0.12, 0.42],
    ["24vh", "100%"],
  );
  const mediaMarginTop = useTransform(
    scrollYProgress,
    [0.12, 0.42],
    ["24vh", "0px"],
  );
  const overlayOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.42],
    [0.45, 0.65],
  );
  const videoObjectPosition = useTransform(
    scrollYProgress,
    [0.0, 0.12, 0.42],
    ["50% 18%", "50% 18%", "50% 0%"],
  );

  // [1단계] 도입 띠 문구
  const introTextOpacity = useTransform(
    scrollYProgress,
    [0.0, 0.12, 0.22],
    [1, 1, 0],
  );
  const introTextY = useTransform(
    scrollYProgress,
    [0.0, 0.05, 0.12, 0.22],
    [12, 0, 0, -20],
  );

  // [2단계] 상단 ABOUT + 우측 설명
  const headerOpacity = useTransform(scrollYProgress, [0.3, 0.44], [0, 1]);
  const headerY = useTransform(scrollYProgress, [0.3, 0.44], [24, 0]);

  // [3단계] 3열 제목·리스트 상승
  const columnsOpacity = useTransform(scrollYProgress, [0.4, 0.56], [0, 1]);
  const columnsY = useTransform(scrollYProgress, [0.4, 0.56], [32, 0]);

  // [4단계] 세로선 옆에서 펼쳐지는 라벨
  const roleX = useTransform(scrollYProgress, [0.54, 0.7], ["-105%", "0%"]);
  const roleOpacity = useTransform(scrollYProgress, [0.54, 0.62], [0, 1]);

  // [5단계] 하단 중앙 MORE
  const moreOpacity = useTransform(scrollYProgress, [0.66, 0.78], [0, 1]);
  const moreY = useTransform(scrollYProgress, [0.66, 0.78], [16, 0]);

  return (
    <section
      id="about"
      ref={containerRef}
      aria-label="ABOUT 섹션"
      className="relative w-full h-[320vh] sm:h-[300vh] bg-[var(--brand-bg)]"
    >
      <div className="sticky top-[72px] h-[calc(100vh-72px)] w-full overflow-hidden flex items-start justify-center">
        <div className="w-full max-w-[1550px] h-full mx-auto px-4 sm:px-6 md:px-14 flex items-start justify-center">
          <motion.div
            style={{ height: mediaHeight, marginTop: mediaMarginTop }}
            className="relative w-full overflow-hidden bg-[color:var(--brand-dark)]"
          >
            <motion.video
              ref={videoRef}
              src="/videos/about-incense.mp4"
              loop
              muted
              playsInline
              preload="metadata"
              style={{ objectPosition: videoObjectPosition }}
              className="absolute inset-0 w-full h-full object-cover"
            />

            <motion.div
              style={{ opacity: overlayOpacity }}
              className="absolute inset-0 z-10 bg-[color:var(--brand-dark)] pointer-events-none"
            />

            {/* [1단계] 작은 띠일 때 문구 */}
            <motion.div
              style={{ opacity: introTextOpacity, y: introTextY }}
              className="about-intro-scrim absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-6 pointer-events-none"
            >
              <p className="text-[color:var(--brand-bg)] text-base sm:text-xl md:text-[18px] font-medium tracking-tight text-center drop-shadow-sm break-keep">
                침향의 본질을 지키고, 신뢰의 기준을 세웁니다.
              </p>
            </motion.div>

            {/* [2~5단계] 확장 후 콘텐츠 */}
            <div className="relative z-30 w-full h-full overflow-y-auto lg:overflow-hidden px-6 sm:px-8 md:px-9 lg:px-20 py-9 sm:py-12 lg:py-16 flex flex-col justify-between gap-7 lg:gap-10">
              {/* 상단: 좌측 ABOUT + 우측 2줄 설명 */}
              <motion.div
                style={{ opacity: headerOpacity, y: headerY }}
                className="flex shrink-0 flex-col items-start justify-between gap-5 lg:flex-row lg:gap-10"
              >
                <h2 className="text-[color:var(--brand-bg)] section-heading-size font-medium tracking-wide shrink-0">
                  ABOUT
                </h2>
                <p className="max-w-[520px] text-[color:var(--brand-bg)]/90 text-base md:text-[17px] leading-[1.7] lg:text-right break-keep">
                  국제침향협회(IAA)는 원산지 자생림 보존부터 분자 수준의 성분
                  검증,
                  <br className="hidden lg:inline" /> 전통 향 문화 계승까지
                  투명한 침향 생태계를 구축하기 위해 설립되었습니다.
                </p>
              </motion.div>

              {/* 중앙: 3열 구조 (시안 기준 좌·중·우 세로선 + 우측 마감선) */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-3 my-auto py-2 shrink-0">
                {ABOUT_COLUMNS.map((col, idx) => {
                  const isLast = idx === ABOUT_COLUMNS.length - 1;
                  return (
                    <motion.div
                      key={col.id}
                      style={{ opacity: columnsOpacity }}
                      className={`relative flex flex-col justify-between border-l border-[color:var(--brand-bg)]/40 ${
                        isLast ? "sm:border-r border-[color:var(--brand-bg)]/40" : ""
                      } min-w-0 pl-6 sm:pl-4 lg:pl-10 pr-5 sm:pr-3 lg:pr-8 py-4 sm:py-2 min-h-0 sm:min-h-[245px] lg:min-h-[320px]`}
                    >
                      <motion.div style={{ y: columnsY }}>
                        <h3 className="font-asta-stat text-[color:var(--brand-bg)] text-xl sm:text-2xl md:text-[30px] font-medium tracking-tight mb-4 sm:mb-6">
                          {col.title}
                        </h3>
                        <ul className="flex flex-col gap-1.5 sm:gap-2 text-[color:var(--brand-bg)]/85 text-base lg:text-[18px] leading-[1.7] break-keep">
                          {col.items.map((item) => (
                            <li key={item}><AboutItemText value={item} /></li>
                          ))}
                        </ul>
                      </motion.div>

                      <div className="overflow-hidden mt-6 lg:mt-14">
                        <motion.p
                          style={{ x: roleX, opacity: roleOpacity }}
                          className="text-[color:var(--brand-bg)] text-base lg:text-[20px] font-medium tracking-wide"
                        >
                          {col.roleLabel}
                        </motion.p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* 하단 중앙 MORE ↗ */}
              <motion.div
                style={{ opacity: moreOpacity, y: moreY }}
                className="flex justify-center pt-1 shrink-0"
              >
                <Link
                  href="#about-detail"
                  className="group inline-flex items-center gap-2 text-[color:var(--brand-bg)] text-base font-medium tracking-wider hover:opacity-80 transition-opacity"
                >
                  <span>MORE</span>
                  <svg
                    width="18"
                    height="18"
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
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}