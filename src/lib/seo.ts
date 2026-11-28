import { business } from "@/lib/business";
import { PRODUCT_IMAGE_FALLBACK } from "@/lib/format";

export const DEFAULT_OG_IMAGE = "/brand/download/crustory-og-1200x630.png";
export const PRODUCTION_SITE_URL = "https://www.crustory.co.kr";

/** Sync origin for Next Metadata `metadataBase`. */
export function getMetadataBase(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || PRODUCTION_SITE_URL;
  try {
    return new URL(raw.replace(/\/$/, ""));
  } catch {
    return new URL(PRODUCTION_SITE_URL);
  }
}

export function absoluteUrl(path: string): string {
  const base = getMetadataBase().origin;
  if (!path) return base;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

type ProductJsonLdInput = {
  name: string;
  description: string;
  slug: string;
  price: number;
  stock: number;
  images: string[];
};

export function buildFoodEstablishmentJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: business.brand,
    alternateName: business.brandEn,
    url: absoluteUrl("/pizza"),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    address: {
      "@type": "PostalAddress",
      streetAddress: "흥운길 63-4",
      addressLocality: "제주시",
      addressRegion: "제주특별자치도",
      addressCountry: "KR",
    },
    sameAs: [business.instagram, business.kakaoChannel],
  };
}

export function buildProductJsonLd(input: ProductJsonLdInput) {
  const images =
    input.images.length > 0
      ? input.images.map((src) => absoluteUrl(src))
      : [absoluteUrl(PRODUCT_IMAGE_FALLBACK)];

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    image: images,
    url: absoluteUrl(`/shop/${input.slug}`),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/shop/${input.slug}`),
      priceCurrency: "KRW",
      price: String(input.price),
      availability:
        input.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };
}

/** Shared page metadata helpers for Open Graph / Twitter / canonical. */
export function pageSocialMeta(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  locale?: string;
}) {
  const image = opts.image || DEFAULT_OG_IMAGE;
  const imageAlt = (opts.imageAlt ?? opts.title ?? "CRUSTORY").trim();
  return {
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.path,
      images: [{ url: image, alt: imageAlt }],
      ...(opts.locale ? { locale: opts.locale } : {}),
    },
    twitter: {
      card: "summary_large_image" as const,
      title: opts.title,
      description: opts.description,
      images: [image],
    },
  };
}
