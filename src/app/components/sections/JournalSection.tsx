"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

interface JournalItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

const JOURNAL_ITEMS: JournalItem[] = [
  {
    id: "class",
    title: "침향 클래스",
    description:
      "정품 선별과 다도와 훈향을 배우는 기본 과정부터 산지 탐방이 포함된 1년 전문 과정까지 운영합니다.",
    image: "/images/journal-01.jpg",
    href: "#journal-class",
  },
  {
    id: "certification",
    title: "전문가 자격 제도",
    description:
      "침향감정사·침향상담사부터 침향생활문화지도사(IAMA) 등 과정을 통해 양성합니다.",
    image: "/images/journal-02.jpg",
    href: "#journal-certification",
  },
  {
    id: "history",
    title: "1300년 침향 역사",
    description:
      "석가탑 사리함 침향편부터 쇼소인 '란자타이'까지 이어진 동아시아 침향사를 기록합니다.",
    image: "/images/journal-03.jpg",
    href: "#journal-history",
  },
  {
    id: "meditation",
    title: "천향 명상",
    description:
      "100% 자연산 베트남 침향으로 일상 속 호흡과 마음을 가다듬는 명상법을 안내합니다.",
    image: "/images/journal-04.jpg",
    href: "#journal-meditation",
  },
];

export default function JournalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [enterDistance, setEnterDistance] = useState(560);

  const measureDistance = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    // 4개 카드가 중앙 정렬된 상태에서 오른쪽 화면 밖에서 진입해 오는 거리 계산
    const width = viewport.clientWidth;
    const trackWidth = track.scrollWidth;
    const distance = Math.max(
      360,
      Math.round(width * 0.65 + trackWidth * 0.18),
    );
    setEnterDistance(distance);
  }, []);

  useEffect(() => {
    measureDistance();
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measureDistance);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [measureDistance]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 72px", "end end"],
  });

  // 오른쪽 -> 왼쪽으로 미끄러져 들어와 4개가 한 화면에 가운데 정렬
  const trackX = useTransform(
    scrollYProgress,
    [0.05, 0.72],
    [enterDistance, 0],
  );

  // 정렬 완료 후 hover 유도 뱃지 & 진행 바
  const hintOpacity = useTransform(
    scrollYProgress,
    [0.58, 0.76, 0.96, 1],
    [0.25, 1, 1, 0.6],
  );
  const progressScaleX = useTransform(scrollYProgress, [0.05, 0.72], [0, 1]);

  return (
    <section
      id="journal"
      ref={sectionRef}
      aria-label="JOURNAL 섹션"
      className="relative w-full lg:h-[210vh] bg-[var(--brand-primary)] text-[color:var(--brand-bg)]"
    >
      <div className="relative flex w-full flex-col justify-center py-10 md:py-14 lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:overflow-hidden">
        {/* 가독성용 어두운 오버레이 */}
        <div className="absolute inset-0 bg-[color:var(--brand-dark)]/70 pointer-events-none" />

        {/* 콘텐츠 영역 */}
        <div className="relative z-10 w-full max-w-[1650px] mx-auto px-6 md:px-14">
          {/* 상단 헤더 + Hover 유도 힌트 */}
          <div className="max-w-[1450px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 mb-8 lg:mb-11">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-20">
              <h2 className="section-heading-size font-medium tracking-wide shrink-0">
                JOURNAL
              </h2>
              <p className="max-w-[500px] text-[16px] md:text-[17.5px] leading-relaxed text-[color:var(--brand-bg)]/90 break-keep">
                역사와 전통 속에서 이어온 침향의 가치를 다도와 명상,
                <br className="hidden lg:block" />
                교육 프로그램으로 풀어낸 국제침향협회의 문화 기록입니다.
              </p>
            </div>

            {/* 스크롤 정렬 후 Hover 유도 장치 */}
            <motion.div
              style={{ opacity: hintOpacity }}
              className="hidden shrink-0 flex-col items-end gap-2 lg:flex"
            >
              <div className="w-32 h-[1px] bg-[color:var(--brand-bg)]/20 overflow-hidden">
                <motion.div
                  style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
                  className="w-full h-full bg-[#F6F4EF]"
                />
              </div>
            </motion.div>
          </div>

          {/* 4개 카드 트랙: 스크롤에 따라 우 -> 좌로 진입해 중앙 4열 정렬 */}
          <div ref={viewportRef} className="w-full overflow-visible">
            <motion.div
              ref={trackRef}
              style={{ x: trackX }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-4 lg:will-change-transform max-lg:transform-none!"
            >
              {JOURNAL_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group relative block min-w-0 w-full bg-[color:var(--brand-dark)] lg:h-[420px] lg:overflow-hidden"
                >
                  {/* 카드 이미지 */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="block aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full lg:transition-transform lg:duration-700 lg:group-hover:scale-105"
                  />
                  {/* Hover 시 나타나는 오버레이 */}
                  <div className="flex flex-col gap-3 bg-[color:var(--brand-dark)] p-4 sm:p-5 lg:absolute lg:inset-0 lg:justify-between lg:bg-[color:var(--brand-dark)]/72 lg:p-7 lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 [@media(hover:none)]:lg:opacity-100">
                    <h3 className="text-xl md:text-[23px] font-medium tracking-tight text-[color:var(--brand-bg)]">
                      {item.title}
                    </h3>

                    <div className="order-3 flex items-center gap-2 text-[color:var(--brand-bg)] lg:order-none lg:flex-col lg:justify-center">
                      <span className="text-base lg:text-[13px] font-medium tracking-[0.2em]">
                        MORE
                      </span>
                      <svg
                        width="20"
                        height="20"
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
                    </div>

                    <p className="text-[16px] md:text-[17px] leading-relaxed text-[color:var(--brand-bg)]/95 break-keep">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}