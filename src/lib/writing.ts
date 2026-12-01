import redirects from "@/data/writingRedirects.json";
import { BLOG_URL } from "@/data/blogSite";

const legacyPosts: ReadonlyMap<string, string> = new Map(Object.entries(redirects));

export function migratedPostUrl(slug: string) {
    const path = legacyPosts.get(slug.normalize("NFC"));
    return path ? new URL(path, BLOG_URL).href : undefined;
}
