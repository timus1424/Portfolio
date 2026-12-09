import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Grid2x2,
  Layers,
  X,
} from "lucide-react";

interface Project {
  title: string;
  description: string;
  techStack: string[];
  status: string;
  role: string;
  links: {
    github?: string;
    demo?: string;
    caseStudy?: string;
  };
  thumbnail: string;
  palette: [string, string, string, string, string];
  details: {
    overview: string;
    features: string[];
    challenges: string[];
    learned: string[];
  };
}

// MANUALLY EDITABLE PROJECT DATA
// To add a new project: duplicate an object below and replace all fields
const PROJECTS: Project[] = [
  {
    title: "PartyPal AI – Event Planning Platform",
    description:
      "AI-assisted event planning platform built for the Devopia Hackathon to simplify party and event management workflows.",
    techStack: ["HTML", "Python", "SQL", "Figma", "AI Workflow"],
    status: "Hackathon Build",
    role: "Research, UI/UX & Workflow Design",
    links: {
      github: "https://github.com/timus1424/party-pal-ai-website-64",
      demo: "https://party-pal-ai-website-64.lovable.app",
    },
    thumbnail:
      "https://raw.githubusercontent.com/timus1424/thumbnails/main/party_pal.png",
    palette: ["#171311", "#2D211D", "#F7EFE5", "#F28B55", "#D84C85"],
    details: {
      overview:
        "Developed during Devopia, a Dell-supported hackathon involving 120+ participants and 32 competing teams. The platform focused on improving event coordination and planning through AI-assisted workflows, usability-focused design, and streamlined user interaction.",
      features: [
        "AI-assisted event planning workflow",
        "User-focused event management interface",
        "Structured planning and coordination system",
        "Responsive and minimal UI design",
      ],
      challenges: [
        "Managing feature prioritization within hackathon deadlines",
        "Designing intuitive workflows for multiple event-planning scenarios",
        "Balancing usability with rapid prototyping constraints",
      ],
      learned: [
        "Learned rapid AI-assisted prototyping and workflow structuring",
        "Improved prompt engineering through iterative design refinement",
        "Understood the importance of usability-focused interface planning",
        "Experienced collaborative product development under time constraints",
      ],
    },
  },
  {
    title: "Face Recognition Attendance Tracker",
    description:
      "AI-assisted attendance management system designed to automate student attendance tracking through facial recognition workflows.",
    techStack: ["Python", "OpenCV", "Figma", "AI Workflow", "HTML"],
    status: "Hackathon Build",
    role: "Frontend, Workflow Design & Research",
    links: {
      github: "https://github.com/timus1424/FaceAttendanceTracker",
      demo: "https://pair-proto-76924666.figma.site/",
    },
    thumbnail:
      "https://raw.githubusercontent.com/timus1424/FaceAttendanceTracker/main/Face%20Recognition%20Attendance%20Tracker/Face_Attendance.png",
    palette: ["#0B1715", "#17332D", "#F1F0E7", "#70B7A0", "#D6C79C"],
    details: {
      overview:
        "Developed during a hackathon organized by SIGIL (Special Interest Group and Industry Liaison), a constituent body under ACCESS (All Core Computer Engineering Student Society). The project focused on improving attendance management through AI-assisted workflows, facial recognition concepts, and usability-focused system design.",
      features: [
        "Face recognition-based attendance workflow",
        "Automated attendance tracking interface",
        "Achievement and gamification system",
        "Clean and responsive UI structure",
        "AI-assisted workflow prototyping and iteration",
      ],
      challenges: [
        "Designing scalable attendance workflows within limited hackathon time",
        "Structuring intuitive user interaction for attendance management",
        "Balancing feature implementation with usability and responsiveness",
      ],
      learned: [
        "Learned practical AI-assisted prototyping and iterative workflow refinement",
        "Improved understanding of prompt structuring for better design and development outputs",
        "Explored gamification techniques to improve user engagement",
        "Understood the importance of user-focused interface and workflow design",
      ],
    },
  },
  {
    title: "FinanceTracker – Personal Finance Management System",
    description:
      "AI-assisted personal finance tracking prototype focused on budgeting, expense organization, and gamified financial habits.",
    techStack: ["Figma", "HTML", "Supabase", "AI Workflow", "UI/UX"],
    status: "Prototype",
    role: "Product Design, Workflow Structuring & UI/UX",
    links: {
      demo: "https://circus-north-87402779.figma.site/",
    },
    thumbnail:
      "https://raw.githubusercontent.com/timus1424/thumbnails/main/1778977566782.jpeg",
    palette: ["#100F0C", "#242117", "#F2EBD5", "#C69A4B", "#6F8C69"],
    details: {
      overview:
        "Designed as a personal finance tracking prototype inspired by modern budgeting applications like TrackWallet. The project explored AI-assisted workflows, gamification concepts, and usability-focused financial management systems while experimenting with scalable UI structuring and smart productivity features.",
      features: [
        "Expense and budget tracking workflows",
        "Achievement and gamification system inspired by Duolingo",
        "Voice-based expense input system",
        "Tax helper for tracking taxable expenses",
        "AI-assisted budget coach chatbot concept",
        "Responsive and minimal finance dashboard UI",
      ],
      challenges: [
        "Structuring scalable finance workflows while maintaining usability",
        "Understanding backend integration limitations with Supabase",
        "Designing engaging gamification systems without cluttering the interface",
      ],
    learned: [
      "Improved prompt engineering through structured AI-assisted development workflows",
      "Learned how prompt clarity and wording significantly affect AI-generated outputs",
      "Explored gamification techniques to improve user engagement and retention",
      "Understood the challenges involved in backend integration and scalable system planning",
    ],
  },
},
  {
    title: "VeriSight – AI Gesture & Accessibility Web App",
    description:
      "AI-powered real-time webcam gesture recognition and TalkBack accessibility web app built to explore multimodal interaction for visually impaired users.",
    techStack: ["React", "MediaPipe", "Computer Vision", "NLP", "AI Workflow"],
    status: "Experimental Build",
    role: "Creator, Frontend & AI Pipeline",
    links: {
      demo: "https://pace-name-19829998.figma.site",
    },
    thumbnail:
      "https://media.licdn.com/dms/image/v2/D5622AQFIfdN-yPEWLg/feedshare-shrink_800/B56Z5vyvcFHwAg-/0/1779992033827?e=2147483647&v=beta&t=Nt0HtofM6zZnLbSriWt5xy5wa9d9AVlfvpJzg50QmOY",
    palette: ["#090D14", "#151E2E", "#F1F5F9", "#38BDF8", "#64748B"],
    details: {
      overview:
        "Built as a summer exploration into how AI, computer vision, NLP, and accessibility can work together in a real-time browser environment—aiming toward real-time object identification and spoken feedback for visually impaired users.",
      features: [
        "Real-time webcam gesture detection (Peace Sign, Thumbs Up/Down, Closed Fist, Open Palm)",
        "Voice and TalkBack audio feedback responses",
        "Browser-based AI conversation interface",
        "Simplified, feature-by-feature multimodal pipeline",
      ],
      challenges: [
        "Resolving multi-hand recognition crashes and gesture overlap",
        "Stabilizing MediaPipe camera pipelines and UI rendering bugs",
        "Avoiding over-engineered AI prompts that broke the architecture",
      ],
      learned: [
        "Learned frontend architecture and browser media APIs for real-time CV",
        "Understood why simplifying architecture early prevents AI pipeline collapse",
        "Gained hands-on experience debugging multimodal AI and gesture systems",
      ],
    },
  },
  {
    title: "AWS Cloud & DevOps Infrastructure Lab",
    description:
      "Four-week hands-on cloud engineering internship covering 13 AWS tasks across networking, IAM, CloudFormation, and automated infrastructure workflows.",
    techStack: ["AWS", "CloudFormation", "IAM", "YAML", "DevOps"],
    status: "Internship Build",
    role: "Cloud & DevOps Intern",
    links: {
      github: "https://github.com/timus1424/aws-internship",
    },
    thumbnail:
      "https://media.licdn.com/dms/image/v2/D4D22AQF2mj86K8K3BQ/feedshare-shrink_1280/B4DZ.h5LgSKgAM-/0/1785127549457?e=2147483647&v=beta&t=em2ohOaAKgmSUsOAxwZfPCxWxaGELs9fK-Bzi0CmLNY",
    palette: ["#0A0D12", "#161C26", "#F8FAFC", "#94A3B8", "#38BDF8"],
    details: {
      overview:
        "Completed 13 hands-on AWS tasks during a four-week Code More internship, documented in a 54-directory, 168-file repository containing architecture notes, diagrams, scripts, CloudFormation templates, and cleanup checklists.",
      features: [
        "13 structured AWS infrastructure and networking labs",
        "CloudFormation templates in YAML and JSON",
        "IAM Role, Security Group, and Target Group configurations",
        "Comprehensive debugging logs, diagrams, and resource cleanup checklists",
      ],
      challenges: [
        "Debugging subtle SSH connectivity and VPC networking misconfigurations",
        "Configuring least-privilege IAM Roles and Security/Target Groups",
        "Writing thorough, reproducible documentation alongside implementation",
      ],
      learned: [
        "Automation only saves time after you understand the manual process",
        "Cloud engineering is about how services connect into secure, scalable systems",
        "Systematic debugging and clean documentation accelerate infrastructure work",
      ],
    },
  },
];

