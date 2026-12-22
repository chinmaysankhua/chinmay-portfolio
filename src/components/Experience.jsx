
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  TrendingUp,
  Gauge,
  Layers,
  ShoppingCart,
  Code2,
} from "lucide-react";

const achievements = [
  {
    icon: Code2,
    title: "10+ Shopify Client Projects",
    description:
      "Developed and customized pixel-perfect Shopify themes using Liquid, HTML, CSS, and JavaScript.",
  },
  {
    icon: Gauge,
    title: "25% Faster Storefront Load Time",
    description:
      "Improved storefront performance and Core Web Vitals through frontend optimization.",
  },
  {
    icon: TrendingUp,
    title: "18% Bounce Rate Reduction",
    description:
      "Contributed to improved user experience and reduced storefront bounce rates.",
  },
  {
    icon: Layers,
    title: "30% Development Time Reduction",
    description:
      "Built modular, schema-driven Shopify sections using metafields and reusable components.",
  },
  {
    icon: ShoppingCart,
    title: "Advanced Storefront Features",
    description:
      "Implemented AJAX cart interactions, dynamic filters, Section Rendering, and third-party app integrations.",
  },
  {
    icon: Code2,
    title: "Reusable Dawn Theme Components",
    description:
      "Customized Dawn theme components using Liquid and JSON templates for flexible storefront management.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#080810] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Career Journey
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Professional <span className="text-purple-400">Experience</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            My professional journey in frontend development,
            Shopify customization, and building responsive
            e-commerce experiences.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-purple-500 via-indigo-500/40 to-transparent sm:left-8" />

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-14 sm:pl-20"
          >
            {/* Timeline Marker */}
            <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/40 bg-[#11111c] text-purple-400 sm:left-3">
              <BriefcaseBusiness size={18} />
            </div>

            {/* Experience Card */}
            <div className="rounded-3xl border border-white/10 bg-[#11111c] p-7 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-purple-400">
                    February 2025 – December 2025
                  </p>

                  <h3 className="mt-3 text-2xl font-bold">
                    SDE-1
                  </h3>

                  <p className="mt-1 text-lg text-gray-400">
                    Marmeto
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Bhubaneswar, Odisha
                  </p>
                </div>

                <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-medium text-purple-300">
                  Shopify Development
                </span>
              </div>

              <div className="my-8 h-px bg-white/10" />

              <h4 className="mb-6 text-lg font-semibold">
                Key Contributions & Achievements
              </h4>

              <div className="grid gap-5 sm:grid-cols-2">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;

                  return (
                    <motion.div
                      key={achievement.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.08,
                      }}
                      className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition hover:border-purple-500/30"
                    >
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                        <Icon size={20} />
                      </div>

                      <h5 className="text-sm font-semibold text-white">
                        {achievement.title}
                      </h5>

                      <p className="mt-3 text-sm leading-6 text-gray-400">
                        {achievement.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Tech Stack */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Technologies Used
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Shopify Liquid",
                    "JavaScript ES6+",
                    "HTML5",
                    "CSS3",
                    "Shopify Plus",
                    "AJAX API",
                    "Section Rendering",
                    "Metafields",
                    "Dawn Theme",
                    "Google Analytics",
                    "Google Tag Manager",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
