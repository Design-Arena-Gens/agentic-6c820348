'use client';

import { FormEvent, ReactNode, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Clapperboard,
  Mail,
  MapPin,
  Palette,
  Phone,
  Play,
  Sparkles,
  Timer,
  Waves,
} from "lucide-react";

type Project = {
  title: string;
  client: string;
  description: string;
  image: string;
  tags: string[];
  videoUrl: string;
};

type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

type WorkflowStep = {
  title: string;
  description: string;
  icon: ReactNode;
};

const stats = [
  { label: "Years Shaping Stories", value: "12" },
  { label: "Projects Delivered", value: "280+" },
  { label: "Views Unlocked", value: "58M" },
];

const clients = [
  "Lumen Films",
  "Orbit Media",
  "NovaWear",
  "Apex Creative",
  "Horizon Labs",
  "Atlas Records",
];

const capabilities = [
  {
    title: "Launch-ready deliverables",
    description:
      "Frame.io-linked feedback, platform-specific exports, and QC across broadcast, web, and social formats.",
  },
  {
    title: "Creative partnership",
    description:
      "Available for on-set supervision, live edit sessions, and creative sprint weeks with distributed teams.",
  },
  {
    title: "Fast iteration",
    description:
      "Average two-day turnaround on revisions with live status dashboards and transparent milestone tracking.",
  },
];

const toolset = [
  "Adobe Premiere Pro",
  "DaVinci Resolve",
  "After Effects",
  "Cinema 4D (Foundations)",
  "Logic Pro",
];

const services = [
  {
    title: "Narrative Editing",
    description:
      "Find the emotional spine of your story with pacing and rhythm engineered to keep audiences captivated.",
    icon: <Clapperboard className="size-6 text-indigo-200" />,
  },
  {
    title: "Color & Finish",
    description:
      "Cinematic color journeys, texture sculpting, and finishing passes that make every frame feel intentional.",
    icon: <Palette className="size-6 text-indigo-200" />,
  },
  {
    title: "Sound Architecture",
    description:
      "Sound design layers, licensed music supervision, and mix polishing for immersive sonic landscapes.",
    icon: <Waves className="size-6 text-indigo-200" />,
  },
  {
    title: "Motion & Titles",
    description:
      "Bold kinetic type, animated infographics, and polished motion graphics tailored to your brand DNA.",
    icon: <Sparkles className="size-6 text-indigo-200" />,
  },
];

const workflow: WorkflowStep[] = [
  {
    title: "Discovery Session",
    description:
      "We unpack your campaign goals, brand voice, and audience triggers before a single clip reaches the timeline.",
    icon: <Camera className="size-5 text-indigo-200" />,
  },
  {
    title: "Story Architecture",
    description:
      "Scripts, selects, and structure boards designed collaboratively so every scene serves the strategy.",
    icon: <Clapperboard className="size-5 text-indigo-200" />,
  },
  {
    title: "Editorial Craft",
    description:
      "Iterative edits with shared review links, rapid turnaround, and version tracking built into the workflow.",
    icon: <Timer className="size-5 text-indigo-200" />,
  },
  {
    title: "Delivery & Amplify",
    description:
      "Multi-platform exports, social-first cut downs, and launch support to ensure your story travels far.",
    icon: <ArrowRight className="size-5 text-indigo-200" />,
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Jesse Liang",
    role: "Creative Director, NovaWear",
    quote:
      "Every launch video we ship with Mila performs above benchmark. She has an uncanny ability to find the emotional core of a brand story and make it binge-worthy.",
  },
  {
    name: "Riya Patel",
    role: "Head of Production, Atlas Records",
    quote:
      "We trust Mila with our flagship artists because she delivers breathtaking visuals and does it in record time without sacrificing nuance.",
  },
  {
    name: "Zack Moreno",
    role: "Founder, Horizon Labs",
    quote:
      "From investor decks to product launches, every asset feels like a premium film experience. Our engagement numbers have never looked better.",
  },
];

const projects: Project[] = [
  {
    title: "Pulse//Electric",
    client: "NovaWear",
    description:
      "High-voltage product launch blending macro product shots with lifestyle footage shot across three continents.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    tags: ["Launch", "Fashion Tech", "Social"],
    videoUrl: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
  },
  {
    title: "Night Drive",
    client: "Atlas Records",
    description:
      "Music video narrative weaving 8K neon cityscapes with intimate performance captured handheld on film.",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    tags: ["Music Video", "Narrative", "Color"],
    videoUrl: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
  },
  {
    title: "Orbit // Zero-G",
    client: "Orbit Media",
    description:
      "Campaign hero spot combining volumetric capture, 3D set extensions, and hyper-cut transitions for a DTC launch.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    tags: ["Commercial", "3D", "Launch"],
    videoUrl: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
  },
  {
    title: "Apex Run Club",
    client: "Apex Creative",
    description:
      "Docu-style mini-series following six athletes over eight weeks, cut into episodic social narratives.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    tags: ["Docu-Series", "Social", "Story"],
    videoUrl: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
  },
];

