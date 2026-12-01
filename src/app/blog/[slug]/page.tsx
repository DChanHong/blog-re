import { notFound, permanentRedirect } from "next/navigation";
import { migratedPostUrl } from "@/lib/writing";

export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const destination = migratedPostUrl(decodeURIComponent(slug));
    if (!destination) notFound();
    permanentRedirect(destination);
}
