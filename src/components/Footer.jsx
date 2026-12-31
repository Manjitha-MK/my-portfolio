
import React from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowUp,
  FaCode,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: "https://github.com/MANJITHA-MK",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      url: "https://linkedin.com/in/manjitha-kaluarachchi-92b840303",
    },
    {
      name: "Email",
      icon: <FaEnvelope />,
      url: "mailto:manjithataridu123@gmail.com",
    },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/allProjects" },
    { name: "Contact", path: "/contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#080D0B] text-[#F5F5F0]">

      {/* Top champagne gold line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C6A96B] to-transparent" />

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#17231C]/70 blur-[130px]" />

        <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#C6A96B]/[0.06] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(198,169,107,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(198,169,107,0.5) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-10">

        {/* Footer main content */}
        <div className="grid gap-14 border-b border-[#C6A96B]/15 pb-14 md:grid-cols-2 lg:grid-cols-3">

          {/* Branding */}
          <div>
            <Link to="/" className="group inline-flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A96B]/40 bg-[#17231C] text-[#C6A96B] transition duration-300 group-hover:border-[#C6A96B] group-hover:bg-[#C6A96B] group-hover:text-[#080D0B]">
                <FaCode size={21} />
              </div>

              <span className="text-2xl font-semibold tracking-tight text-[#F5F5F0]">
                Manjitha<span className="text-[#C6A96B]">.</span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-8 text-[#A4AEA8]">
              Building meaningful digital experiences through
              creativity, technology, and continuous learning.
            </p>

            {/* Social links */}
            <div className="mt-8 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A96B]/20 bg-[#17231C]/70 text-[#A4AEA8] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A96B] hover:bg-[#C6A96B] hover:text-[#080D0B]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-12">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-7 bg-[#C6A96B]" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A96B]">
                Navigation
              </h3>
            </div>

            <h4 className="mb-7 text-xl font-medium text-[#F5F5F0]">
              Explore
            </h4>

            <ul className="space-y-5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-3 text-sm text-[#A4AEA8] transition duration-300 hover:text-[#C6A96B]"
                  >
                    <span className="h-px w-0 bg-[#C6A96B] transition-all duration-300 group-hover:w-5" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-7 bg-[#C6A96B]" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A96B]">
                Get In Touch
              </h3>
            </div>

            <h4 className="max-w-xs text-2xl font-medium leading-relaxed text-[#F5F5F0]">
              Have an idea?
              <span className="font-serif italic text-[#C6A96B]">
                {" "}Let's create something meaningful.
              </span>
            </h4>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#A4AEA8]">
              Open to interesting projects, collaborations,
              and opportunities.
            </p>

            <a
              href="mailto:manjithataridu123@gmail.com"
              className="group mt-7 inline-flex items-center gap-4 rounded-full border border-[#C6A96B] bg-[#C6A96B] px-6 py-3.5 text-sm font-semibold text-[#080D0B] transition-all duration-300 hover:bg-transparent hover:text-[#C6A96B]"
            >
              <FaEnvelope />
              Get in Touch
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 text-center sm:flex-row sm:text-left">

          <p className="text-xs leading-6 text-[#A4AEA8]">
            © {currentYear} Manjitha Kaluarachchi (MK).
            <span className="ml-1 text-[#F5F5F0]/70">
              All rights reserved.
            </span>
          </p>

          <div className="flex items-center gap-6">
            <span className="text-xs text-[#A4AEA8]">
              Designed & Developed with
              <span className="ml-1 text-[#C6A96B]">♥</span>
            </span>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-[#17231C] text-[#C6A96B] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A96B] hover:bg-[#C6A96B] hover:text-[#080D0B]"
            >
              <FaArrowUp className="text-sm" />
            </button>
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C6A96B]/40" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#C6A96B]/60" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C6A96B]/40" />
        </div>

      </div>
    </footer>
  );
}
