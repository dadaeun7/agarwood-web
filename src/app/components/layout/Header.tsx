"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { NAV_MENUS } from "@/constants/navigation";

const desktop = "(min-width: 1024px)";
const headerRow = "mx-auto flex max-w-[1650px] flex-nowrap justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-10 xl:gap-8 xl:px-14";

function MobilePanel({ close, hrefFor }: { close: () => void; hrefFor: (href: string) => string }) {
  const present = useIsPresent();
  const reducedMotion = useReducedMotion();
  return (
    <motion.nav
      id="mobile-site-menu"
      aria-label="모바일 주 메뉴"
      inert={!present}
      aria-hidden={!present || undefined}
      initial={{ opacity: 0, y: reducedMotion ? 0 : -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }}
      transition={{ duration: reducedMotion ? 0 : 0.18 }}
      className={`absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-[var(--brand-primary)]/10 bg-[var(--brand-bg)] px-4 py-5 shadow-md sm:px-6 lg:hidden ${present ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
        {NAV_MENUS.map((menu) => (
          <div key={menu.id} className="min-w-0 border-b border-[var(--brand-primary)]/10 pb-3">
            <Link href={hrefFor(menu.href)} onClick={close} className="inline-flex min-h-11 items-center text-base font-semibold tracking-wide">
              {menu.label}
            </Link>
            <ul>
              {menu.subMenus.map((sub) => (
                <li key={sub.label}>
                  <Link href={hrefFor(sub.href)} onClick={close} className="flex min-h-11 items-center py-1 text-base leading-snug text-[var(--brand-primary)]/85">
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.nav>
  );
}

export default function Header() {
  const pathname = usePathname();
  return <HeaderNav key={pathname} pathname={pathname} />;
}

function HeaderNav({ pathname }: { pathname: string }) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const hrefFor = (href: string) => href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  useEffect(() => {
    const query = window.matchMedia(desktop);
    const onBreakpoint = () => {
      if (query.matches) setIsMobileOpen(false);
      else setOpenMenuId(null);
    };
    const onHash = () => {
      setOpenMenuId(null);
      setIsMobileOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) onHash();
    };
    query.addEventListener("change", onBreakpoint);
    window.addEventListener("hashchange", onHash);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      query.removeEventListener("change", onBreakpoint);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setOpenMenuId(null); }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        setOpenMenuId(null);
        if (isMobileOpen) {
          setIsMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
      className="pointer-events-auto fixed inset-x-0 top-0 z-[100] isolate border-b border-[var(--brand-primary)]/10 bg-[var(--brand-bg)] text-[var(--brand-primary)]"
    >
      <div className={`${headerRow} h-[72px] items-center`}>
        <Link href="/" onClick={() => setIsMobileOpen(false)} className="shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight lg:w-[120px] lg:text-[22px]">
          침향협회
        </Link>
        <nav aria-label="주 메뉴" className="hidden h-full min-w-0 max-w-[920px] flex-1 grid-cols-5 items-center gap-3 lg:grid xl:gap-6">
          {NAV_MENUS.map((menu) => (
            <div key={menu.id} className="flex h-full items-center justify-center" onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpenMenuId(menu.id); }}>
              <button type="button" aria-expanded={openMenuId === menu.id} onClick={(event) => setOpenMenuId((prev) => event.detail === 0 && prev === menu.id ? null : menu.id)} className="cursor-pointer whitespace-nowrap text-[15px] font-medium tracking-wide transition-opacity hover:opacity-70 xl:tracking-wider">
                {menu.label}
              </button>
            </div>
          ))}
        </nav>
        <div className="relative z-10 flex shrink-0 items-center justify-end gap-1 lg:w-[120px]">
          <Link href={hrefFor("#store")} onClick={() => setIsMobileOpen(false)} aria-label="스토어" className="grid size-11 place-items-center transition-opacity hover:opacity-70">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M6 7h12l1 12H5L6 7zM9 7a3 3 0 016 0" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isMobileOpen}
            aria-controls={isMobileOpen ? "mobile-site-menu" : undefined}
            className="pointer-events-auto grid size-11 cursor-pointer place-items-center lg:hidden"
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d={isMobileOpen ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {isMobileOpen && <MobilePanel key="mobile" close={() => setIsMobileOpen(false)} hrefFor={hrefFor} />}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {openMenuId && (
          <motion.div
            key="desktop"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, pointerEvents: "none" }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hidden w-full border-t border-[var(--brand-primary)]/10 bg-[var(--brand-bg)] shadow-sm lg:block"
          >
            <div className={`${headerRow} items-start py-8`}>
              <div className="w-[120px] shrink-0" />
              <div className="grid min-w-0 max-w-[920px] flex-1 grid-cols-5 gap-3 xl:gap-6">
                {NAV_MENUS.map((menu) => (
                  <div key={menu.id} className="text-center">
                    <ul className="flex flex-col gap-2.5">
                      {menu.subMenus.map((sub) => (
                        <li key={sub.label}>
                          <Link href={hrefFor(sub.href)} onClick={() => setOpenMenuId(null)} className="text-[14px] text-[var(--brand-primary)]/75 transition-colors hover:text-[var(--brand-primary)]">
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="w-[120px] shrink-0" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

