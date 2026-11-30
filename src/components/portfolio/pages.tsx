import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Sprout,
  Flower2,
  Dna,
  BookOpen,
  Heart,
  GraduationCap,
  Check,
  Plus,
  Minus,
  Award,
  UserRound,
  Mail,
  Linkedin,
  Instagram,
  Send,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import botanical from "@/assets/botanical-science.jpg";
import journal from "@/assets/science-journal.jpg";
import { interests, categories, filterProjects, contact } from "@/lib/portfolio";
import { Site, SectionHeading, PageIntro, ConnectBand } from "./site";

export function HomePage() {
  return (
    <Site>
      <section className="hero">
        <img
          className="hero-art"
          src={botanical}
          alt="Watercolor pink flowers, sage foliage, a DNA helix and laboratory glassware"
          width={1536}
          height={1024}
        />
        <div className="site-container hero-content">
          <div className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            Welcome to my BioVerse
          </div>
          <h1>
            Hi, I’m <em>Ruhi.</em>
            <span className="ml-2 inline-block text-4xl" aria-label="flower">
              🌸
            </span>
          </h1>
          <p className="mt-4 font-display text-[28px] italic leading-snug text-foreground">
            A curious mind exploring the
            <br />
            world of life and science.
          </p>
          <p className="hero-subtitle">
            First-Year Biotechnology Student <span className="mx-2">|</span> Science Enthusiast{" "}
            <span className="mx-2">|</span> Curious Learner
          </p>
          <p className="hero-description">
            Welcome to my little corner of the scientific world! I’m beginning my journey in
            biotechnology, exploring the fascinating connection between biology, technology, and
            innovation. I’m passionate about learning how science can help shape a better future.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link to="/journey">
                Explore My Journey <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">
                Let’s Connect <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="hero-note">
            <Sprout size={14} className="text-sage" />
            Just beginning. Always growing.
          </div>
        </div>
        <div className="hero-caption">Rooted in curiosity. Blooming in science.</div>
      </section>
      <div className="quote-band">
        <p>
          “Big discoveries begin with a little curiosity.”{" "}
          <span className="ml-2 text-base">🌱</span>
        </p>
      </div>
      <AboutSection preview />
      <section className="section section-tint">
        <div className="site-container">
          <div className="flex items-end justify-between gap-5">
            <SectionHeading
              eyebrow="The things that spark my curiosity"
              title="A world of possibilities."
            />
            <Button variant="link" asChild>
              <Link to="/interests">
                All interests <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <InterestCards limit={4} />
        </div>
      </section>
      <section className="section">
        <div className="site-container">
          <div className="flex items-end justify-between gap-5">
            <SectionHeading
              eyebrow="Learning by doing"
              title="Small steps. Meaningful discoveries."
            />
            <Button variant="link" asChild>
              <Link to="/projects">
                View projects <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <ProjectCards category="All" />
        </div>
      </section>
      <ConnectBand />
    </Site>
  );
}

