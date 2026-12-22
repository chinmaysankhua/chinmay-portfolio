
import { motion } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080b14] px-6 py-24 text-white md:px-12"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-[140px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            <Sparkles size={16} />
            Available for opportunities
          </div>

          <p className="mb-3 text-lg text-gray-400">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Chinmay
            <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Sankhua
            </span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-gray-200 sm:text-2xl">
            React Developer & Shopify Developer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            I build responsive, modern web experiences using React
            and Shopify. Passionate about creating elegant interfaces,
            improving user experience, and turning ideas into reality.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            >
              View My Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 font-semibold text-gray-200 transition hover:border-purple-500/40 hover:text-purple-400"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* Scroll Indicator */}
          <a
            href="#about"
            className="mt-12 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-purple-400"
          >
            Explore my portfolio
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto flex w-full max-w-sm justify-center"
        >
          {/* Glow */}
          <div className="absolute inset-8 rounded-full bg-purple-600/20 blur-[90px]" />

          {/* Image Frame */}
          <div className="relative overflow-hidden rounded-[2rem] border border-purple-500/30 bg-gradient-to-br from-purple-500/20 to-indigo-500/10 p-2 shadow-2xl shadow-purple-900/30">
            <div className="overflow-hidden rounded-[1.6rem] bg-white">
              <img
                src="/profile.png"
                alt="Chinmay Sankhua - React and Shopify Developer"
                className="h-[420px] w-full object-cover object-top sm:h-[480px]"
              />
            </div>
          </div>

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-5 -left-4 rounded-2xl border border-white/10 bg-[#111827]/90 px-5 py-4 shadow-xl backdrop-blur-xl sm:-left-8"
          >
            <p className="text-sm text-gray-400">
              Experience
            </p>
            <p className="text-lg font-bold text-purple-400">
              Shopify & React
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
