import { createFileRoute } from "@tanstack/react-router";
import { AchievementsPage } from "@/components/portfolio/pages";
import { portfolioHead } from "@/lib/portfolio";
export const Route = createFileRoute("/achievements")({
  head: () =>
    portfolioHead(
      "Certifications & Achievements",
      "A growing space for Ruhi’s future workshops, courses, certificates and academic milestones.",
    ),
  component: AchievementsPage,
});
