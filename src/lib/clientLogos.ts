import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import type { ClientLogo } from "@/components/sections/TrustedLogos";

const LOGO_WALL_QUERY = `*[_type == "logoWall"][0] {
  logos[]{
    ...,
    "dimensions": asset->metadata.dimensions
  }
}`;

type LogoWallImage = Parameters<typeof urlFor>[0] & {
  _key: string;
  name?: string;
  alt?: string;
  segment?: string;
  industry?: string;
  tags?: string[];
  dimensions?: { width?: number; height?: number };
};

type LogoWallDoc = {
  logos?: LogoWallImage[];
};

/**
 * Client logos managed in Sanity Studio. Returns an empty array when Sanity is
 * unreachable or nothing is published, so callers render without logos rather
 * than with broken images.
 */
export async function getClientLogos(limit?: number): Promise<ClientLogo[]> {
  try {
    const doc = await client.fetch<LogoWallDoc | null>(LOGO_WALL_QUERY);
    const logos = (doc?.logos ?? [])
      .filter((logo) => logo.name)
      .map((logo) => ({
        id: logo._key,
        name: logo.name ?? logo.alt ?? "Client logo",
        src: urlFor(logo).width(240).fit("max").auto("format").url(),
        width: logo.dimensions?.width ?? 300,
        height: logo.dimensions?.height ?? 150,
        segment: logo.segment,
        industry: logo.industry,
        tags: logo.tags ?? [],
      }));

    return typeof limit === "number" ? logos.slice(0, limit) : logos;
  } catch {
    return [];
  }
}
