import type { CSSProperties, ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  Plus_Jakarta_Sans,
  Playfair_Display,
  Inter,
  Cormorant_Garamond,
  DM_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import { CartProvider } from "components/cart/cart-context";
import { Header } from "components/layout/header";
import { Footer } from "components/layout/footer";
import { AnnouncementBar } from "components/announcement-bar";
import { getOrg } from "lib/flexi";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const FONT_VARIABLES = [
  jakarta.variable,
  playfair.variable,
  inter.variable,
  cormorant.variable,
  dmSans.variable,
  spaceGrotesk.variable,
  jetbrainsMono.variable,
].join(" ");

type FontPairingKey = "modern" | "editorial" | "luxury" | "mono";

interface FontPairingConfig {
  heading: string;
  body: string;
}

const FONT_PAIRINGS: Record<FontPairingKey, FontPairingConfig> = {
  modern: {
    heading: "var(--font-jakarta), sans-serif",
    body: "var(--font-jakarta), sans-serif",
  },
  editorial: {
    heading: "var(--font-playfair), Georgia, serif",
    body: "var(--font-inter), sans-serif",
  },
  luxury: {
    heading: "var(--font-cormorant), Georgia, serif",
    body: "var(--font-dm-sans), sans-serif",
  },
  mono: {
    heading: "var(--font-space), sans-serif",
    body: "var(--font-mono), monospace",
  },
};

function resolveFontPairing(pairing?: string | null): FontPairingConfig {
  if (pairing && pairing in FONT_PAIRINGS) {
    return FONT_PAIRINGS[pairing as FontPairingKey] ?? FONT_PAIRINGS.modern;
  }
  return FONT_PAIRINGS.modern;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const org = await getOrg(slug);
  if (!org) return { title: "Store not found" };
  return {
    title: {
      default: org.name,
      template: `%s · ${org.name}`,
    },
    description: org.website.tagline || `Shop online at ${org.name}`,
    ...(org.website.faviconUrl
      ? {
          icons: {
            icon: org.website.faviconUrl,
            apple: org.website.faviconUrl,
          },
        }
      : {}),
  };
}

export default async function OrgLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const org = await getOrg(slug);

  if (!org) {
    notFound();
  }

  const fonts = resolveFontPairing(org.website.fontPairing);

  const brandVars = {
    "--color-brand": org.website.primaryColor,
    "--color-accent": org.website.accentColor,
    "--font-heading": fonts.heading,
    "--font-body": fonts.body,
  } as CSSProperties;

  const rootStyleText = `:root{${Object.entries(brandVars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";")}} body{font-family:var(--font-body)} h1,h2,h3,.text-display,.text-h2{font-family:var(--font-heading)}`;

  if (!org.website.published) {
    return (
      <div
        style={brandVars}
        className={`${FONT_VARIABLES} flex min-h-screen flex-col items-center justify-center bg-neutral-50 px-6 text-center text-neutral-900`}
      >
        <style dangerouslySetInnerHTML={{ __html: rootStyleText }} />
        <div className="max-w-md space-y-4">
          {org.website.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={org.website.logoUrl}
              alt={org.name}
              className="mx-auto h-12 w-auto object-contain"
            />
          ) : (
            <p className="text-xl font-semibold tracking-tight">{org.name}</p>
          )}
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Opening Soon
          </h1>
          <p className="text-sm text-neutral-600">
            {org.website.tagline ||
              `${org.name} is currently getting ready for launch. Check back soon.`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <CartProvider>
      <style dangerouslySetInnerHTML={{ __html: rootStyleText }} />
      <div
        style={brandVars}
        className={`${FONT_VARIABLES} flex min-h-screen flex-col bg-white text-neutral-900`}
      >
        <AnnouncementBar announcement={org.website.announcement} />
        <Header
          orgName={org.name}
          slug={slug}
          logoUrl={org.website.logoUrl}
          layout={org.website.headerLayout}
          navLinks={org.website.navigation}
        />
        <main className="flex-1">{children}</main>
        <Footer
          orgName={org.name}
          tagline={org.website.tagline}
          slug={slug}
          currency={org.currency}
          footer={org.website.footer}
        />
      </div>
    </CartProvider>
  );
}
