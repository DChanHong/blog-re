import { permanentRedirect } from "next/navigation";
import { BLOG_URL } from "@/data/blogSite";

export default async function Writing({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
    const url = new URL(BLOG_URL);
    for (const [key, value] of Object.entries(await searchParams)) {
        if (Array.isArray(value)) value.forEach((item) => url.searchParams.append(key, item));
        else if (value !== undefined) url.searchParams.set(key, value);
    }
    permanentRedirect(url.href);
}
