import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/portfolio/pages";
import { portfolioHead } from "@/lib/portfolio";
export const Route = createFileRoute("/contact")({
  head: () =>
    portfolioHead(
      "Let’s Connect",
      "Connect with Ruhi over biotechnology, learning opportunities and creative ideas.",
    ),
  component: ContactPage,
});
