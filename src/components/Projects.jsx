
import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    title: "Chinmay Store",
    subtitle: "E-Commerce Storefront & Admin Panel",
    category: "React Project",
    description:
      "Built a responsive React e-commerce storefront and separate admin panel with Firebase-backed product and order data, authentication, shopping cart, checkout, and product management.",
    tech: ["React", "Vite", "Tailwind CSS", "Redux Toolkit", "Firebase"],
    number: "01",
    icon: "🛍️",
    gradient: "from-purple-600/30 to-indigo-600/20",
    live: "https://chinmay-store-user.web.app/",
    github: "https://github.com/chinmaysankhua/chinmay-store",
  },
  {
    title: "Expense Tracker",
    subtitle: "Personal Expense Management",
    category: "React Project",
    description:
      "Developed a React-based expense tracking application with a dashboard-focused interface and JavaScript logic to manage and present expense information.",
    tech: ["React", "JavaScript", "CSS", "Firebase"],
    number: "02",
    icon: "💰",
    gradient: "from-emerald-600/30 to-teal-600/20",
    live: "https://expense-tracker-react-e7dd3.web.app/dashboard",
    github: null,
  },
  {
    title: "Nuvrah Home",
    subtitle: "Full Shopify Store Development",
    category: "Professional Experience",
    description:
      "Delivered a full Shopify build with 170+ metafields to dynamically manage category-specific product specifications across products using unique keys and values.",
    tech: ["Shopify", "Liquid", "Metafields", "JavaScript", "CSS"],
    number: "03",
    icon: "🏡",
    gradient: "from-amber-600/30 to-orange-600/20",
    live: "https://nuvrahhome.com/",
    github: null,
  },
  {
    title: "Lamar World",
    subtitle: "Full Shopify Store Development",
    category: "Professional Experience",
    description:
      "Completed a full Shopify build with WhatsApp, cart upsell, and free shipping bar integrations to improve customer engagement and conversion opportunities.",
    tech: ["Shopify", "Liquid", "JavaScript", "App Integrations"],
    number: "04",
    icon: "🛒",
    gradient: "from-blue-600/30 to-cyan-600/20",
    live: "https://lamarworld.co/",
    github: null,
  },
  {
    title: "American Tourister",
    subtitle: "Custom Landing Page",
    category: "Professional Experience",
    description:
      "Collaborated with design and marketing teams to deliver conversion-focused, pixel-perfect user interfaces for a responsive e-commerce storefront.",
    tech: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
    number: "05",
    icon: "🧳",
    gradient: "from-red-600/30 to-orange-600/20",
    live: "https://americantourister.in/pages/smurf-landing-page",
    github: null,
  },
  {
    title: "Athletic Cosmetic",
    subtitle: "Custom PLPs & Mega Menus",
    category: "Professional Experience",
    description:
      "Implemented pixel-perfect custom product listing pages and mega menus, matching designs precisely while ensuring responsive and performant storefront UI.",
    tech: ["Shopify", "Liquid", "JavaScript", "CSS", "Responsive UI"],
    number: "06",
    icon: "✨",
    gradient: "from-pink-600/30 to-rose-600/20",
    live: "https://athleticcosmetic.com/collections/shop",
    github: null,
  },
  {
    title: "Measure & Made",
    subtitle: "E-Commerce Storefront",
    category: "Professional Experience",
    description:
      "Shopify storefront project showcasing my professional experience with responsive e-commerce interfaces and storefront customization.",
    tech: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
    number: "07",
    icon: "📐",
    gradient: "from-violet-600/30 to-fuchsia-600/20",
    live: "https://www.measureandmade.com/",
    github: null,
  },
];

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11111c] transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-[0_15px_40px_rgba(139,92,246,0.10)]"
    >
      {/* Compact Project Preview */}
      <div
        className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
      >
        <div className="absolute inset-0 bg-[#080810]/50" />

        <span className="absolute left-4 top-4 text-xs tracking-widest text-gray-400">
          PROJECT / {project.number}
        </span>

        <div className="relative flex flex-col items-center gap-2 transition duration-300 group-hover:scale-105">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-3xl shadow-xl backdrop-blur-xl">
            {project.icon}
          </div>

          <h3 className="text-lg font-bold text-white">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-3 w-fit rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-[11px] font-medium text-purple-300">
          {project.category}
        </span>

        <h3 className="text-xl font-bold text-white transition group-hover:text-purple-400">
          {project.title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-gray-400 transition hover:border-purple-500/30 hover:text-purple-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="mt-auto flex flex-wrap gap-3 border-t border-white/10 pt-5 mt-6">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-purple-500"
            >
              Live Website
              <ExternalLink size={14} />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-xs font-medium text-gray-300 transition hover:border-purple-500/50 hover:text-purple-400"
            >
              GitHub
              <Code2 size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#080810] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            My Work
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Featured <span className="text-purple-400">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            A selection of React applications and professional
            Shopify projects showcasing my frontend development,
            e-commerce customization, and responsive UI skills.
          </p>
        </motion.div>

        {/* Responsive Project Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
