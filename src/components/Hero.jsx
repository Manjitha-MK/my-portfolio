import { useMemo } from "react";
import { Link } from "react-scroll";
import { Typewriter } from "react-simple-typewriter";

import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";

import { HiOutlineArrowDown, HiOutlineSparkles } from "react-icons/hi";

import profileImg from "../assets/profileimg.jpeg";
import "../assets/Hero.css";

export default function Hero() {
  // Rain drops
  const drops = useMemo(
    () =>
      Array.from({ length: 180 }, () => ({
        left: Math.random() * 100 + "%",
        animationDelay: Math.random() * 3 + "s",
        animationDuration: 0.7 + Math.random() * 0.8 + "s",
      })),
    [],
  );

  return (
    <section
      id="home"
      className="hero-section relative min-h-screen overflow-hidden bg-[#080D0B] text-[#F5F5F0] flex items-center px-6 md:px-12 lg:px-20"
    >
      {/* Background Grid */}
      <div className="hero-grid absolute inset-0 pointer-events-none" />

      {/* Deep Forest Glow */}
      <div className="absolute top-[-150px] left-[-100px] w-[420px] h-[420px] bg-[#17231C]/80 rounded-full blur-[150px] pointer-events-none" />

      <div className="absolute bottom-[-150px] right-[-100px] w-[450px] h-[450px] bg-emerald-950/40 rounded-full blur-[150px] pointer-events-none" />

      {/* Champagne Gold Glow */}
      <div className="absolute top-[35%] right-[25%] w-[250px] h-[250px] bg-[#C6A96B]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Rain Animation */}
      <div className="rain">
        {drops.map((drop, index) => (
          <div
            key={index}
            className="drop"
            style={{
              left: drop.left,
              animationDelay: drop.animationDelay,
              animationDuration: drop.animationDuration,
            }}
          />
        ))}
      </div>

      {/* Lightning Flash Effect */}
      <div className="lightning" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-16 py-28">
        {/* Left Content */}
        <div className="order-2 lg:order-1 text-center lg:text-left hero-content">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 rounded-full border border-[#C6A96B]/30 bg-[#C6A96B]/[0.06] text-[#C6A96B] text-xs font-semibold tracking-widest uppercase">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#C6A96B] opacity-50 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C6A96B]" />
            </span>
            Welcome to my portfolio
          </div>

          {/* Introduction */}
          <p className="text-[#A4AEA8] text-lg mb-3 tracking-wide">
            Hello, I'm
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-tight text-[#F5F5F0]">
            Manjitha
            <span className="text-[#C6A96B]">.</span>
          </h1>

          {/* Animated Job Title */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mt-6 text-[#F5F5F0] min-h-[45px]">
            I'm a{" "}
            <span className="text-[#C6A96B]">
              <Typewriter
                words={[
                  "Frontend Developer",
                  "Fullstack Developer",
                  "Software Engineer",
                  "AI & ML Enthusiast",
                ]}
                loop
                cursor
                cursorStyle="|"
                typeSpeed={65}
                deleteSpeed={40}
                delaySpeed={1500}
              />
            </span>
          </h2>

          {/* Description */}
          <p className="text-[#A4AEA8] text-base md:text-lg leading-8 max-w-xl mx-auto lg:mx-0 mt-7">
            I build modern, responsive, and user-friendly web applications. I
            enjoy turning ideas into practical digital experiences through clean
            code and creative problem-solving.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-10">
            {/* Primary Button */}
            <Link
              to="projects"
              smooth={true}
              duration={600}
              offset={-70}
              className="group flex items-center gap-3 px-7 py-4 rounded-xl bg-[#C6A96B] hover:bg-[#D5BA85] text-[#080D0B] font-bold cursor-pointer transition-all duration-300 shadow-lg shadow-[#C6A96B]/10 hover:-translate-y-1"
            >
              View My Projects
              <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            {/* Secondary Button */}
            <Link
              to="contact"
              smooth={true}
              duration={600}
              offset={-70}
              className="group flex items-center gap-3 px-7 py-4 rounded-xl border border-[#C6A96B]/40 hover:border-[#C6A96B] hover:bg-[#C6A96B]/10 text-[#F5F5F0] font-semibold cursor-pointer transition-all duration-300"
            >
              Contact Me
              <HiOutlineSparkles className="text-[#C6A96B] group-hover:scale-110 transition-transform" />
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center lg:justify-start gap-6 mt-11">
            <span className="text-[#77847B] text-sm tracking-wide">
              Find me on
            </span>

            <a
              href="https://github.com/MANJITHA-MK"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#A4AEA8] text-2xl hover:text-[#C6A96B] hover:-translate-y-1 transition-all duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/manjitha-kaluarachchi-92b840303"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#A4AEA8] text-2xl hover:text-[#C6A96B] hover:-translate-y-1 transition-all duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="order-1 lg:order-2 relative flex justify-center items-center hero-profile">
          {/* Deep Forest Glow */}
          <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[460px] lg:h-[460px] bg-[#17231C] rounded-full blur-[90px]" />

          {/* Outer Decorative Ring */}
          <div className="absolute w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] lg:w-[470px] lg:h-[470px] rounded-full border border-[#C6A96B]/15" />

          {/* Gold Decorative Ring */}
          <div className="absolute w-[270px] h-[270px] sm:w-[370px] sm:h-[370px] lg:w-[450px] lg:h-[450px] rounded-full border border-[#C6A96B]/35 border-dashed" />

          {/* Profile Image Frame */}
          <div className="profile-frame relative w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] rounded-full p-[3px] bg-gradient-to-br from-[#C6A96B] via-[#A4AEA8] to-[#17231C] shadow-2xl shadow-black/50">
            <div className="w-full h-full rounded-full overflow-hidden border-[7px] border-[#080D0B]">
              <img
                src={profileImg}
                alt="Manjitha - Developer"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Floating Info Card */}
          <div className="floating-card absolute bottom-5 left-0 sm:left-8 lg:left-0 bg-[#17231C]/95 backdrop-blur-md border border-[#C6A96B]/30 rounded-xl px-5 py-4 shadow-xl shadow-black/40">
            <div className="flex items-center gap-2 mb-1">
              <HiOutlineSparkles className="text-[#C6A96B]" />

              <p className="text-xs text-[#A4AEA8]">My Philosophy</p>
            </div>

            <p className="text-sm font-semibold text-[#F5F5F0]">
              Stay curious. Keep building.
            </p>
          </div>

          {/* Floating Icon */}

          {/* Floating Coding Icon */}
          <div className="floating-icon absolute top-8 right-0 sm:right-8 lg:right-0 w-14 h-14 rounded-2xl bg-[#17231C] border border-[#C6A96B]/30 flex items-center justify-center text-2xl shadow-xl shadow-black/40">
            <span>💻</span>
          </div>

          {/* Floating Volleyball Icon */}
          <div className="floating-icon floating-icon-volleyball absolute bottom-20 -left-4 sm:left-0 lg:-left-8 w-14 h-14 rounded-2xl bg-[#17231C] border border-[#C6A96B]/30 flex items-center justify-center text-2xl shadow-xl shadow-black/40">
            <span>🏐</span>
          </div>

          {/* Floating Cricket Icon */}
          <div className="floating-icon floating-icon-cricket absolute top-1/2 -right-5 sm:right-0 lg:-right-8 w-14 h-14 rounded-2xl bg-[#17231C] border border-[#C6A96B]/30 flex items-center justify-center text-2xl shadow-xl shadow-black/40">
            <span>🏏</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[#77847B] z-10">
        <span className="text-xs tracking-[3px] uppercase">Scroll Down</span>

        <HiOutlineArrowDown className="text-xl text-[#C6A96B] animate-bounce" />
      </div>

      {/* Bottom Gold Accent */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C6A96B]/50 to-transparent" />
    </section>
  );
}
