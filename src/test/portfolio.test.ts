import { describe, expect, it } from "vitest";
import { filterProjects, contact } from "@/lib/portfolio";

describe("Contact details", () => {
  it("publishes Ruhi’s own email address", () => {
    expect(contact.email).toBe("ruhipandey0511@gmail.com");
  });
});

describe("Project category filters", () => {
  it("includes all three beginner samples in All", () => {
    expect(filterProjects("All").map((p) => p.id)).toEqual(["cells", "dna", "journal"]);
  });
  it("limits Biology to the cell model", () => {
    expect(filterProjects("Biology").map((p) => p.id)).toEqual(["cells"]);
  });
  it("includes classroom work under Academic Projects", () => {
    expect(filterProjects("Academic Projects").map((p) => p.id)).toEqual(["cells", "journal"]);
  });
  it("limits Presentations and Biotechnology to the DNA sample", () => {
    expect(filterProjects("Presentations").map((p) => p.id)).toEqual(["dna"]);
    expect(filterProjects("Biotechnology").map((p) => p.id)).toEqual(["dna"]);
  });
  it("limits Creative Projects to the botanical journal", () => {
    expect(filterProjects("Creative Projects").map((p) => p.id)).toEqual(["journal"]);
  });
});
