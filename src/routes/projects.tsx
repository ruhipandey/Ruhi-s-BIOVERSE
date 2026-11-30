import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/portfolio/pages";
import { portfolioHead } from "@/lib/portfolio";
export const Route = createFileRoute("/projects")({
  head: () =>
    portfolioHead(
      "Projects & Learning",
      "Explore beginner-level sample projects, classroom presentations and creative science learning activities.",
    ),
  component: ProjectsPage,
});
