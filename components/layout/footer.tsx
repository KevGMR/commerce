import Link from "next/link";

type FooterLink = { href: string; label: string };

type Props = {
  orgName: string;
  tagline: string | null;
  slug: string;
  currency: string;
  footer?: {
    shopLinks?: FooterLink[];
    infoLinks?: FooterLink[];
    socials?: {
      instagram?: string;
      tiktok?: string;
      facebook?: string;
      x?: string;
      whatsapp?: string;
    };
  };
};

const DEFAULT_SHOP_LINKS: FooterLink[] = [
  { href: "/products", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/cart", label: "Cart" },
];

const DEFAULT_INFO_LINKS: FooterLink[] = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/privacy", label: "Privacy" },
];

const SOCIAL_LABELS: Record<string, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  facebook: "Facebook",
  x: "X",
  whatsapp: "WhatsApp",
};

export function Footer({ orgName, tagline, currency, footer }: Props) {
  const year = new Date().getFullYear();
  const shopLinks = footer?.shopLinks ?? DEFAULT_SHOP_LINKS;
  const infoLinks = footer?.infoLinks ?? DEFAULT_INFO_LINKS;
  const activeSocials = Object.entries(footer?.socials || {}).filter(
    ([, url]) => typeof url === "string" && url.trim().length > 0,
  );

  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand + Socials */}
          <div className="col-span-2 md:col-span-2">
            <h3 className="text-base font-semibold">{orgName}</h3>
            {tagline && (
              <p className="mt-2 max-w-sm text-sm text-neutral-500">
                {tagline}
              </p>
            )}
            {activeSocials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-4">
                {activeSocials.map(([key, url]) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium uppercase tracking-wider text-neutral-600 hover:text-brand"
                  >
                    {SOCIAL_LABELS[key] || key}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Shop */}
          {shopLinks.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Shop
              </h4>
              <ul className="mt-4 space-y-2">
                {shopLinks.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-600 hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Info */}
          {infoLinks.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Information
              </h4>
              <ul className="mt-4 space-y-2">
                {infoLinks.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-600 hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-neutral-500">
            © {year} {orgName}. All prices in {currency}.
          </p>
          <p className="text-xs text-neutral-400">Powered by Flexi</p>
        </div>
      </div>
    </footer>
  );
}
