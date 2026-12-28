import Image from "next/image";
import Link from "next/link";

type Config = {
  imageUrl?: string;
  imageUrlMobile?: string;
  href?: string;
  alt?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  align?: "left" | "center";
};

export function BannerSection({ config }: { config: Config }) {
  const imageUrl = config.imageUrl?.trim();
  const imageUrlMobile = config.imageUrlMobile?.trim();
  const primaryImage = imageUrl || imageUrlMobile;
  if (!primaryImage) return null;

  const hasDistinctMobileImage = Boolean(
    imageUrl && imageUrlMobile && imageUrlMobile !== imageUrl,
  );
  const align = config.align === "center" ? "center" : "left";
  const resolvedAlt = config.alt?.trim() || config.heading?.trim() || "";
  const hasText = Boolean(
    config.heading?.trim() ||
      config.subheading?.trim() ||
      (config.ctaLabel && config.ctaHref),
  );
  const linkHref = config.ctaHref || config.href;

  const card = (
    <div className="relative w-full overflow-hidden">
      {hasDistinctMobileImage ? (
        <>
          <Image
            src={imageUrlMobile!}
            alt={resolvedAlt}
            width={0}
            height={0}
            sizes="100vw"
            className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02] sm:hidden"
          />
          <Image
            src={imageUrl!}
            alt={resolvedAlt}
            width={0}
            height={0}
            sizes="100vw"
            className="hidden h-auto w-full transition-transform duration-700 group-hover:scale-[1.02] sm:block"
          />
        </>
      ) : (
        <Image
          src={primaryImage}
          alt={resolvedAlt}
          width={0}
          height={0}
          sizes="100vw"
          className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
        />
      )}

      {hasText && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          <div
            className={`absolute inset-x-0 bottom-0 flex flex-col p-6 sm:p-10 lg:p-14 ${
              align === "center" ? "items-center text-center" : "items-start"
            }`}
          >
            {config.subheading && (
              <p className="mb-2 text-eyebrow uppercase text-white/75">
                {config.subheading}
              </p>
            )}
            {config.heading && (
              <h2 className="max-w-3xl text-h2 text-white sm:text-display">
                {config.heading}
              </h2>
            )}
            {config.ctaLabel && config.ctaHref && (
              <span className="mt-6 inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 group-hover:bg-white/90">
                {config.ctaLabel}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );

  return (
    <section className="w-full">
      {linkHref ? (
        <Link href={linkHref} className="group block">
          {card}
        </Link>
      ) : (
        <div className="group">{card}</div>
      )}
    </section>
  );
}