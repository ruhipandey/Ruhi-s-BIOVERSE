import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/portfolio/pages";
import { portfolioHead } from "@/lib/portfolio";
export const Route = createFileRoute("/")({
  head: () =>
    portfolioHead(
      "Hi, I’m Ruhi",
      "A curious mind exploring the world of life and science. Meet Ruhi, a first-year B.Tech Biotechnology student.",
    ),
  component: HomePage,
});
