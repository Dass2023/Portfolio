import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import ProjectDetailClient from "@/components/sections/ProjectDetailClient";

// Generate Dynamic Metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: `${project.title} | Arockiadass D`,
        description: project.shortDesc,
        openGraph: {
            title: project.title,
            description: project.shortDesc,
            images: [
                {
                    url: `/projects/${id}-thumb.jpg`, // Placeholder logic
                    width: 1200,
                    height: 630,
                    alt: project.title,
                },
            ],
        },
    };
}

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap the params promise (Next.js 15+ requirement)
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    // Render the Client Component with the data
    return <ProjectDetailClient project={project} />;
}
