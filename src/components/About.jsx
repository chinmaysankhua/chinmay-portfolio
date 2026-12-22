
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "React Hooks",
      "React Router",
      "Redux Toolkit",
    ],
  },
  {
    title: "Shopify Development",
    skills: [
      "Shopify Liquid",
      "Shopify Plus",
      "Metafields",
      "AJAX Cart",
      "Section Rendering",
      "Storefront API",
      "Dawn Theme",
      "App Integrations",
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "SQL",
      "Firebase Authentication",
      "Firebase Database",
    ],
  },
  {
    title: "Performance & Analytics",
    skills: [
      "SEO",
      "Performance Optimization",
      "Core Web Vitals",
      "Google Analytics",
      "Google Tag Manager",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Shopify CLI",
    ],
  },
];

const achievements = [
  {
    value: "10+",
    label: "Shopify Client Projects",
  },
  {
    value: "25%",
    label: "Storefront Load Time Improvement",
  },
  {
    value: "18%",
    label: "Bounce Rate Reduction",
  },
  {
    value: "30%",
    label: "Development Time Reduction",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#080810] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            About <span className="text-purple-400">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Frontend developer with professional Shopify experience
            and hands-on React development skills, passionate about
            building responsive, performant, and user-friendly
            digital experiences.
          </p>
        </motion.div>

        {/* Introduction */}
        <div className="grid gap-10 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-[#11111c] p-8 sm:p-10"
          >
            <h3 className="mb-6 text-2xl font-semibold">
              Who I Am
            </h3>

            <p className="mb-5 leading-8 text-gray-400">
              I'm Chinmay Sankhua, a React and frontend developer
              based in Bhubaneswar, Odisha. I enjoy transforming
              designs into clean, responsive, and interactive
              web interfaces with a strong focus on user experience
              and performance.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              I worked as an SDE-1 at Marmeto, where I developed
              and customized pixel-perfect Shopify storefronts
              for 10+ client projects. My work included modular
              theme sections, AJAX cart interactions, dynamic
              filters, app integrations, and storefront optimization.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              Alongside my professional Shopify experience,
              I've built React applications including an e-commerce
              storefront and admin panel, and an expense tracker.
              I have also learned Node.js, Express.js, and MongoDB
              and built small academic projects during college.
            </p>

            <p className="leading-8 text-gray-400">
              I'm continuously improving my React skills and
              exploring modern frontend technologies to build
              scalable and engaging web applications.
            </p>

            {/* Education */}
            <div className="mt-10 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-6">
              <p className="text-sm uppercase tracking-widest text-purple-400">
                Education
              </p>

              <h4 className="mt-3 text-lg font-semibold">
                B.Tech - Computer Science Engineering (AI)
              </h4>

              <p className="mt-2 text-gray-400">
                Gandhi Institute for Technology
              </p>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <span>2021 – 2025</span>
                <span>CGPA: 8.06</span>
              </div>
            </div>
          </motion.div>

          {/* Achievements and Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-6 text-2xl font-semibold">
              Professional <span className="text-purple-400">Highlights</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  className="rounded-2xl border border-white/10 bg-[#11111c] p-5 transition hover:border-purple-500/40"
                >
                  <h4 className="text-3xl font-bold text-purple-400">
                    {item.value}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <h3 className="mb-6 mt-12 text-2xl font-semibold">
              Technical <span className="text-purple-400">Skills</span>
            </h3>

            <p className="mb-8 leading-7 text-gray-400">
              Technologies and tools I've worked with through
              professional development, personal projects,
              and academic learning.
            </p>

            <div className="space-y-8">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-purple-400">
                    {group.title}
                  </h4>

                  <div className="flex flex-wrap gap-3">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-white/10 bg-[#11111c] px-4 py-3 text-sm text-gray-300 transition hover:-translate-y-1 hover:border-purple-500/50 hover:text-purple-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
