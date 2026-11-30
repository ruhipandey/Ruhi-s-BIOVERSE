import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/portfolio/pages";
import { portfolioHead } from "@/lib/portfolio";
export const Route = createFileRoute("/about")({
  head: () =>
    portfolioHead(
      "About Ruhi",
      "Meet the curious first-year biotechnology student behind Ruhi’s BioVerse.",
    ),
  component: AboutPage,
});
