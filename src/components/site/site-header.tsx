"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { zIndex } from "@/lib/tokens";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Stylists", href: "/stylists" },
  { label: "Gallery", href: "/gallery" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(pathname === "/");
  const reduce = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // The header turns dark glass whenever a dark cinematic band (hero, dark
    // chapter, footer) sits under it. This keeps contrast correct on every page.
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      let darkBand = false;
      document.querySelectorAll<HTMLElement>('[data-header-theme="dark"]').forEach((el) => {
        if (darkBand) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 72 && rect.bottom > 140) darkBand = true;
      });
      setOverHero((prev) => (prev === darkBand ? prev : darkBand));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // Dark glass over dark cinematic bands, light liquid glass everywhere else.
  const dark = overHero && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 transition-[background-color,box-shadow,border-color] duration-500",
        dark
          ? "border-b border-transparent bg-gradient-to-b from-obsidian/70 via-obsidian/30 to-transparent"
          : scrolled || open
            ? "glass-panel border-b border-line/70"
            : "border-b border-transparent bg-ivory/55 backdrop-blur-md",
      )}
      style={{ zIndex: zIndex.header }}
    >
      <div className="container-editorial flex h-16 items-center justify-between gap-6 lg:h-[76px]">
        <Link
          href="/"
          onClick={close}
          className="group flex items-baseline gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label={`${siteConfig.name} — home`}
        >
          <span
            className={cn(
              "font-display text-[1.7rem] leading-none tracking-[-0.02em]",
              dark ? "text-ivory" : "text-ink",
            )}
          >
            {siteConfig.name}
          </span>
          <span
            className={cn(
              "eyebrow hidden text-[9px] sm:inline",
              dark ? "text-champagne" : "text-gold-ink",
            )}
          >
            Atelier
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative py-1 text-[13px] font-medium tracking-[0.02em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
                dark ? "text-champagne/85 hover:text-ivory" : "text-ink-soft hover:text-ink",
                isActive(item.href) && (dark ? "text-ivory" : "text-ink"),
              )}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-silk)]",
                  isActive(item.href) ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink
            href="/booking"
            size="sm"
            variant={dark ? "inverse" : "primary"}
            className="hidden sm:inline-flex"
            iconRight={<ArrowRight aria-hidden="true" className="size-3.5" />}
          >
            Book
          </ButtonLink>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-pill border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden",
              dark
                ? "border-ivory/45 text-ivory hover:bg-ivory/10"
                : "border-line-strong text-ink hover:bg-champagne",
            )}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ivory lg:hidden"
            style={{ zIndex: zIndex.overlay }}
            initial={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
            transition={
              reduce
                ? { duration: motionTokens.duration.fast }
                : { duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }
            }
          >
            <div className="container-editorial flex min-h-full flex-col py-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {mainNav.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: motionTokens.distance.md }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      reduce
                        ? { duration: motionTokens.duration.fast }
                        : { ...springs.gentle, delay: index * 0.05 + 0.05 }
                    }
                  >
                    <Link
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex items-center justify-between border-b border-line py-5 font-display text-[2.1rem] leading-none text-ink transition-colors hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      {item.label}
                      <ArrowRight aria-hidden="true" className="size-5 text-gold" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto pt-10">
                <ButtonLink href="/booking" size="lg" fullWidth onClick={close}>
                  Book an appointment
                </ButtonLink>
                <p className="mt-5 text-center text-xs text-ink-muted">
                  {siteConfig.location.line1}, {siteConfig.location.city}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
