import { createFileRoute } from "@tanstack/react-router";
import { InterestsPage } from "@/components/portfolio/pages";
import { portfolioHead } from "@/lib/portfolio";
export const Route = createFileRoute("/interests")({
  head: () =>
    portfolioHead(
      "Areas of Interest",
      "Explore the life science subjects that spark Ruhi’s curiosity, from genetics to environmental biotechnology.",
    ),
  component: InterestsPage,
});
