
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !import.meta.env.VITE_EMAILJS_SERVICE_ID ||
      !import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
      !import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    ) {
      setStatus("config-error");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.email,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const inputClasses =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-purple-500 focus:bg-white/[0.05]";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080b14] px-6 py-24 text-white md:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Let's Work <span className="text-purple-400">Together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Have a project in mind or looking for a developer?
            Feel free to reach out. I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-6 text-2xl font-semibold">
              Let's Connect
            </h3>

            <p className="mb-8 leading-relaxed text-gray-400">
              I'm open to React Developer, Frontend Developer,
              and Shopify Developer opportunities. Let's discuss
              how I can contribute to your team or project.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:sankhuachinmay9@gmail.com"
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-purple-500/40 hover:bg-purple-500/5"
              >
                <div className="rounded-lg bg-purple-500/10 p-3 text-purple-400">
                  <Mail size={22} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-white transition group-hover:text-purple-400">
                    sankhuachinmay9@gmail.com
                  </p>
                </div>

                <ArrowUpRight
                  className="ml-auto text-gray-500 transition group-hover:text-purple-400"
                  size={18}
                />
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="rounded-lg bg-purple-500/10 p-3 text-purple-400">
                  <MapPin size={22} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white">Odisha, India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
           <div className="mt-8">
  <p className="mb-4 text-sm text-gray-400">Find me on</p>

  <div className="flex gap-4">
    <a
      href="https://github.com/chinmaysankhua"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-purple-500/50 hover:bg-purple-500/10"
    >
      <img src="/github.svg" alt="GitHub" className="h-6 w-6" />
    </a>

    <a
      href="https://www.linkedin.com/in/chinmay-sankhua-39ab9a227/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-purple-500/50 hover:bg-purple-500/10"
    >
      <img src="/linkedin.svg" alt="LinkedIn" className="h-6 w-6" />
    </a>
  </div>
</div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputClasses}
                  required
                  minLength={2}
                  maxLength={100}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={inputClasses}
                  required
                  maxLength={150}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className={inputClasses}
                  required
                  maxLength={150}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows={5}
                  className={`${inputClasses} resize-none`}
                  required
                  minLength={10}
                  maxLength={3000}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 font-semibold text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  "Sending Message..."
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="text-center text-sm text-green-400">
                  Message sent successfully! I'll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p className="text-center text-sm text-red-400">
                  Failed to send message. Please try again.
                </p>
              )}

              {status === "config-error" && (
                <p className="text-center text-sm text-yellow-400">
                  EmailJS configuration is missing. Please configure your environment variables.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        <div className="mt-16 flex items-center justify-center gap-2 text-sm text-gray-500">
          <MessageCircle size={16} />
          <span>Thanks for visiting my portfolio.</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
