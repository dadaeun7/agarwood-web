"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { NAV_MENUS } from "@/constants/navigation";

interface FooterProps {
  backgroundVideoSrc?: string;
  backgroundPosterSrc?: string;
  videoOverlayClassName?: string;
  headline?: string;
  watermarkText?: string;
}

export default function Footer({
  backgroundVideoSrc = "/videos/footer-bg.mp4",
  backgroundPosterSrc,
  videoOverlayClassName = "bg-[#2C352E]/65",
  headline = "침향협회",
  watermarkText = "IAA AGARWOOD",
}: FooterProps) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const menuColumns = useMemo(() => {
    return NAV_MENUS.map((group) => ({
      id: group.id,
      label: group.label,
      href: group.href,
      items: group.subMenus,
    }));
  }, []);

  return (
    <footer
      aria-label="푸터"
      className="relative w-full overflow-hidden bg-[#4E6151] text-[color:var(--brand-bg)]"
    >
      {/* 배경 동영상 레이어 */}
      {backgroundVideoSrc && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <video
            src={backgroundVideoSrc}
            poster={backgroundPosterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
          <div className={`absolute inset-0 ${videoOverlayClassName}`} />
          <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--brand-dark)]/25 via-transparent to-[color:var(--brand-dark)]/45" />
        </div>
      )}

      {/* 메인 콘텐츠 */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-14 pt-16 md:pt-24 pb-10 md:pb-14"
      >
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="페이지 최상단으로 이동"
          className="absolute top-[16px] w-11 h-11 border border-[color:var(--brand-bg)]/35 bg-[color:var(--brand-bg)]/10 text-[color:var(--brand-bg)] flex items-center justify-center transition-colors hover:bg-[color:var(--brand-bg)] hover:text-[#4E6151] cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="M12 19V5M5 12l7-7 7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {/* 상단: 좌측 설명/컨트롤과 우측 메뉴를 양 끝으로 분리 */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-14 lg:gap-24 pb-20 md:pb-28">
          <div className="w-full lg:w-[340px] shrink-0 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-2xl sm:text-3xl md:text-[32px] font-normal tracking-tight leading-[1.35] whitespace-pre-line text-[color:var(--brand-bg)]">
                {headline}
              </p>
            </div>
          </div>

          {/* 우측 메뉴: 칼럼 간격을 좁혀 한 덩어리로 밀착 */}
          <nav
            aria-label="푸터 메뉴"
            className="w-full lg:max-w-[660px] lg:ml-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-5 md:gap-x-6 gap-y-9"
          >
            {menuColumns.map((group) => (
              <div key={group.id} className="space-y-3">
                <Link
                  href={group.href}
                  className="block text-[15.5px] md:text-[15.5px] font-normal tracking-[0.06em] text-[color:var(--brand-bg)]/85 hover:text-[color:var(--brand-bg)] transition-colors"
                >
                  {group.label}
                </Link>

                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={`${group.id}-${item.label}`}>
                      <Link
                        href={item.href}
                        className="text-[16px] md:text-[16px] font-normal text-[color:var(--brand-bg)] hover:text-[color:var(--brand-bg)] transition-colors break-keep"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* 메타 정보 및 정책 라인 */}
        <div className="pt-6 border-t border-[color:var(--brand-bg)]/15 flex flex-col gap-3 text-[16.5px] text-[color:var(--brand-bg)]/70">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>
              Copyright © {year ?? ""} International Agarwood Association. All
              Rights Reserved
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="#privacy"
              className="text-[color:var(--brand-bg)]/90 font-normal hover:text-[color:var(--brand-bg)] hover:underline underline-offset-4"
            >
              개인정보 처리방침
            </Link>
            <Link
              href="#policy"
              className="hover:text-[color:var(--brand-bg)] transition-colors"
            >
              운영 정책
            </Link>
            <Link
              href="#contact"
              className="hover:text-[color:var(--brand-bg)] transition-colors"
            >
              문의 안내
            </Link>
          </div>
        </div>
      </motion.div>

      {/* 하단 초대형 워드마크 */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 w-full overflow-hidden select-none px-4 md:px-10 -mb-3 md:-mb-6"
      >
        <p className="text-center font-semibold uppercase tracking-[-0.04em] leading-[0.86] text-[color:var(--brand-bg)]/[0.14] text-[15vw] xl:text-[196px] whitespace-nowrap">
          {watermarkText}
        </p>
      </div>
    </footer>
  );
}
