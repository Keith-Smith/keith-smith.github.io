import { projects } from "@/app/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata = {
    title: "Projects | Keith Smith",
    description: "A collection of my work, experiments, and open source contributions.",
};

export default function ProjectsPage() {
    return (
        <div className="min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Projects <span className="text-primary">& Labs</span>
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        A mix of polished applications and experimental ideas running on my local AI cluster.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    );
}
