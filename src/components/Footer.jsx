
import { ArrowUp, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080810] px-6 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <a
          href="#home"
          className="text-xl font-bold tracking-tight"
        >
          Chinmay<span className="text-purple-500">.</span>
        </a>

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Chinmay Sankhua. All rights reserved.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-purple-400"
        >
          Back to Top
          <ArrowUp size={16} />
        </a>
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-center gap-2 text-xs text-gray-600">
        <Code2 size={14} />
        Built with React, Tailwind CSS & Framer Motion
      </div>
    </footer>
  );
}
