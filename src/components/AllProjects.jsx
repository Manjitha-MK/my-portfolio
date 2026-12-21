
import { useEffect, useState } from "react";
import axios from "axios";

import {
    FaGithub,
    FaExternalLinkAlt,
    FaArrowRight,
    FaCode,
    FaFolderOpen,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import Footer from "./Footer";

import "../assets/AllProjects.css";

const API_BASE =
    import.meta.env.VITE_API_URL || "http://localhost:5000";


// Loading Skeleton
const LoadingSkeleton = () => (
    <div className="projects-page relative overflow-hidden">

        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#17231C]/60 blur-[150px]" />
            <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C6A96B]/[0.05] blur-[150px]" />
        </div>

        <main className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10">

            <div className="project-skeleton mx-auto h-4 w-32 rounded" />

            <div className="project-skeleton mx-auto mt-7 h-16 max-w-lg rounded-xl" />

            <div className="project-skeleton mx-auto mt-6 h-4 max-w-xl rounded" />

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div
                        key={item}
                        className="overflow-hidden rounded-2xl border border-[#C6A96B]/10"
                    >
                        <div className="project-skeleton h-56" />

                        <div className="space-y-4 p-6">
                            <div className="project-skeleton h-5 w-3/4 rounded" />
                            <div className="project-skeleton h-4 rounded" />
                            <div className="project-skeleton h-4 w-2/3 rounded" />
                            <div className="project-skeleton mt-5 h-8 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </main>

        <Footer />
    </div>
);


