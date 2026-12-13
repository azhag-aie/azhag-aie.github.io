import type { Metadata } from "next";
import { BASE_URLS, CONTACT_DATA, HERO_DATA, SKILLS_DATA } from "@/lib/data";

export const SITE_URL = BASE_URLS.PORTFOLIO;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DEFAULT_OG_IMAGE = "/image/portfolio.webp";
export const AUTHOR_NAME = HERO_DATA.name;
export const TWITTER_HANDLE = "@azhagu_swe";

const KNOWN_PROGRAMMING_LANGUAGES = new Set([
    "java",
    "typescript",
    "javascript",
    "python",
    "sql",
    "go",
    "rust",
    "c++",
    "c#",
    "html",
    "css",
    "bash",
    "shell",
]);

const STATIC_KNOWS_ABOUT = SKILLS_DATA.flatMap((cat) =>
    cat.skills.split(",").map((skill) => skill.trim()).filter(Boolean)
);

const STATIC_SAME_AS = CONTACT_DATA.socialLinks
    .filter((link) => link.link.startsWith("https://"))
    .map((link) => link.link);

/**
 * Returns canonical Schema.org Person JSON-LD linked via a stable `@id`.
 */
export function createPersonJsonLd(pageUrl: string = SITE_URL): Record<string, unknown> {
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": PERSON_ID,
        name: AUTHOR_NAME,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        image: `${SITE_URL}${BASE_URLS.PROFILE_IMAGE}`,
        jobTitle: HERO_DATA.title,
        worksFor: {
            "@type": "Organization",
            name: "Infosys",
        },
        knowsAbout: STATIC_KNOWS_ABOUT,
        sameAs: STATIC_SAME_AS,
        description: HERO_DATA.description,
    };
}

/**
 * Filters project tags down to actual programming languages for SoftwareSourceCode JSON-LD.
 */
export function extractProgrammingLanguages(tags: string[] = []): string[] {
    return tags.filter((tag) => KNOWN_PROGRAMMING_LANGUAGES.has(tag.toLowerCase()));
}

/**
 * Resolves an image path or URL to an absolute HTTPS URL.
 */
export function resolveAbsoluteImageUrl(image?: string): string {
    if (!image) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
    if (image.startsWith("http://") || image.startsWith("https://")) return image;
    return `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
}

export interface PageMetadataOptions {
    title: string;
    description: string;
    path: string;
    image?: string;
    type?: "website" | "article";
    publishedTime?: string;
    tags?: string[];
}

/**
 * Builds consistent Next.js Metadata with canonical URL, OpenGraph, and Twitter card fields.
 */
export function createPageMetadata({
    title,
    description,
    path,
    image,
    type = "website",
    publishedTime,
    tags,
}: PageMetadataOptions): Metadata {
    const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
    const resolvedImage = image ?? DEFAULT_OG_IMAGE;

    return {
        title,
        description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            siteName: "Alagappan P Portfolio",
            locale: "en_US",
            type,
            ...(type === "article" && publishedTime ? { publishedTime } : {}),
            ...(type === "article" ? { authors: [AUTHOR_NAME] } : {}),
            ...(type === "article" && tags?.length ? { tags } : {}),
            images: [
                {
                    url: resolvedImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [resolvedImage],
            creator: TWITTER_HANDLE,
        },
    };
}
