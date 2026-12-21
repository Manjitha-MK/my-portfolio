import { Link } from "react-scroll";
import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiDatabase,
  FiGitBranch,
  FiBriefcase,
  FiCheck,
  FiCpu,
} from "react-icons/fi";

export default function About() {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <FiCode />,
      skills: ["Python", "Java", "C#"],
    },
    {
      title: "Frontend Development",
      icon: <FiLayers />,
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      icon: <FiDatabase />,
      skills: ["Node.js", "Express.js", "REST APIs", "MongoDB"],
    },
    {
      title: "AI & Machine Learning",
      icon: <FiCpu />,
      skills: [
        "Machine Learning",
        "Artificial Neural Networks",
        "NumPy",
        "SHAP",
        "Streamlit",
      ],
    },
    {
      title: "Tools & Collaboration",
      icon: <FiGitBranch />,
      skills: ["Git", "GitHub"],
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F5F5F0] px-5 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      {/* Background Decorations */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#A4AEA8]/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#C6A96B]/15 blur-[120px] pointer-events-none" />

      {/* Subtle Background Pattern */}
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
        <div className="mb-16 lg:mb-20">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-[1px] w-12 bg-[#C6A96B]" />

            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#947744]">
              A little about me
            </span>

            <span className="h-[1px] w-12 bg-[#C6A96B]" />
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#A4AEA8] font-medium">
                Who I am
              </p>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#17231C] leading-[1.05]">
                About
                <span className="font-serif italic font-normal text-[#B29459]">
                  {" "}
                  Me.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-sm sm:text-base leading-8 text-[#69766F] lg:justify-self-end">
              A closer look at my journey, the technologies I work with, and my
              passion for building meaningful digital experiences.
            </p>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid gap-7 lg:grid-cols-12">
          {/* Introduction Card */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#A4AEA8]/30 bg-white/80 p-7 sm:p-10 lg:col-span-7 shadow-[0_15px_55px_rgba(23,35,28,0.045)] transition-all duration-500 hover:shadow-[0_25px_70px_rgba(23,35,28,0.09)]">
            {/* Decorative Number */}
            <span className="absolute -right-2 bottom-0 select-none pointer-events-none text-[150px] font-serif leading-none text-[#A4AEA8]/10">
              01
            </span>

            <div className="relative z-10">
              {/* Card Header */}
              <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#17231C] text-[#C6A96B] text-xl">
                    <FiBriefcase />
                  </div>

                  <div>
                    <p className="font-semibold text-[#17231C]">
                      Get to know me
                    </p>
                    <p className="text-xs text-[#A4AEA8] mt-1">
                      My introduction
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[#A4AEA8]/40 bg-[#F5F5F0] px-4 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#78947F]" />
                  <span className="text-xs font-medium text-[#52685A]">
                    Open to opportunities
                  </span>
                </div>
              </div>

              {/* Main Heading */}
              <h3 className="max-w-xl text-2xl sm:text-3xl lg:text-[36px] font-semibold leading-[1.3] tracking-tight text-[#17231C]">
                Building digital experiences through{" "}
                <span className="font-serif italic font-normal text-[#B29459]">
                  creativity
                </span>{" "}
                and{" "}
                <span className="font-serif italic font-normal text-[#B29459]">
                  technology.
                </span>
              </h3>

              {/* Description */}
              <div className="mt-8 space-y-5 text-sm sm:text-[15px] leading-8 text-[#69766F]">
                <p>
                  I am a person who loves to understand the workings of
                  technology, problem-solving, and innovation. At the moment, my
                  main focus is on AI and ML, and I would like to have a career
                  as a machine learning engineer.
                </p>

                <p>
                  I spent six months interning as a Frontend Developer at My Job
                  Solutions & Services where I used HTML, CSS, JavaScript, and
                  React programming languages in conjunction with API and
                  database development.
                </p>

                <p>
                  Outside coding, I'm passionate about volleyball and cricket.
                  Sports have taught me discipline, teamwork, consistency, and a
                  competitive spirit — qualities that continue to help me in my
                  professional life.
                </p>
              </div>

              {/* Contact Button */}
              <div className="mt-10">
                <Link
                  to="contact"
                  smooth={true}
                  duration={600}
                  offset={-70}
                  className="group inline-flex cursor-pointer items-center gap-4 rounded-xl bg-[#17231C] px-7 py-4 text-sm font-semibold tracking-wide text-[#F5F5F0] transition-all duration-300 hover:bg-[#294735] hover:shadow-xl hover:shadow-[#17231C]/15"
                >
                  Let's Connect
                  <FiArrowUpRight className="text-xl text-[#C6A96B] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Skills Card */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#A4AEA8]/30 bg-[#E9EDE8] p-7 sm:p-10 lg:col-span-5 shadow-[0_15px_55px_rgba(23,35,28,0.04)]">
            {/* Decorative Gold Circle */}
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-[#C6A96B]/25" />
            <div className="absolute -right-9 -top-9 h-36 w-36 rounded-full border border-[#C6A96B]/20" />

            <div className="relative z-10">
              <div className="mb-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#17231C] text-xl text-[#C6A96B]">
                  <FiCode />
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#947744]">
                  My Expertise
                </p>

                <h3 className="text-3xl font-semibold tracking-tight text-[#17231C]">
                  Skills
                  <span className="font-serif italic text-[#B29459]">.</span>
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#69766F]">
                  Technologies and tools I use to bring ideas to life.
                </p>
              </div>

              {/* Skill Groups */}
              <div className="space-y-7">
                {skillGroups.map((group, index) => (
                  <div key={group.title}>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#947744] shadow-sm">
                        {group.icon}
                      </span>

                      <h4 className="text-sm font-semibold tracking-wide text-[#263A2D]">
                        {group.title}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-[#A4AEA8]/40 bg-[#F5F5F0] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#52685A] transition-all duration-300 hover:border-[#C6A96B] hover:bg-white hover:text-[#17231C] hover:-translate-y-0.5"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {index !== skillGroups.length - 1 && (
                      <div className="mt-6 border-b border-[#A4AEA8]/30" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#C6A96B]/25 bg-[#17231C] px-7 py-7 sm:px-10">
          <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full border border-[#C6A96B]/15" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <FiCheck className="text-[#C6A96B]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A96B]">
                  Growth mindset
                </span>
              </div>

              <p className="text-lg font-semibold text-[#F5F5F0]">
                Always learning. Always building.
              </p>

              <p className="mt-2 max-w-lg text-sm leading-7 text-[#A4AEA8]">
                Focused on growing my skills and creating better digital
                solutions.
              </p>
            </div>

            <Link
              to="projects"
              smooth={true}
              duration={600}
              offset={-70}
              className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-xl border border-[#C6A96B]/50 px-6 py-3.5 text-sm font-semibold text-[#F5F5F0] transition-all duration-300 hover:bg-[#C6A96B] hover:text-[#17231C]"
            >
              Explore My Work
              <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

        {/* Bottom Decoration */}
        <div className="mt-20 flex items-center justify-center gap-4">
          <span className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#C6A96B]/60" />
          <span className="h-2 w-2 rotate-45 border border-[#C6A96B]" />
          <span className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#C6A96B]/60" />
        </div>
      </div>
    </section>
  );
}
