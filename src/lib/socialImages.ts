import type { Metadata } from "next";

export const SOCIAL_SIZE = { width: 1200, height: 630 };

type SocialKind = "inicio" | "sobre-mi" | "proyectos" | "blog" | "etiqueta" | "articulo";

export function socialImage(kind: SocialKind, alt: string, id?: string) {
  const query = id ? `?id=${encodeURIComponent(id)}` : "";
  return { url: `/social/${kind}${query}`, alt, ...SOCIAL_SIZE };
}

export function pageSocial(
  title: string, description: string, url: string,
  image: ReturnType<typeof socialImage>, type: "website" | "profile" = "website",
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { title, description, url, type, siteName: "benjamonsh", locale: "es_CL", images: [image] },
    twitter: { title, description, card: "summary_large_image", creator: "@benjamonsh", images: [image] },
  };
}
