"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Slide = {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
  imageUrlMobile?: string;
  alt?: string;
  align?: "left" | "center" | "right";
};

type NavigationStyle = "arrows" | "pills" | "both" | "none";

type Config = {
  autoplay?: boolean;
  intervalMs?: number;
  fullHeight?: boolean;
  navigationStyle?: NavigationStyle;
  slides?: Slide[];
};

export function HeroSliderSection({
  config,
  isPrimaryHeading = false,
}: {
  config: Config;
  isPrimaryHeading?: boolean;
}) {
  const slides = Array.isArray(config.slides)
  ? config.slides
      .filter((s): s is Slide => Boolean(s && typeof s === "object"))
      .slice(0, 8)
  : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const safeIndex = slides.length === 0 ? 0 : Math.min(Math.max(activeIndex, 0), slides.length - 1);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibility = () => setIsHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const autoplayEnabled =
    config.autoplay !== false &&
    slides.length > 1 &&
    !prefersReducedMotion &&
    !isHovered &&
    !isFocused &&
    !isHidden;

  const intervalMs = Math.max(
    1000,
    Math.min(30000, Number(config.intervalMs) || 5000),
  );

  useEffect(() => {
    if (!autoplayEnabled) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [autoplayEnabled, intervalMs, slides.length]);

  if (slides.length === 0) return null;

  const slide = slides[safeIndex];
  if (!slide) return null;

  const align =
    slide.align === "center"
      ? "center"
      : slide.align === "right"
        ? "right"
        : "left";

  const imageUrl = slide.imageUrl?.trim();
  const imageUrlMobile = slide.imageUrlMobile?.trim();
  const hasImage = Boolean(imageUrl || imageUrlMobile);
  const hasDistinctMobileImage = Boolean(
    imageUrl && imageUrlMobile && imageUrlMobile !== imageUrl,
  );
  const resolvedAlt = slide.alt?.trim() || slide.heading?.trim() || "";

  const hasTextContent = Boolean(
    slide.eyebrow?.trim() ||
      slide.heading?.trim() ||
      slide.subheading?.trim() ||
      (slide.ctaLabel && slide.ctaHref),
  );

  const alignClasses =
    align === "center"
      ? "mx-auto items-center text-center"
      : align === "right"
        ? "ml-auto items-end text-right"
        : "items-start text-left";

  const navStyle: NavigationStyle =
    config.navigationStyle === "arrows" ||
    config.navigationStyle === "pills" ||
    config.navigationStyle === "both" ||
    config.navigationStyle === "none"
      ? config.navigationStyle
      : "both";

  const showArrows =
    slides.length > 1 && (navStyle === "arrows" || navStyle === "both");
  const showPills =
    slides.length > 1 && (navStyle === "pills" || navStyle === "both");

  const HeadingTag = isPrimaryHeading && safeIndex === 0 ? "h1" : "h2";

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  const textOverlay = hasTextContent && (
    <div
      className={`${
        config.fullHeight || !hasImage
          ? "relative min-h-screen sm:min-h-[85vh]"
          : "absolute inset-0"
      } mx-auto flex w-full max-w-6xl flex-col justify-end px-4 py-8 sm:px-6 sm:py-16 lg:py-24`}
    >
      <div className={`flex max-w-2xl flex-col ${alignClasses}`}>
        {slide.eyebrow && (
          <p className="mb-2 text-eyebrow uppercase text-white/70 sm:mb-3">
            {slide.eyebrow}
          </p>
        )}
        {slide.heading && (
          <HeadingTag className="text-display text-white">
            {slide.heading}
          </HeadingTag>
        )}
        {slide.subheading && (
          <p className="mt-2 max-w-xl text-sm text-white/80 sm:mt-4 sm:text-lg">
            {slide.subheading}
          </p>
        )}
        {slide.ctaLabel && slide.ctaHref && (
          <Link
            href={slide.ctaHref}
            className="mt-4 inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 hover:bg-white/90 sm:mt-8 sm:px-6 sm:py-3"
          >
            {slide.ctaLabel}
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured slides"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      className="relative isolate w-full overflow-hidden bg-neutral-900"
    >
      {config.fullHeight ? (
        <>
          {hasImage ? (
            <>
              {hasDistinctMobileImage ? (
                <>
                  <Image
                    src={imageUrlMobile!}
                    alt={resolvedAlt}
                    fill
                    sizes="100vw"
                    className="object-cover sm:hidden"
                    priority={safeIndex === 0}
                  />
                  <Image
                    src={imageUrl!}
                    alt={resolvedAlt}
                    fill
                    sizes="100vw"
                    className="hidden object-cover sm:block"
                    priority={safeIndex === 0}
                  />
                </>
              ) : (
                <Image
                  src={(imageUrl || imageUrlMobile)!}
                  alt={resolvedAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={safeIndex === 0}
                />
              )}
              {hasTextContent && (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
              )}
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-brand" />
          )}
          {textOverlay || <div className="min-h-screen sm:min-h-[85vh]" />}
        </>
      ) : hasImage ? (
        <>
          {hasDistinctMobileImage ? (
            <>
              <Image
                src={imageUrlMobile!}
                alt={resolvedAlt}
                width={0}
                height={0}
                sizes="100vw"
                className="block h-auto w-full sm:hidden"
                priority={safeIndex === 0}
              />
              <Image
                src={imageUrl!}
                alt={resolvedAlt}
                width={0}
                height={0}
                sizes="100vw"
                className="hidden h-auto w-full sm:block"
                priority={safeIndex === 0}
              />
            </>
          ) : (
            <Image
              src={(imageUrl || imageUrlMobile)!}
              alt={resolvedAlt}
              width={0}
              height={0}
              sizes="100vw"
              className="block h-auto w-full"
              priority={safeIndex === 0}
            />
          )}
          {hasTextContent && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
          )}
          {textOverlay}
        </>
      ) : (
        <div className="min-h-[60vh] w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-brand sm:min-h-[70vh]">
          {textOverlay}
        </div>
      )}

      {showArrows && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/75 sm:left-6"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/75 sm:right-6"
          >
            →
          </button>
        </>
      )}

      {showPills && (
        <div
          role="tablist"
          aria-label="Slide navigation"
          className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2"
        >
          {slides.map((s, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === safeIndex}
              aria-label={s.heading ? `Go to slide: ${s.heading}` : `Go to slide ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === safeIndex
                  ? "w-7 bg-white"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
