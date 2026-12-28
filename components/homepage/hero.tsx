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
  alt?: string;
  align?: "left" | "center" | "right";
  fullHeight?: boolean;
};

export function HeroSection({
  config,
  isPrimaryHeading = true,
}: {
  config: Config;
  isPrimaryHeading?: boolean;
}) {
  const align =
    config.align === "center"
      ? "center"
      : config.align === "right"
        ? "right"
        : "left";

  const imageUrl = config.imageUrl?.trim();
  const imageUrlMobile = config.imageUrlMobile?.trim();
  const hasImage = Boolean(imageUrl || imageUrlMobile);
  const hasDistinctMobileImage = Boolean(
    imageUrl && imageUrlMobile && imageUrlMobile !== imageUrl,
  );
  const resolvedAlt = config.alt?.trim() || config.heading?.trim() || "";

  const hasTextContent = Boolean(
    config.eyebrow?.trim() ||
      config.heading?.trim() ||
      config.subheading?.trim() ||
      (config.ctaLabel && config.ctaHref),
  );

  const alignClasses =
    align === "center"
      ? "mx-auto items-center text-center"
      : align === "right"
        ? "ml-auto items-end text-right"
        : "items-start text-left";

  const HeadingTag = isPrimaryHeading ? "h1" : "h2";

  const textOverlay = hasTextContent && (
    <div
      className={`${
        config.fullHeight || !hasImage
          ? "relative min-h-screen sm:min-h-[85vh]"
          : "absolute inset-0"
      } mx-auto flex w-full max-w-6xl flex-col justify-end px-4 py-8 sm:px-6 sm:py-16 lg:py-24`}
    >
      <div className={`flex max-w-2xl flex-col ${alignClasses}`}>
        {config.eyebrow && (
          <p className="mb-2 text-eyebrow uppercase text-white/70 sm:mb-3">
            {config.eyebrow}
          </p>
        )}
        {config.heading && (
          <HeadingTag className="text-display text-white">
            {config.heading}
          </HeadingTag>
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
  );

  if (config.fullHeight) {
    return (
      <section className="relative isolate w-full overflow-hidden bg-neutral-900">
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
                  priority
                />
                <Image
                  src={imageUrl!}
                  alt={resolvedAlt}
                  fill
                  sizes="100vw"
                  className="hidden object-cover sm:block"
                  priority
                />
              </>
            ) : (
              <Image
                src={(imageUrl || imageUrlMobile)!}
                alt={resolvedAlt}
                fill
                sizes="100vw"
                className="object-cover"
                priority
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
      </section>
    );
  }

  return (
    <section className="relative isolate w-full overflow-hidden bg-neutral-900">
      {hasImage ? (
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
                priority
              />
              <Image
                src={imageUrl!}
                alt={resolvedAlt}
                width={0}
                height={0}
                sizes="100vw"
                className="hidden h-auto w-full sm:block"
                priority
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
              priority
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
    </section>
  );
}