interface TunnelSlot {
  id: string;
  projectIndex: number;
  ringIndex: number;
  angleDeg: number;
  radius: number;
  baseZ: number;
}

const TUNNEL_RINGS = [-160, -560, -960, -1360, -1760];

export function Projects() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<"tunnel" | "grid">("tunnel");
  const [isDesktop, setIsDesktop] = useState(true);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [diveDepth, setDiveDepth] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => setDiveDepth(v));
    return () => unsub();
  }, [scrollYProgress]);

  // Populate 12 spiraled cards across 4 depth rings for the Undertow 3D tunnel
  const tunnelSlots: TunnelSlot[] = useMemo(() => {
    const slots: TunnelSlot[] = [];
    const totalRings = 4;
    const cardsPerRing = 3;
    for (let r = 0; r < totalRings; r++) {
      for (let c = 0; c < cardsPerRing; c++) {
        const projectIndex = (r * cardsPerRing + c) % PROJECTS.length;
        const angleDeg = c * (360 / cardsPerRing) + r * 38 - 90;
        slots.push({
          id: `ring-${r}-card-${c}`,
          projectIndex,
          ringIndex: r,
          angleDeg,
          radius: 390,
          baseZ: -120 - r * 430,
        });
      }
    }
    return slots;
  }, []);

  const showTunnel = viewMode === "tunnel" && isDesktop && !reducedMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!showTunnel) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 9 });
  };

  return (
    <section id="projects" className="relative bg-background">
      {showTunnel ? (
        <div ref={stageRef} className="tunnel-stage min-h-[240vh]">
          <div
            className="tunnel-viewport sticky top-0 h-[100svh] w-full overflow-hidden"
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          >
            {/* Top HUD Bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto flex max-w-7xl items-center justify-between px-6 pt-24 md:px-12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Selected Systems &amp; Prototypes
                </p>
                <p className="mt-1 font-mono text-[11px] text-accent">
                  DEPTH {String(Math.min(PROJECTS.length, Math.floor(diveDepth * PROJECTS.length) + 1)).padStart(2, "0")} // {String(PROJECTS.length).padStart(2, "0")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs uppercase tracking-[0.16em] text-foreground backdrop-blur-md transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Grid2x2 size={14} />
                Grid View
              </button>
            </div>

            {/* 3D Tunnel World */}
            <motion.div
              className="tunnel-world"
              style={{
                rotateX: tilt.x,
                rotateY: tilt.y,
                transition: "transform 250ms ease-out",
              }}
            >
              {/* Concentric Silver Wireframe Tunnel Rings */}
              {TUNNEL_RINGS.map((ringZ, idx) => (
                <div
                  key={ringZ}
                  className="tunnel-ring"
                  style={{
                    transform: `translate3d(-50%, -50%, ${ringZ + diveDepth * 1450}px)`,
                    opacity: Math.max(0.08, 0.45 - idx * 0.07),
                  }}
                />
              ))}

              {/* Spiraled 3D Project Cards */}
              {tunnelSlots.map((slot) => {
                const project = PROJECTS[slot.projectIndex];
                const rad = (slot.angleDeg * Math.PI) / 180;
                const xOffset = Math.cos(rad) * slot.radius;
                const yOffset = Math.sin(rad) * (slot.radius * 0.68);
                const currentZ = slot.baseZ + diveDepth * 1450;
                // Fade out smoothly if it passes behind camera or is very far
                const opacity =
                  currentZ > 240
                    ? Math.max(0, 1 - (currentZ - 240) / 220)
                    : currentZ < -1450
                      ? Math.max(0.15, 1 - (-1450 - currentZ) / 600)
                      : 1;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSelectedProject(slot.projectIndex)}
                    className="tunnel-card group text-left focus:outline-none"
                    style={{
                      opacity,
                      pointerEvents: currentZ > 320 || opacity < 0.15 ? "none" : "auto",
                      transform: `translate3d(calc(-50% + ${xOffset}px), calc(-50% + ${yOffset}px), ${currentZ}px) rotateZ(${slot.angleDeg * 0.04}deg)`,
                    }}
                  >
                    <div className="overflow-hidden rounded-xl border border-white/12 bg-card/90 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 group-hover:scale-[1.04] group-hover:border-accent/60 group-hover:shadow-[0_0_40px_rgba(226,232,240,0.16)]">
                      <div className="relative aspect-video w-full overflow-hidden bg-secondary">
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent" />
                        <span className="absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-accent backdrop-blur-sm">
                          {project.status}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="line-clamp-1 text-sm font-medium text-foreground group-hover:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                          {project.role}
                        </p>
                        <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5 text-[10px] uppercase tracking-[0.16em] text-accent">
                          <span>Inspect Build</span>
                          <ArrowUpRight
                            size={13}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </motion.div>

            {/* Undertow Centerpiece Typography */}
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
              <div className="rounded-full border border-white/10 bg-black/45 px-4 py-1 text-[10px] uppercase tracking-[0.26em] text-accent backdrop-blur-md">
                3D Project Tunnel
              </div>
              <h2 className="mt-4 bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-5xl font-medium tracking-tight text-transparent md:text-7xl">
                Selected Work
              </h2>
              <p className="mt-3 max-w-md text-xs uppercase tracking-[0.2em] text-muted-foreground md:text-sm">
                Scroll to dive · Click any frame to inspect
              </p>

              {/* Quick Project Selector Pills */}
              <div className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-2">
                {PROJECTS.map((project, idx) => (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => setSelectedProject(idx)}
                    className="rounded-full border border-white/12 bg-card/75 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur-md transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    {String(idx + 1).padStart(2, "0")}. {project.title.split("–")[0].trim()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Balanced Grid Fallback (Mobile / Reduced Motion / Grid Toggle) */
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-accent">
                Selected Work
              </p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Projects
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Hackathon builds, research-driven systems, and experimental prototypes focused on usability and AI-assisted workflows.
              </p>
            </div>
            {isDesktop && !reducedMotion && (
              <button
                type="button"
                onClick={() => setViewMode("tunnel")}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Layers size={14} />
                3D Tunnel View
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="aspect-video w-full overflow-hidden bg-secondary">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-accent/30 px-2 py-0.5 text-xs text-accent">
                      {project.status}
                    </span>
                    <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
                      {project.role}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-medium text-foreground">
                    {project.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border/50 px-2 py-0.5 text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center gap-4 border-t border-border/50 pt-4">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-accent"
                      >
                        <Github size={14} /> Code
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-accent"
                      >
                        <ExternalLink size={14} /> Demo
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(index)}
                      className="ml-auto text-xs font-medium uppercase tracking-[0.12em] text-accent hover:text-white"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B0C10] p-6 shadow-2xl md:p-8"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition-colors hover:text-white"
              >
                <X size={16} />
              </button>

              {(() => {
                const project = PROJECTS[selectedProject];
                return (
                  <>
                    <div className="mb-6 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-secondary">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-accent/35 px-3 py-0.5 text-xs text-accent">
                        {project.status}
                      </span>
                      <span className="rounded-full border border-border px-3 py-0.5 text-xs text-muted-foreground">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold text-white md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.details.overview}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      {project.palette.map((color, colorIndex) => (
                        <span
                          key={color}
                          title={`${["Background", "Surface", "Text", "Accent", "Accent 2"][colorIndex]} ${color}`}
                          className="h-5 w-5 rounded-full border border-white/15"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                      <span className="ml-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Color study
                      </span>
                    </div>

                    <div className="mt-7 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                      <div>
                        <h4 className="mb-2 text-xs uppercase tracking-[0.16em] text-accent">
                          Key Features
                        </h4>
                        <ul className="space-y-1.5 text-sm text-muted-foreground">
                          {project.details.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="mb-2 text-xs uppercase tracking-[0.16em] text-accent">
                          Challenges &amp; Learnings
                        </h4>
                        <ul className="space-y-1.5 text-sm text-muted-foreground">
                          {project.details.learned.map((l) => (
                            <li key={l} className="flex items-start gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                              <span>{l}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
                        >
                          <Github size={14} /> View Code
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#070709] transition-transform hover:-translate-y-0.5"
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      )}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
