"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface PressItem {
  id: string;
  source: string;
  title: string;
  year: string;
  href: string;
}

const PRESS_META = {
  title: "MEDIA",
  moreLabel: "More",
  moreHref: "#press-archive",
};

const PRESS_ITEMS: PressItem[] = [
  {
    id: "hatinh-press-1",
    source: "베트남 현지 언론",
    title: "베트남 하띤성과의 업무협약에 대한 현지 언론 기사",
    year: "2018",
    href: "#press-hatinh-1",
  },
  {
    id: "science-book-2019",
    source: "NHÀ KHOA HỌC",
    title: "베트남 과학분야 전문서적에 수록된 IAA 활동",
    year: "2019",
    href: "#press-science-book",
  },
  {
    id: "maeilsinmun-2018",
    source: "여러 신문매체 기사",
    title: "베트남 하띤성, KAA, VAA의 업무협약 체결에 대한 매일신문 기사",
    year: "2018",
    href: "#press-maeilsinmun",
  },
];

function DiagonalArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="언론보도 섹션"
      className="relative w-full bg-[var(--brand-bg)] text-[var(--brand-primary)] py-24 md:py-32 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-stretch">
          {/* 좌측: 타이틀·설명 & 하단 More ↗ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-12"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-[46px] font-medium tracking-tight break-keep">
                {PRESS_META.title}
              </h2>
            </div>
          </motion.div>

          {/* 우측: 언론보도 4건 리스트 */}
          <div className="lg:col-span-7 flex flex-col">
            {PRESS_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={item.href}
                  className="group block py-6 md:py-7 border-b border-[var(--brand-primary)]/35 transition-opacity duration-300 hover:opacity-65"
                >
                  <div className="flex items-center justify-between gap-4 text-xs md:text-[13px] text-[var(--brand-primary)]/65 mb-2">
                    <span className="break-keep">{item.source}</span>
                    <span className="shrink-0 tabular-nums">{item.year}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl md:text-[18px] font-medium tracking-tight text-[var(--brand-primary)] break-keep">
                      {item.title}
                    </h3>
                    <span className="relative w-5 h-5 shrink-0 overflow-hidden inline-flex items-center justify-center text-[var(--brand-primary)]">
                      <DiagonalArrow className="transition-transform duration-300 ease-out group-hover:translate-x-full group-hover:-translate-y-full" />
                      <DiagonalArrow className="absolute -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
