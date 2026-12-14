// SEO helpers for Open Graph / Twitter / canonical meta tags.
export const SITE_URL = "https://corretora-fenix.vercel.app";
export const SITE_NAME = "Corretora Fênix";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/media/og-fenix-1200x630.jpg`;
export const DEFAULT_OG_IMAGE_ALT =
  "Corretora Fênix — imóveis e veículos em Feira de Santana (BA)";

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export type OgType = "website" | "article";

export type PageMeta = {
  title: string;
  description: string;
  path: string; // pathname, e.g. "/" or "/ativo/foo"
  ogType?: OgType;
  image?: string; // path or absolute url
  imageAlt?: string;
  // actual image dimensions; defaults to 1200x630
  imageWidth?: number;
  imageHeight?: number;
};

import { imageDims } from "@/lib/image-dims";

export function buildMeta(m: PageMeta) {
  const url = `${SITE_URL}${m.path === "/" ? "/" : m.path}`;
  const image = absoluteUrl(m.image ?? "/media/og-fenix-1200x630.jpg");
  const dims = imageDims[image.replace(SITE_URL, "")] ?? imageDims[m.image ?? "/media/og-fenix-1200x630.jpg"];
  const width = m.imageWidth ?? dims?.width ?? 1200;
  const height = m.imageHeight ?? dims?.height ?? 630;
  const alt = m.imageAlt ?? DEFAULT_OG_IMAGE_ALT;
  const ogType = m.ogType ?? "website";
  const meta: Array<Record<string, string>> = [
    { title: m.title },
    { name: "description", content: m.description },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "pt_BR" },
    { property: "og:title", content: m.title },
    { property: "og:description", content: m.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:url", content: image },
    { property: "og:image:secure_url", content: image },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: String(width) },
    { property: "og:image:height", content: String(height) },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: m.title },
    { name: "twitter:description", content: m.description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:src", content: image },
  ];
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}