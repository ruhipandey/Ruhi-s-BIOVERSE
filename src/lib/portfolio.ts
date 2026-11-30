import {
  Dna,
  Microscope,
  Sprout,
  FlaskConical,
  HeartPulse,
  Binary,
  Pill,
  Atom,
} from "lucide-react";
export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Journey", to: "/journey" },
  { label: "Interests", to: "/interests" },
  { label: "Projects", to: "/projects" },
  { label: "Achievements", to: "/achievements" },
  { label: "Contact", to: "/contact" },
] as const;
export const contact = {
  email: "ruhipandey0511@gmail.com",
} as const;
export const interests = [
  {
    name: "Genetics",
    icon: Dna,
    description: "Discovering how the smallest instructions shape the wonderful diversity of life.",
    more: "I’m curious about DNA, inheritance, genes and the ways genetic knowledge can help us understand living organisms.",
  },
  {
    name: "Molecular Biology",
    icon: Atom,
    description: "Exploring the tiny molecules behind life’s biggest processes.",
    more: "My learning starts with DNA, RNA, proteins and how cells use these molecules to function.",
  },
  {
    name: "Microbiology",
    icon: Microscope,
    description: "Getting to know the invisible world that surrounds us.",
    more: "I want to learn about bacteria, fungi and other microorganisms, including their roles in health and the environment.",
  },
  {
    name: "Biotechnology",
    icon: FlaskConical,
    description: "Where living systems meet ideas that make a difference.",
    more: "I’m exploring how biology and technology work together in agriculture, industry and medicine.",
  },
  {
    name: "Healthcare Biotechnology",
    icon: HeartPulse,
    description: "Understanding how life science can support healthier futures.",
    more: "I’m interested in the foundations of diagnostics, vaccines and biological approaches to healthcare.",
  },
  {
    name: "Bioinformatics",
    icon: Binary,
    description: "Finding meaningful stories in biological data.",
    more: "An area I hope to explore: how computing helps us study sequences and understand biological information.",
  },
  {
    name: "Pharmaceutical Biotechnology",
    icon: Pill,
    description: "Learning about the science behind medicines.",
    more: "I’m curious about how biological processes contribute to medicine development and production.",
  },
  {
    name: "Environmental Biotechnology",
    icon: Sprout,
    description: "Looking to nature for a greener, more sustainable world.",
    more: "I want to learn about bioremediation, waste treatment and how organisms can help protect our planet.",
  },
];
export const categories = [
  "All",
  "Academic Projects",
  "Biology",
  "Biotechnology",
  "Presentations",
  "Creative Projects",
] as const;
export const projects = [
  {
    id: "cells",
    title: "A Little World Inside a Cell",
    category: "Biology",
    tags: ["Biology", "Academic Projects"],
    description: "A beginner-friendly cell model exploring the structures that make life possible.",
    learned: "Cell organelles, their functions and how they work together.",
    concepts: "Cell structure · Model making",
    image: "botanical",
  },
  {
    id: "dna",
    title: "The Story of DNA",
    category: "Presentations",
    tags: ["Presentations", "Biotechnology"],
    description:
      "A sample classroom presentation introducing DNA, inheritance and the double helix.",
    learned: "Organizing scientific ideas and presenting them clearly.",
    concepts: "DNA · Genetics · Presentation skills",
    image: "journal",
  },
  {
    id: "journal",
    title: "My Botanical Science Journal",
    category: "Creative Projects",
    tags: ["Creative Projects", "Academic Projects"],
    description:
      "A sample illustrated notebook connecting observations of nature with biology concepts.",
    learned: "Careful observation, documentation and visual communication.",
    concepts: "Botany · Scientific documentation",
    image: "botanical",
  },
];
export function filterProjects(category: string) {
  return category === "All"
    ? projects
    : projects.filter((project) => project.tags.includes(category));
}
export function portfolioHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Ruhi's BioVerse` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Ruhi's BioVerse` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