function AboutSection({ preview = false }: { preview?: boolean }) {
  return (
    <section className="section">
      <div className="site-container about-grid">
        <div>
          <img
            src={journal}
            alt="A pink tulip, notebook and science glassware in soft daylight"
            loading="lazy"
            width={1200}
            height={800}
            className="journal-image"
          />
          <p className="image-note">A little science, a little wonder.</p>
        </div>
        <div>
          <SectionHeading
            eyebrow="A little about me"
            title="Rooted in curiosity. Growing with purpose."
          />
          <p className="body-copy">
            I’m Ruhi, a first-year B.Tech Biotechnology student, at the beginning of a journey that
            brings together my love for living things and my fascination with scientific discovery.
          </p>
          <p className="body-copy mt-4">
            From the smallest cells to the possibilities of biotechnology, I’m excited to understand
            how life works—and how we can use that knowledge to make a positive difference.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="pill">
              <Dna size={13} />
              Biotechnology student
            </span>
            <span className="pill">
              <BookOpen size={13} />
              Lifelong learner
            </span>
            <span className="pill">
              <Heart size={13} />
              Science & nature
            </span>
          </div>
          {preview && (
            <Button asChild variant="link" className="mt-5 px-0">
              <Link to="/about">
                A little more about me <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
export function AboutPage() {
  return (
    <Site>
      <PageIntro
        eyebrow="The person behind the curiosity"
        title="A little science. A little soul."
        description="I’m Ruhi—a first-year biotechnology student, a curious learner, and a work in progress in the best possible way."
      />
      <AboutSection />
      <section className="section section-tint">
        <div className="site-container">
          <SectionHeading eyebrow="My growing toolkit" title="Skills I’m nurturing." />
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-5 text-3xl">Personal & academic</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Communication",
                  "Teamwork",
                  "Creativity",
                  "Time Management",
                  "Presentation Skills",
                  "Critical Thinking",
                  "Curiosity and Learning",
                ].map((s) => (
                  <span className="pill" key={s}>
                    <Check size={13} />
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-3xl">Scientific & technical</h3>
              <p className="mb-5 text-xs text-muted-foreground">
                Beginner-level learning areas · to be updated as I grow
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "Basic Laboratory Knowledge",
                  "Scientific Documentation",
                  "Biology Fundamentals",
                  "Microsoft Office",
                  "Data Handling",
                  "Laboratory Safety",
                ].map((s) => (
                  <span className="pill" key={s}>
                    <Sprout size={13} />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="site-container">
          <SectionHeading
            eyebrow="More than a student"
            title="Beyond the Lab 🌷"
            description="Pages of my personal journal, ready for the little details that make me, me."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "My hobbies",
                icon: Flower2,
                text: "My favorite ways to spend a slow afternoon.",
              },
              {
                title: "Things that inspire me",
                icon: Sparkles,
                text: "The people, ideas and discoveries that spark my curiosity.",
              },
              {
                title: "My favorite books",
                icon: BookOpen,
                text: "A little bookshelf of stories and ideas I love.",
              },
              {
                title: "My favorite places",
                icon: MapPin,
                text: "Places that make me feel inspired and at home.",
              },
              {
                title: "My goals",
                icon: Sprout,
                text: "Learning, growing and finding my own path in science.",
              },
              {
                title: "Fun facts about me",
                icon: Heart,
                text: "The small, unexpected things that make me unique.",
              },
            ].map((item) => (
              <article className="petal-card" key={item.title}>
                <div className="icon-disc">
                  <item.icon size={21} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="mt-4 block text-[10px] text-primary">
                  Personal details coming soon
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="site-container">
          <SectionHeading
            eyebrow="Little moments, lasting memories"
            title="My gallery."
            description="A visual journal of science, nature and the moments in between."
          />
          <div className="gallery">
            <figure>
              <img
                src={journal}
                alt="Science journal and a pink tulip"
                loading="lazy"
                width={1200}
                height={800}
              />
              <figcaption>Science & nature · illustrative image</figcaption>
            </figure>
            <figure>
              <div className="portrait-slot">
                <UserRound size={48} strokeWidth={1} />
                <span className="text-xs">Ruhi’s photo coming soon</span>
              </div>
              <figcaption>A place for my personal photograph</figcaption>
            </figure>
            <figure>
              <img
                src={botanical}
                alt="Botanical biotechnology illustration"
                loading="lazy"
                width={1536}
                height={1024}
              />
              <figcaption>Biotechnology in bloom · illustration</figcaption>
            </figure>
            {["College life", "Workshops & academic activities"].map((s) => (
              <figure key={s}>
                <div className="certificate-slot">
                  <GraduationCap size={28} />
                  <span>{s}</span>
                  <span className="text-[10px]">Photos coming soon</span>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <ConnectBand />
    </Site>
  );
}

export function JourneyPage() {
  const steps = [
    [
      "My beginning",
      "Beginning my B.Tech Biotechnology journey",
      "A new chapter in life sciences, full of questions, possibilities and the excitement of learning.",
    ],
    [
      "Building foundations",
      "Exploring biology & biotechnology",
      "Getting to know cells, biological systems and the fundamental ideas behind biotechnology.",
    ],
    [
      "Growing every day",
      "Learning new scientific concepts",
      "Connecting classroom lessons, asking questions and developing a habit of thoughtful learning.",
    ],
    [
      "Learning together",
      "Participating in academic activities",
      "Looking forward to discussions, presentations and college learning opportunities.",
    ],
    [
      "Next on my list",
      "Exploring workshops & certifications",
      "Finding beginner-friendly workshops and courses that can expand my understanding.",
    ],
    [
      "Practice & progress",
      "Building knowledge and practical skills",
      "Developing careful observation, scientific documentation and laboratory safety awareness.",
    ],
    [
      "Looking ahead",
      "My future aspirations",
      "To grow academically and professionally, explore research opportunities in time, and discover where my curiosity can make a difference.",
    ],
  ];
  return (
    <Site>
      <PageIntro
        eyebrow="One step at a time"
        title="My academic journey."
        description="Not a finished story, but a beautiful beginning. Here’s the path I’m taking and the possibilities I’m looking toward."
      />
      <section className="section">
        <div className="site-container timeline">
          {steps.map((s, i) => (
            <article className="timeline-item" key={s[1]}>
              <span className="eyebrow">
                0{i + 1} / {s[0]}
              </span>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </article>
          ))}
        </div>
      </section>
      <ConnectBand />
    </Site>
  );
}
function InterestCards({ limit }: { limit?: number }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {interests.slice(0, limit).map((item) => (
        <article className="petal-card" key={item.name}>
          <div className="icon-disc">
            <item.icon size={24} strokeWidth={1.5} />
          </div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <Button
            className="mt-4 h-7 px-0 text-xs"
            variant="link"
            aria-expanded={expanded === item.name}
            onClick={() => setExpanded(expanded === item.name ? null : item.name)}
          >
            {expanded === item.name ? "Less" : "My curiosity"}
            {expanded === item.name ? <Minus /> : <Plus />}
          </Button>
          {expanded === item.name && (
            <p className="mt-3 border-t border-border pt-3">{item.more}</p>
          )}
        </article>
      ))}
    </div>
  );
}
export function InterestsPage() {
  return (
    <Site>
      <PageIntro
        eyebrow="An endlessly fascinating world"
        title="Where my curiosity takes me."
        description="From genes to greener futures, these are the areas of life science I’m excited to explore—not expertise I claim, but possibilities I’m drawn to."
      />
      <section className="section">
        <div className="site-container">
          <InterestCards />
        </div>
      </section>
      <ConnectBand />
    </Site>
  );
}
function ProjectCards({ category }: { category: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {filterProjects(category).map((p) => (
        <article className="petal-card project-card" key={p.id}>
          <img
            src={p.image === "journal" ? journal : botanical}
            alt={
              p.image === "journal"
                ? "Notebook with botanical science objects"
                : "Flowers and DNA illustration"
            }
            className="project-image"
            loading="lazy"
            width={1200}
            height={800}
          />
          <div className="p-6">
            <span className="sample-label">Sample project · {p.category}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <Button
              variant="link"
              className="mt-3 px-0"
              aria-expanded={selected === p.id}
              onClick={() => setSelected(selected === p.id ? null : p.id)}
            >
              {selected === p.id ? "Close details" : "Inside the project"}
              {selected === p.id ? <Minus /> : <ArrowUpRight />}
            </Button>
            {selected === p.id && (
              <div className="mt-3 border-t border-border pt-4">
                <h4 className="mb-1 text-xs font-semibold">What I would learn</h4>
                <p>{p.learned}</p>
                <h4 className="mb-1 mt-3 text-xs font-semibold">Concepts & tools</h4>
                <p>{p.concepts}</p>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
export function ProjectsPage() {
  const [category, setCategory] = useState("All");
  return (
    <Site>
      <PageIntro
        eyebrow="My learning notebook"
        title="Ideas taking their first shape."
        description="A space for academic projects, presentations and creative explorations. These sample ideas will be replaced with my own work as my journey unfolds."
      />
      <section className="section">
        <div className="site-container">
          <div className="mb-8 flex flex-wrap gap-2" aria-label="Project categories">
            {categories.map((c) => (
              <Button
                key={c}
                variant={category === c ? "default" : "outline"}
                size="sm"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
          <ProjectCards category={category} />
          <p className="mt-6 text-xs text-muted-foreground">
            All entries are beginner-level sample projects, not completed work or research
            experience.
          </p>
        </div>
      </section>
      <ConnectBand />
    </Site>
  );
}
export function AchievementsPage() {
  return (
    <Site>
      <PageIntro
        eyebrow="Room for future milestones"
        title="Every little step counts."
        description="My journey is just beginning. This space will grow with certificates, learning experiences and meaningful academic milestones."
      />
      <section className="section">
        <div className="site-container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Certifications",
            "Workshops",
            "Seminars",
            "Courses",
            "College Events",
            "Academic Achievements",
          ].map((title) => (
            <article className="petal-card" key={title}>
              <div className="certificate-slot">
                <Award size={30} strokeWidth={1} />
                <span>Certificate image coming soon</span>
              </div>
              <h3>{title}</h3>
              <p>
                A place for my future {title.toLowerCase()} and the things I learn along the way.
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-[10px] text-muted-foreground">
                <span>Date to be added</span>
                <span className="text-primary">Not yet added</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ConnectBand />
    </Site>
  );
}
export function ContactPage() {
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      `Your message hasn’t been sent yet. Email Ruhi directly at ${contact.email} and she’ll get back to you.`,
    );
  }
  return (
    <Site>
      <PageIntro
        eyebrow="A conversation can change everything"
        title="Let’s connect and grow together ✨"
        description="For a friendly hello, a shared interest in science, or an opportunity to learn—I’d love to connect."
      />
      <section className="section">
        <div className="site-container contact-grid">
          <div>
            <h2 className="text-4xl">
              Good things begin
              <br />
              with a hello.
            </h2>
            <p className="body-copy mt-5">
              I’m open to conversations about biotechnology, academic opportunities, creative ideas
              and learning together.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="icon-disc">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a
                    className="mt-1 block text-xs text-primary underline-offset-4 hover:underline"
                    href={`mailto:${contact.email}`}
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
              {[
                { icon: Linkedin, title: "LinkedIn", text: "Profile link coming soon" },
                { icon: Instagram, title: "Instagram", text: "Profile link coming soon" },
              ].map((s) => (
                <div className="flex items-center gap-4" key={s.title}>
                  <div className="icon-disc">
                    <s.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 font-display text-2xl italic text-sage">
              Here’s to new beginnings. 🌱
            </p>
          </div>
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="field-label" htmlFor="name">
                Your name
              </label>
              <input
                id="name"
                name="name"
                className="field"
                placeholder="What should I call you?"
                autoComplete="name"
                required
                maxLength={100}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="field"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="message">
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                className="field min-h-40 resize-y"
                placeholder="A hello, an idea, or something you’re curious about…"
                required
                maxLength={5000}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              This form doesn’t send messages yet. Email Ruhi directly at{" "}
              <a
                className="text-primary underline-offset-4 hover:underline"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
              .
            </p>
            <Button type="submit" size="lg">
              Let’s Connect <Send />
            </Button>
            {status && (
              <p
                role="status"
                className="rounded-md border border-border bg-sage-soft p-4 text-sm text-sage"
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </section>
    </Site>
  );
}
