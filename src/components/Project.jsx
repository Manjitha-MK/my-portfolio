import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCode,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaGithub,
} from "react-icons/fa";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL;

    axios
      .get(`${API_URL}/api/projects/featured`)
      .then((res) => {
        setProjects(res.data.projects || []);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden bg-[#080D0B] px-6 py-28 md:px-10 lg:px-16"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#17231C]/70 blur-[160px]" />
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-emerald-950/40 blur-[160px]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A96B]/[0.025] blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(198,169,107,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(198,169,107,0.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-20 text-center">
          <div className="mb-7 inline-flex items-center gap-4">
            <span className="h-px w-10 bg-[#C6A96B]/70" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#C6A96B] sm:text-xs">
              Selected Portfolio
            </p>

            <span className="h-px w-10 bg-[#C6A96B]/70" />
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-[#F5F5F0] sm:text-5xl md:text-6xl">
            Ideas Into
            <span className="mt-2 block font-serif italic font-normal text-[#C6A96B]">
              Experiences.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#A4AEA8] md:text-base">
            A curated collection of projects built with creativity, thoughtful
            design, and modern technology. Every project represents an
            opportunity to learn, create, and solve meaningful problems.
          </p>

          <div className="mt-9 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C6A96B]/70" />
            <FaLayerGroup className="text-sm text-[#C6A96B]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C6A96B]/70" />
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-[#C6A96B]/10 bg-[#10251B]/50"
              >
                <div className="h-60 bg-[#17231C]" />

                <div className="space-y-4 p-7">
                  <div className="h-5 w-3/4 rounded bg-white/10" />
                  <div className="h-3 w-full rounded bg-white/10" />
                  <div className="h-3 w-5/6 rounded bg-white/10" />
                  <div className="mt-6 h-10 rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Cards */}
        {!loading && projects.length > 0 && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Link
                to={`/projectInfo/${project.projectId}`}
                key={project.projectId}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C6A96B]/15 bg-[#0D1711] transition-all duration-500 hover:-translate-y-2 hover:border-[#C6A96B]/50 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)]"
              >
                {/* Top gold accent */}
                <div className="absolute left-0 top-0 z-20 h-[2px] w-0 bg-gradient-to-r from-[#C6A96B] to-[#A4AEA8] transition-all duration-700 group-hover:w-full" />

                {/* Image */}
                <div className="relative h-60 overflow-hidden bg-[#17231C]">
                  {project.Images && project.Images.length > 0 ? (
                    <img
                      src={project.Images[0]}
                      alt={project.projectName}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <FaCode className="text-5xl text-[#C6A96B]/40" />
                    </div>
                  )}

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1711] via-[#0D1711]/10 to-transparent opacity-90" />

                  {/* Featured label */}
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-[#C6A96B]/30 bg-[#080D0B]/85 px-4 py-2 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6A96B]" />

                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E5D5AF]">
                      Featured Work
                    </span>
                  </div>

                  {/* Project number */}
                  <div className="absolute bottom-5 left-5">
                    <span className="text-[10px] font-medium tracking-[0.25em] text-[#F5F5F0]/80">
                      PROJECT / {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Hover icon */}
                  <div className="absolute bottom-5 right-5 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full border border-[#C6A96B]/40 bg-[#C6A96B] text-[#080D0B] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <FaExternalLinkAlt className="text-xs" />
                  </div>
                </div>

                {/* Project details */}
                <div className="flex flex-grow flex-col p-7">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-7 bg-[#C6A96B]" />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A4AEA8]">
                      Project Showcase
                    </span>
                  </div>

                  <h3 className="mb-4 text-xl font-semibold text-[#F5F5F0] transition-colors duration-300 group-hover:text-[#C6A96B] md:text-2xl">
                    {project.projectName}
                  </h3>

                  <p className="flex-grow text-sm leading-7 text-[#A4AEA8] line-clamp-3">
                    {project.projectSummary}
                  </p>

                  {/* Card Footer */}
                  {/* Card Footer */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                    {/* Live Demo */}
                    {project.projectUrl && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(
                            project.projectUrl,
                            "_blank",
                            "noopener,noreferrer",
                          );
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#C6A96B]/40 px-5 py-3 text-xs font-semibold text-[#F5F5F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A96B] hover:bg-[#C6A96B]/10 hover:text-[#C6A96B]"
                      >
                        Live Demo
                        <FaExternalLinkAlt className="text-[10px]" />
                      </button>
                    )}

                    {/* GitHub */}
                    {project.githubUrl && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(
                            project.githubUrl,
                            "_blank",
                            "noopener,noreferrer",
                          );
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#C6A96B]/40 px-5 py-3 text-xs font-semibold text-[#F5F5F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A96B] hover:bg-[#C6A96B]/10 hover:text-[#C6A96B]"
                      >
                        <FaCode className="text-sm" />
                        Source Code
                        <FaGithub className="text-[15px]" />
                      </button>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && projects.length === 0 && (
          <div className="rounded-2xl border border-[#C6A96B]/15 bg-[#10251B]/30 py-20 text-center">
            <FaCode className="mx-auto mb-5 text-4xl text-[#C6A96B]/50" />

            <p className="text-sm text-[#A4AEA8]">
              No featured projects available at the moment.
            </p>
          </div>
        )}

        {/* View All Projects */}
        <div className="mt-20 flex flex-col items-center">
          <p className="mb-7 text-sm text-[#A4AEA8]">
            Interested in exploring more of my work?
          </p>

          <Link
            to="/allprojects"
            className="group inline-flex items-center gap-4 rounded-full border border-[#C6A96B] bg-[#C6A96B] px-9 py-4 text-sm font-semibold tracking-wide text-[#080D0B] transition-all duration-300 hover:bg-transparent hover:text-[#C6A96B] hover:shadow-[0_0_35px_rgba(198,169,107,0.12)]"
          >
            <span>Explore All Projects</span>

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </div>

        {/* Bottom decoration */}
        <div className="mt-24 flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C6A96B]/50" />
          <span className="h-2 w-2 rotate-45 border border-[#C6A96B]/70" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A96B]/50" />
        </div>
      </div>
    </section>
  );
}