// Project Card
const ProjectCard = ({ project, index }) => {

    const image = project.Images?.[0];
    const technologies = project.technologies ?? [];

    return (
        <article
            className={`project-card project-enter project-delay-${index % 3} group relative flex flex-col overflow-hidden rounded-2xl`}
        >

            {/* Top gold accent */}
            <div className="absolute left-0 top-0 z-20 h-[2px] w-0 bg-gradient-to-r from-[#C6A96B] to-[#A4AEA8] transition-all duration-700 group-hover:w-full" />

            {/* Project image */}
            <Link
                to={`/projectInfo/${project.projectId}`}
                className="relative block h-56 overflow-hidden bg-[#17231C]"
            >
                {image ? (
                    <img
                        src={image}
                        alt={project.projectName}
                        loading="lazy"
                        className="project-image h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <FaFolderOpen
                            size={45}
                            className="text-[#C6A96B]/40"
                        />
                    </div>
                )}

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D0B]/90 via-[#080D0B]/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

                {/* Featured badge */}
                {project.isFeatured && (
                    <span className="absolute left-4 top-4 rounded-full border border-[#C6A96B]/40 bg-[#080D0B]/85 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E5D5AF] backdrop-blur-md">
                        <span className="mr-2 text-[#C6A96B]">✦</span>
                        Featured
                    </span>
                )}

                {/* Image counter */}
                {project.Images?.length > 1 && (
                    <span className="absolute bottom-4 right-4 rounded-full border border-[#C6A96B]/20 bg-[#080D0B]/80 px-3 py-2 text-[10px] text-[#F5F5F0] backdrop-blur-md">
                        +{project.Images.length - 1} images
                    </span>
                )}

                {/* Hover action */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-3 rounded-full border border-[#C6A96B] bg-[#C6A96B] px-6 py-3 text-xs font-semibold text-[#080D0B] shadow-xl">
                        View Project
                        <FaArrowRight />
                    </span>
                </div>
            </Link>

            {/* Project details */}
            <div className="flex flex-grow flex-col p-6 md:p-7">

                {/* Category */}
                <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-7 bg-[#C6A96B]" />

                    <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C6A96B]">
                        {project.category || "Development Project"}
                    </span>
                </div>

                {/* Project title */}
                <Link
                    to={`/projectInfo/${project.projectId}`}
                    className="projects-heading text-xl font-semibold text-[#F5F5F0] transition duration-300 hover:text-[#C6A96B] md:text-2xl"
                >
                    {project.projectName}
                </Link>

                {/* Description */}
                <p className="mt-4 min-h-[72px] text-sm leading-7 text-[#A4AEA8]">
                    {project.projectSummary
                        ? project.projectSummary.length > 115
                            ? project.projectSummary.slice(0, 115) + "..."
                            : project.projectSummary
                        : "Explore this project and discover its features and technologies."}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex min-h-[60px] flex-wrap content-start gap-2">
                    {technologies.slice(0, 4).map((tech, idx) => (
                        <span
                            key={`${tech}-${idx}`}
                            className="rounded-lg border border-[#C6A96B]/15 bg-[#17231C]/70 px-3 py-1.5 text-[10px] font-medium text-[#A4AEA8] transition duration-300 hover:border-[#C6A96B]/50 hover:text-[#C6A96B]"
                        >
                            {tech}
                        </span>
                    ))}

                    {technologies.length > 4 && (
                        <span className="rounded-lg border border-[#C6A96B]/15 px-3 py-1.5 text-[10px] text-[#C6A96B]">
                            +{technologies.length - 4}
                        </span>
                    )}
                </div>

                {/* Card footer */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">

                    <Link
                        to={`/projectInfo/${project.projectId}`}
                        className="group/link flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#C6A96B] transition hover:text-[#F5F5F0]"
                    >
                        View Details
                        <FaArrowRight className="transition-transform group-hover/link:translate-x-1" />
                    </Link>

                    <div className="flex items-center gap-3">

                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title="GitHub"
                                aria-label={`GitHub repository for ${project.projectName}`}
                                className="rounded-lg border border-[#C6A96B]/20 p-2.5 text-[#A4AEA8] transition duration-300 hover:border-[#C6A96B] hover:bg-[#C6A96B] hover:text-[#080D0B]"
                            >
                                <FaGithub size={16} />
                            </a>
                        )}

                        {project.projectUrl && (
                            <a
                                href={project.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title="Live Demo"
                                aria-label={`Live demo for ${project.projectName}`}
                                className="rounded-lg border border-[#C6A96B]/20 p-2.5 text-[#A4AEA8] transition duration-300 hover:border-[#C6A96B] hover:bg-[#C6A96B] hover:text-[#080D0B]"
                            >
                                <FaExternalLinkAlt size={14} />
                            </a>
                        )}

                    </div>
                </div>
            </div>
        </article>
    );
};


// All Projects Page
const AllProjects = () => {

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    // Fetch all projects
    useEffect(() => {

        const controller = new AbortController();

        axios
            .get(`${API_BASE}/api/projects`, {
                signal: controller.signal,
            })
            .then((res) => {
                setProjects(res.data.projects ?? []);
                setError(false);
            })
            .catch((err) => {
                if (axios.isCancel(err)) return;

                console.error("Failed to fetch projects:", err);
                setError(true);
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();

    }, []);


    // Loading state
    if (loading) {
        return <LoadingSkeleton />;
    }


    return (
        <div className="projects-page relative overflow-hidden">

            {/* Background atmosphere */}
            <div className="pointer-events-none absolute inset-0">

                <div className="absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-[#17231C]/60 blur-[150px]" />

                <div className="absolute -right-40 top-[550px] h-[500px] w-[500px] rounded-full bg-emerald-950/30 blur-[150px]" />

                <div className="absolute left-1/2 top-[300px] h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[#C6A96B]/[0.025] blur-[150px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(198,169,107,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(198,169,107,0.5) 1px, transparent 1px)",
                        backgroundSize: "70px 70px",
                    }}
                />
            </div>


            <main className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">

                {/* Header */}
                <header className="project-enter mb-16 text-center">

                    <div className="mb-7 flex items-center justify-center gap-4">
                        <span className="h-px w-10 bg-[#C6A96B]/70" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#C6A96B] sm:text-xs">
                            My Portfolio
                        </span>

                        <span className="h-px w-10 bg-[#C6A96B]/70" />
                    </div>

                    <h1 className="projects-heading text-4xl font-semibold tracking-tight text-[#F5F5F0] sm:text-5xl md:text-7xl">
                        A Collection of

                        <span className="project-gradient mt-2 block italic font-normal">
                            My Work.
                        </span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#A4AEA8] sm:text-base">
                        Explore my collection of projects, built through creativity,
                        problem-solving, and modern technology. Each project reflects
                        my journey of learning and creating meaningful digital
                        experiences.
                    </p>

                    {/* Project count */}
                    <div className="mt-10 inline-flex items-center gap-4 rounded-full border border-[#C6A96B]/20 bg-[#17231C]/70 px-6 py-3 backdrop-blur-md">

                        <FaCode className="text-[#C6A96B]" />

                        <span className="text-sm font-medium text-[#F5F5F0]">
                            {projects.length} Projects
                        </span>

                        <span className="h-4 w-px bg-[#C6A96B]/30" />

                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#A4AEA8]">
                            My Work
                        </span>
                    </div>
                </header>


                {/* Error state */}
                {error && (
                    <div className="rounded-2xl border border-red-400/20 bg-red-400/[0.05] p-10 text-center">

                        <h2 className="text-xl font-semibold text-red-300">
                            Unable to load projects
                        </h2>

                        <p className="mt-3 text-sm text-[#A4AEA8]">
                            Please check your connection and try again.
                        </p>

                        <button
                            onClick={() => window.location.reload()}
                            className="mt-6 rounded-full border border-[#C6A96B] bg-[#C6A96B] px-6 py-3 text-sm font-semibold text-[#080D0B] transition hover:bg-transparent hover:text-[#C6A96B]"
                        >
                            Try Again
                        </button>
                    </div>
                )}


                {/* Projects grid */}
                {!error && projects.length > 0 && (
                    <>

                        <div className="mb-9 flex items-end justify-between border-b border-[#C6A96B]/15 pb-5">

                            <div>
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="h-px w-6 bg-[#C6A96B]" />

                                    <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C6A96B]">
                                        The Collection
                                    </span>
                                </div>

                                <h2 className="projects-heading text-2xl font-semibold text-[#F5F5F0]">
                                    All Projects
                                </h2>

                                <p className="mt-2 text-xs text-[#A4AEA8]">
                                    A closer look at my work and creations.
                                </p>
                            </div>

                            <span className="hidden text-xs tracking-[0.2em] text-[#A4AEA8] sm:block">
                                {String(projects.length).padStart(2, "0")} TOTAL
                            </span>
                        </div>


                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

                            {projects.map((project, index) => (
                                <ProjectCard
                                    key={project.projectId}
                                    project={project}
                                    index={index}
                                />
                            ))}

                        </div>
                    </>
                )}


                {/* Empty state */}
                {!error && projects.length === 0 && (
                    <div className="rounded-2xl border border-[#C6A96B]/15 bg-[#10251B]/40 px-6 py-20 text-center">

                        <FaFolderOpen
                            size={42}
                            className="mx-auto text-[#C6A96B]/60"
                        />

                        <h2 className="projects-heading mt-6 text-2xl font-semibold text-[#F5F5F0]">
                            No Projects Yet
                        </h2>

                        <p className="mt-3 text-sm text-[#A4AEA8]">
                            Projects will appear here once they are added.
                        </p>
                    </div>
                )}


                {/* Bottom decoration */}
                <div className="mt-24 flex items-center justify-center gap-4">

                    <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C6A96B]/50" />

                    <span className="h-2 w-2 rotate-45 border border-[#C6A96B]/70" />

                    <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A96B]/50" />

                </div>

            </main>

            <Footer />

        </div>
    );
};

export default AllProjects;
