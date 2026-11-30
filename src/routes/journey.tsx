import { createFileRoute } from "@tanstack/react-router";
import { JourneyPage } from "@/components/portfolio/pages";
import { portfolioHead } from "@/lib/portfolio";
export const Route = createFileRoute("/journey")({
  head: () =>
    portfolioHead(
      "My Academic Journey",
      "Follow Ruhi’s first steps in biotechnology, from biology foundations to future aspirations.",
    ),
  component: JourneyPage,
});
