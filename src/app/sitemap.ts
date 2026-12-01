import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { projectsData } from "@/data/projects";

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: absoluteUrl("/"),
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: absoluteUrl("/resume"),
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
    ];

    const projectRoutes: MetadataRoute.Sitemap = projectsData.map((project) => ({
        url: absoluteUrl(`/project/${project.id}`),
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    return [
        ...staticRoutes,
        { url: absoluteUrl("/work"), changeFrequency: "monthly", priority: 0.8 },
        ...projectRoutes,
    ];
}
