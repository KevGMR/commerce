import { HeroSection } from "./hero";
import { HeroSliderSection } from "./hero-slider";
import { FeaturedProductsSection } from "./featured-products";
import { CollectionSection } from "./collection";
import { RichTextSection } from "./rich-text";
import { TrustStripSection } from "./trust-strip";
import { BannerSection } from "./banner";
import { FeaturedCategorySection } from "./featured-category";
import { ImageTextSection } from "./image-text";
import { AnnouncementSection } from "./announcement";
import { FaqSection } from "./faq";
import { NewsletterSection } from "./newsletter";

type Section = {
  id: string;
  type: string;
  visible?: boolean;
  config: Record<string, any>;
};

export async function HomepageSection({
  section,
  slug,
  currency,
  isPrimaryHeading = false,
}: {
  section: Section;
  slug: string;
  currency: string;
  isPrimaryHeading?: boolean;
}) {
  if (section.visible === false) return null;

  switch (section.type) {
    case "hero":
      return (
        <HeroSection
          config={section.config}
          isPrimaryHeading={isPrimaryHeading}
        />
      );
    case "hero-slider":
      return (
        <HeroSliderSection
          config={section.config}
          isPrimaryHeading={isPrimaryHeading}
        />
      );
    case "featured-products":
      return (
        <FeaturedProductsSection
          config={section.config}
          slug={slug}
          currency={currency}
        />
      );
    case "collection":
      return (
        <CollectionSection
          config={section.config}
          slug={slug}
          currency={currency}
        />
      );
    case "rich-text":
      return <RichTextSection config={section.config} />;
    case "banner":
      return <BannerSection config={section.config} />;
    case "featured-category":
      return <FeaturedCategorySection config={section.config} slug={slug} />;
    case "image-text":
      return <ImageTextSection config={section.config} />;
    case "announcement":
      return <AnnouncementSection config={section.config} />;
    case "trust-strip":
      return <TrustStripSection config={section.config} />;
    case "faq":
      return <FaqSection config={section.config} />;
    case "newsletter":
      return <NewsletterSection config={section.config} slug={slug} />;
    default:
      return null;
  }
}