const contactMethods = [
  {
    label: "Email",
    value: "hello@milaframe.studio",
    icon: <Mail className="size-5 text-indigo-200" />,
    href: "mailto:hello@milaframe.studio",
  },
  {
    label: "Studio Line",
    value: "+1 (646) 555-0198",
    icon: <Phone className="size-5 text-indigo-200" />,
    href: "tel:+16465550198",
  },
  {
    label: "Brooklyn, NY",
    value: "Available for global productions",
    icon: <MapPin className="size-5 text-indigo-200" />,
  },
];

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl"
        initial={{ y: 40, scale: 0.95, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", damping: 18, stiffness: 160 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-video w-full bg-slate-900">
          <video
            src={project.videoUrl}
            className="size-full object-cover"
            controls
            autoPlay
            loop
            playsInline
          />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-sm font-medium text-white transition hover:bg-black/80"
          >
            Close
          </button>
        </div>
        <div className="space-y-4 p-8 text-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-sm text-slate-300">for {project.client}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-indigo-400/40 bg-indigo-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-indigo-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-200/90">{project.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

const badgeStyle =
  "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium uppercase tracking-[0.24em] text-slate-200";

export default function LandingPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const heroStats = useMemo(
    () =>
      stats.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-3xl font-semibold text-white">{item.value}</p>
          <p className="mt-2 text-sm text-slate-300">{item.label}</p>
        </div>
      )),
    []
  );

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const project = formData.get("project");
    const subject = `Project inquiry from ${name || "portfolio"}`;
    const body = `Name: ${name}\nEmail: ${email}\nProject: ${project}`;
    const params = new URLSearchParams({ subject, body });
    window.location.href = `mailto:hello@milaframe.studio?${params.toString()}`;
    event.currentTarget.reset();
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-48 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-indigo-500/30 blur-3xl"
          animate={{ opacity: [0.6, 0.3, 0.6], scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 left-10 h-48 w-48 rounded-full border border-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute right-24 top-24 h-16 w-16 rounded-xl border border-indigo-400/40"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-12 sm:px-10 lg:px-12">
        <header className="space-y-16 pt-8">
          <nav className="flex items-center justify-between text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-semibold text-white">
                M
              </span>
              <div>
                <p className="font-semibold text-white">Mila Frame</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Video Editor & Filmmaker
                </p>
              </div>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-400/60 bg-indigo-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-100 transition hover:bg-indigo-500/40 hover:text-white"
            >
              Book a Call
              <ArrowRight className="size-4" />
            </Link>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.5fr,1fr] lg:items-end">
            <div className="space-y-8">
              <span className={badgeStyle}>Premiere Pro + DaVinci Resolve + After Effects</span>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Cinematic editing for brands, artists, and founders ready to make their story unforgettable.
              </h1>
              <p className="max-w-2xl text-lg text-slate-300">
                I partner with creative teams to transform raw footage into immersive narratives—balancing cinematic polish with data-informed strategy to ship campaigns that convert.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setSelectedProject(projects[0])}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Watch Showreel <Play className="size-4" />
                </button>
                <a
                  href="https://cal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
                >
                  Schedule Discovery <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
            <div className="grid gap-4 text-slate-100 sm:grid-cols-3 lg:grid-cols-1">
              {heroStats}
            </div>
          </div>
        </header>

        <section className="space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Trusted by teams shipping bold creative</p>
          <div className="grid grid-cols-2 gap-4 text-sm font-semibold text-slate-300 sm:grid-cols-3 lg:grid-cols-6">
            {clients.map((client) => (
              <div
                key={client}
                className="flex h-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-center transition hover:border-white/30 hover:bg-white/10"
              >
                {client}
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-6">
            <span className={badgeStyle}>About Mila</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              A documentary-trained editor obsessed with brand storytelling
            </h2>
            <p className="text-sm text-slate-300">
              From festival documentaries to hyper-growth product launches, I craft edits that balance cinematic energy with data-backed strategy. I’m based in Brooklyn and collaborate remotely with teams across the globe.
            </p>
            <div className="space-y-4">
              {capabilities.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-8">
            <h3 className="text-lg font-semibold text-white">Toolchain & Formats</h3>
            <p className="text-sm text-slate-300">
              Fluent in multi-format workflows from RED, Alexa, and Sony FX pipelines through to TikTok-first vertical edits.
            </p>
            <ul className="grid gap-3 text-sm text-slate-200">
              {toolset.map((tool) => (
                <li key={tool} className="flex items-center gap-3">
                  <span className="inline-flex size-5 items-center justify-center rounded-full border border-indigo-400/60 bg-indigo-500/20 text-[10px] font-semibold text-indigo-100">
                    •
                  </span>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-4">
            <span className={badgeStyle}>Signature Services</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">From raw footage to cinematic launch assets</h2>
            <p className="max-w-2xl text-base text-slate-300">
              A full-stack editing pipeline built for agile marketing teams and artist releases. Seamlessly integrate your production assets and collaborate inside Notion, Frame.io, or Google Workspace.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:border-indigo-400/40 hover:bg-indigo-500/10"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl transition group-hover:bg-indigo-500/20" />
                <div className="flex size-12 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  {service.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-indigo-200">
                  Explore <ArrowRight className="size-3" />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-10" id="work">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className={badgeStyle}>Selected Work</span>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Stories edited for impact</h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Drag-and-drop deliverables with version notes in 24 hours. Each project includes launch-ready cut downs optimised for Reels, TikTok, and paid placements.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <motion.button
                key={project.title}
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left transition hover:border-indigo-400/40 hover:bg-indigo-500/10"
                whileHover={{ y: -4 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.5em] text-white">
                    <span>{project.client}</span>
                    <span className="inline-flex items-center gap-2">
                      Watch <Play className="size-3" />
                    </span>
                  </div>
                </div>
                <div className="space-y-3 p-6">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="text-sm text-slate-300">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="space-y-4">
            <span className={badgeStyle}>Workflow</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">A collaborative pipeline built for momentum</h2>
            <p className="max-w-2xl text-sm text-slate-300">
              Streamlined approvals, annotated review links, and delivery tailored to your distribution plan. Because great edits deserve frictionless launches.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {workflow.map((step, index) => (
              <div
                key={step.title}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <div className="absolute -right-16 -top-20 flex size-32 items-center justify-center rounded-full border border-white/10 text-6xl font-semibold text-white/10">
                  {index + 1}
                </div>
                <div className="flex size-12 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  {step.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-10" id="testimonials">
          <div className="space-y-4">
            <span className={badgeStyle}>Client Notes</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Partnerships that ship results</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-sm leading-relaxed text-slate-200/90">
                  “{testimonial.quote}”
                </p>
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr]" id="contact">
          <div className="space-y-6">
            <span className={badgeStyle}>Let’s Build</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Tell me about your next project</h2>
            <p className="max-w-xl text-sm text-slate-300">
              Share a quick overview, and I’ll deliver a tailored edit plan with timeline, deliverables, and investment details within 48 hours.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {contactMethods.map((method) => (
                <div
                  key={method.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/10">
                      {method.icon}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        {method.label}
                      </p>
                      {method.href ? (
                        <Link
                          href={method.href}
                          className="text-sm font-semibold text-white hover:text-indigo-200"
                        >
                          {method.value}
                        </Link>
                      ) : (
                        <p className="text-sm font-semibold text-white">
                          {method.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://cal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                Book Strategy Session <ArrowRight className="size-4" />
              </a>
              <Link
                href="mailto:hello@milaframe.studio"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Email Portfolio
              </Link>
            </div>
          </div>
          <form
            onSubmit={handleContactSubmit}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
          >
            <div className="space-y-6">
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400" htmlFor="name">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Ash Williams"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400/60 focus:bg-slate-900"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@brand.com"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400/60 focus:bg-slate-900"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400" htmlFor="project">
                  Project Notes
                </label>
                <textarea
                  id="project"
                  name="project"
                  rows={5}
                  required
                  placeholder="Launch video, 90-second hero, need cut-downs for paid and organic within 2 weeks..."
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400/60 focus:bg-slate-900"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Send Project Outline
                <ArrowRight className="size-4" />
              </button>
            </div>
          </form>
        </section>

        <footer className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-10 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Mila Frame Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#work" className="uppercase tracking-[0.3em] hover:text-white">
              Work
            </Link>
            <Link href="#testimonials" className="uppercase tracking-[0.3em] hover:text-white">
              Notes
            </Link>
            <Link href="#contact" className="uppercase tracking-[0.3em] hover:text-white">
              Contact
            </Link>
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
