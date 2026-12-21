import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FiMail,
  FiMapPin,
  FiArrowUpRight,
  FiSend,
  FiMessageCircle,
  FiCheckCircle,
  FiPhone,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        formData,
      );

      if (response.data.emailSent) {
        toast.success("Message sent successfully!");
      } else {
        toast.success(
          "Message received! Email notification is temporarily unavailable.",
        );
      }

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );

      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F5F5F0] px-5 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#A4AEA8]/20 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#C6A96B]/15 blur-[130px]" />

      {/* Background Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#17231C 1px, transparent 1px), linear-gradient(90deg, #17231C 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center lg:mb-20">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-[1px] w-12 bg-[#C6A96B]" />

            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#947744]">
              Let's Connect
            </span>

            <span className="h-[1px] w-12 bg-[#C6A96B]" />
          </div>

          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#A4AEA8]">
            Have something in mind?
          </p>

          <h2 className="text-5xl font-semibold tracking-tight text-[#17231C] sm:text-6xl lg:text-7xl">
            Get in
            <span className="font-serif italic font-normal text-[#B29459]">
              {" "}
              Touch.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#69766F] sm:text-base">
            Have a project in mind, a question, or an opportunity? I'd love to
            hear from you. Let's create something meaningful together.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#C6A96B]/50" />
            <span className="h-2 w-2 rotate-45 border border-[#C6A96B]" />
            <span className="h-[1px] w-10 bg-[#C6A96B]/50" />
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid items-stretch gap-7 lg:grid-cols-12">
          {/* LEFT INFORMATION PANEL */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#17231C] p-8 text-[#F5F5F0] shadow-[0_20px_60px_rgba(23,35,28,0.15)] sm:p-10 lg:col-span-5">
            {/* Decorative Circles */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#C6A96B]/20" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#C6A96B]/15" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#78947F]/20 blur-[80px]" />

            <div className="relative z-10">
              {/* Availability */}
              <div className="inline-flex items-center gap-3 rounded-full border border-[#C6A96B]/30 bg-white/[0.04] px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#A4AEA8] shadow-[0_0_10px_rgba(164,174,168,0.6)]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6C59E]">
                  Available for Opportunities
                </span>
              </div>

              {/* Main Text */}
              <h3 className="mt-12 text-3xl font-semibold leading-[1.3] tracking-tight sm:text-4xl">
                Let's turn your
                <span className="mt-2 block font-serif italic font-normal text-[#C6A96B]">
                  ideas into reality.
                </span>
              </h3>

              <p className="mt-7 max-w-sm text-sm leading-8 text-[#A4AEA8]">
                Whether you want to discuss a project, collaborate, or simply
                say hello, my inbox is always open. I'd be happy to hear from
                you.
              </p>

              {/* Gold Divider */}
              <div className="mt-10 h-[1px] w-20 bg-gradient-to-r from-[#C6A96B] to-transparent" />
            </div>

            {/* Contact Information */}
            <div className="relative z-10 mt-16 space-y-8">
              {/* Email */}
              <div className="group flex items-center gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C6A96B]/25 bg-white/[0.05] text-xl text-[#C6A96B] transition-all duration-300 group-hover:bg-[#C6A96B] group-hover:text-[#17231C]">
                  <FiMail />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A4AEA8]">
                    Email Me
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#F5F5F0]">
                    Get in touch through the form
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="group flex items-center gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C6A96B]/25 bg-white/[0.05] text-xl text-[#C6A96B] transition-all duration-300 group-hover:bg-[#C6A96B] group-hover:text-[#17231C]">
                  <FiMapPin />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A4AEA8]">
                    Location
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#F5F5F0]">
                    Sri Lanka
                  </p>
                </div>
              </div>
              {/* Phone */}
              <a
                href="tel:+94771597978"
                className="group flex items-center gap-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C6A96B]/25 bg-white/[0.05] text-xl text-[#C6A96B] transition-all duration-300 group-hover:bg-[#C6A96B] group-hover:text-[#17231C]">
                  <FiPhone />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A4AEA8]">
                    Call Me
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#F5F5F0]">
                    +94 77 159 7078
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/94771597078"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 text-2xl text-[#25D366] transition-all duration-300 group-hover:bg-[#25D366] group-hover:text-white">
                  <FaWhatsapp />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A4AEA8]">
                    WhatsApp
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#F5F5F0]">
                    Chat with me
                    <FiArrowUpRight className="ml-2 inline text-[#C6A96B]" />
                  </p>
                </div>
              </a>

              {/* Bottom Message */}
              <div className="border-t border-white/10 pt-7">
                <div className="flex items-center gap-3 text-sm text-[#D6C59E]">
                  <FiMessageCircle className="text-lg" />

                  <span>Looking forward to hearing from you!</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTACT FORM */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#A4AEA8]/30 bg-white/90 p-7 shadow-[0_15px_60px_rgba(23,35,28,0.06)] sm:p-10 lg:col-span-7">
            {/* Decorative corner */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[#C6A96B]/20" />

            <div className="relative z-10">
              {/* Form Heading */}
              <div className="mb-10">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17231C] text-xl text-[#C6A96B] shadow-lg shadow-[#17231C]/10">
                  <FiSend />
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#947744]">
                  Start a Conversation
                </p>

                <h3 className="text-2xl font-semibold tracking-tight text-[#17231C] sm:text-3xl">
                  Send me a message
                  <span className="font-serif italic text-[#B29459]">.</span>
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-[#69766F]">
                  Fill out the form below and I'll get back to you as soon as
                  possible.
                </p>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-3 block text-sm font-semibold text-[#263A2D]"
                  >
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    className="w-full rounded-xl border border-[#A4AEA8]/40 bg-[#F5F5F0]/70 px-5 py-4 text-sm text-[#17231C] outline-none transition-all duration-300 placeholder:text-[#A4AEA8] hover:border-[#C6A96B]/70 focus:border-[#B29459] focus:bg-white focus:ring-4 focus:ring-[#C6A96B]/10"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-3 block text-sm font-semibold text-[#263A2D]"
                  >
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    maxLength={254}
                    autoComplete="email"
                    className="w-full rounded-xl border border-[#A4AEA8]/40 bg-[#F5F5F0]/70 px-5 py-4 text-sm text-[#17231C] outline-none transition-all duration-300 placeholder:text-[#A4AEA8] hover:border-[#C6A96B]/70 focus:border-[#B29459] focus:bg-white focus:ring-4 focus:ring-[#C6A96B]/10"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-3 block text-sm font-semibold text-[#263A2D]"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your idea or project..."
                    required
                    maxLength={3000}
                    className="w-full resize-none rounded-xl border border-[#A4AEA8]/40 bg-[#F5F5F0]/70 px-5 py-4 text-sm leading-7 text-[#17231C] outline-none transition-all duration-300 placeholder:text-[#A4AEA8] hover:border-[#C6A96B]/70 focus:border-[#B29459] focus:bg-white focus:ring-4 focus:ring-[#C6A96B]/10"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#17231C] px-7 py-4 text-sm font-semibold tracking-wide text-[#F5F5F0] shadow-lg shadow-[#17231C]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#294735] hover:shadow-xl hover:shadow-[#17231C]/15 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-[#C6A96B]" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FiArrowUpRight className="text-xl text-[#C6A96B] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                {/* Security Note */}
                <p className="flex items-center justify-center gap-2 text-center text-xs text-[#8A9890]">
                  <FiCheckCircle className="text-[#78947F]" />
                  Your message will be sent securely.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <span className="h-[1px] w-12 bg-[#C6A96B]/50" />

          <p className="text-center text-[10px] font-semibold tracking-[0.3em] text-[#8A9890]">
            HAVE A GREAT IDEA? LET'S MAKE IT HAPPEN.
          </p>

          <span className="h-[1px] w-12 bg-[#C6A96B]/50" />
        </div>
      </div>
    </section>
  );
}
