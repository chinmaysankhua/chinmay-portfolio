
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
      console.error("Status:", error.status);
      console.error("Message:", error.text);
      setStatus("error");
    }
  };

  const inputClasses =
    "block w-full min-w-0 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-purple-500 focus:bg-white/[0.05] sm:text-base";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080b14] px-4 py-20 text-white sm:px-6 sm:py-24 md:px-12"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-indigo-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 sm:text-sm sm:tracking-[0.3em]">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Let's Work{" "}
            <span className="text-purple-400">Together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            Have a project in mind or looking for a developer?
            Feel free to reach out. I'd love to hear from you.
          </p>
        </motion.div>

        {/* Main Contact Grid */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <h3 className="mb-4 text-xl font-semibold sm:mb-6 sm:text-2xl">
              Let's Connect
            </h3>

            <p className="mb-7 text-sm leading-7 text-gray-400 sm:mb-8 sm:text-base sm:leading-relaxed">
              I'm open to React Developer, Frontend Developer,
              and Shopify Developer opportunities. Let's discuss
              how I can contribute to your team or project.
            </p>

            {/* Email Card */}
            <a
              href="mailto:sankhuachinmay9@gmail.com"
              className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-purple-500/40 hover:bg-purple-500/5 sm:gap-4 sm:p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 sm:h-12 sm:w-12">
                <Mail size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-400 sm:text-sm">
                  Email
                </p>

                <p className="mt-1 break-all text-sm leading-5 text-white transition group-hover:text-purple-400 sm:text-base sm:leading-6">
                  sankhuachinmay9@gmail.com
                </p>
              </div>

              <ArrowUpRight
                size={17}
                className="ml-1 shrink-0 text-gray-500 transition group-hover:text-purple-400"
              />
            </a>

            {/* Location Card */}
            <div className="mt-4 flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:gap-4 sm:p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 sm:h-12 sm:w-12">
                <MapPin size={21} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-gray-400 sm:text-sm">
                  Location
                </p>

                <p className="mt-1 text-sm text-white sm:text-base">
                  Odisha, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 sm:mt-10">
              <p className="mb-4 text-sm text-gray-400">
                Find me on
              </p>

              <div className="flex gap-3 sm:gap-4">
                <a
                  href="https://github.com/chinmaysankhua"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-purple-500/50 hover:bg-purple-500/10"
                >
                  <img
                    src="/github.svg"
                    alt="GitHub"
                    className="h-6 w-6"
                  />
                </a>

                <a
                  href="https://www.linkedin.com/in/chinmay-sankhua-39ab9a227/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-purple-500/50 hover:bg-purple-500/10"
                >
                  <img
                    src="/linkedin.svg"
                    alt="LinkedIn"
                    className="h-6 w-6"
                  />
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
            className="min-w-0 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6 md:p-7 lg:p-8"
          >
            <form
              onSubmit={handleSubmit}
              className="flex min-w-0 flex-col gap-5"
            >
              {/* Name */}
              <div className="min-w-0">
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm text-gray-300"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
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

              {/* Email */}
              <div className="min-w-0">
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm text-gray-300"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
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

              {/* Subject */}
              <div className="min-w-0">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm text-gray-300"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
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

              {/* Message */}
              <div className="min-w-0">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm text-gray-300"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows={5}
                  className={`${inputClasses} resize-y`}
                  required
                  minLength={10}
                  maxLength={3000}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-base"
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

              {/* Form Status */}
              {status === "success" && (
                <p className="break-words text-center text-sm text-green-400">
                  Message sent successfully! I'll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p className="break-words text-center text-sm text-red-400">
                  Failed to send message. Please try again.
                </p>
              )}

              {status === "config-error" && (
                <p className="break-words text-center text-sm text-yellow-400">
                  EmailJS configuration is missing. Please configure your environment variables.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 flex items-center justify-center gap-2 text-center text-xs text-gray-500 sm:mt-16 sm:text-sm">
          <MessageCircle size={16} className="shrink-0" />
          <span>Thanks for visiting my portfolio.</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
