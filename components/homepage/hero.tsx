import Image from "next/image";
import Link from "next/link";

type Config = {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
  imageUrlMobile?: string;
  align?: "left" | "center";
  fullHeight?: boolean;
};

export function HeroSection({ config }: { config: Config }) {
  const align = config.align === "center" ? "center" : "left";
  const imageUrl = config.imageUrl?.trim();
  const imageUrlMobile = config.imageUrlMobile?.trim();
  const hasImage = Boolean(imageUrl || imageUrlMobile);
  const hasDistinctMobileImage = Boolean(
    imageUrlMobile && imageUrlMobile !== imageUrl,
  );
  const hasTextContent = Boolean(
    config.eyebrow ||
      config.heading ||
      config.subheading ||
      (config.ctaLabel && config.ctaHref),
  );

  // Fallback height only when no image is set
  const fallbackHeightClass = config.fullHeight
    ? "min-h-screen sm:min-h-[85vh]"
    : "min-h-[60vh] sm:min-h-[70vh]";

  return (
    <section className="relative isolate w-full overflow-hidden bg-neutral-900">
      {hasImage ? (
        <>
          {hasDistinctMobileImage ? (
            <>
              {/* Mobile Image: scales container to mobile image's natural aspect ratio */}
              <Image
                src={imageUrlMobile!}
                alt={config.heading || "Hero banner"}
                width={0}
                height={0}
                sizes="100vw"
                className="block h-auto w-full sm:hidden"
                priority
              />
              {/* Desktop Image: scales container to desktop image's natural aspect ratio */}
              <Image
                src={imageUrl!}
                alt={config.heading || "Hero banner"}
                width={0}
                height={0}
                sizes="100vw"
                className="hidden h-auto w-full sm:block"
                priority
              />
            </>
          ) : (
            /* Single Image across all viewports */
            <Image
              src={(imageUrl || imageUrlMobile)!}
              alt={config.heading || "Hero banner"}
              width={0}
              height={0}
              sizes="100vw"
              className="block h-auto w-full"
              priority
            />
          )}

          {/* Subtle gradient overlay only if text/CTA is present */}
          {hasTextContent && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
          )}
        </>
      ) : (
        <div
          className={`${fallbackHeightClass} w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-brand`}
        />
      )}

      {hasTextContent && (
        <div className="absolute inset-0 mx-auto flex w-full max-w-6xl flex-col justify-end px-4 py-8 sm:px-6 sm:py-16 lg:py-24">
          <div
            className={`max-w-2xl ${
              align === "center" ? "mx-auto items-center text-center" : ""
            }`}
          >
            {config.eyebrow && (
              <p className="mb-2 text-eyebrow uppercase text-white/70 sm:mb-3">
                {config.eyebrow}
              </p>
            )}
            {config.heading && (
              <h1 className="text-display text-white">{config.heading}</h1>
            )}
            {config.subheading && (
              <p className="mt-2 max-w-xl text-sm text-white/80 sm:mt-4 sm:text-lg">
                {config.subheading}
              </p>
            )}
            {config.ctaLabel && config.ctaHref && (
              <Link
                href={config.ctaHref}
                className="mt-4 inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 hover:bg-white/90 sm:mt-8 sm:px-6 sm:py-3"
              >
                {config.ctaLabel}
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  );
}