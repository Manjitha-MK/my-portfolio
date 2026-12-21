
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../assets/ProjectOverview.css";

const API_BASE = "http://localhost:5000";

// ==========================================
// REUSABLE ICONS
// ==========================================

const Icon = ({ name, size = 20, className = "" }) => {
    const icons = {
        arrow: <path d="M7 17 17 7M7 7h10v10" />,
        back: <path d="m15 18-6-6 6-6" />,
        left: <path d="m15 18-6-6 6-6" />,
        right: <path d="m9 18 6-6-6-6" />,
        close: <path d="M18 6 6 18M6 6l12 12" />,
        expand: (
            <>
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </>
        ),
        external: (
            <>
                <path d="M15 3h6v6M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </>
        ),
        github: (
            <>
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </>
        ),
        code: (
            <>
                <path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16" />
            </>
        ),
        layers: (
            <>
                <path d="m12 2 9 5-9 5-9-5 9-5Z" />
                <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
            </>
        ),
        calendar: (
            <>
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
            </>
        ),
        sparkle: (
            <>
                <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
                <path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" />
            </>
        ),
    };

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {icons[name]}
        </svg>
    );
};

// ==========================================
// ACTION BUTTON
// ==========================================

const ActionButton = ({ href, children, primary = false }) => {
    if (!href) return null;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`po-button inline-flex items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold ${
                primary
                    ? "border border-[#C6A96B] bg-[#C6A96B] text-[#080D0B] shadow-lg shadow-[#C6A96B]/10 hover:bg-transparent hover:text-[#C6A96B]"
                    : "border border-[#C6A96B]/30 bg-[#17231C] text-[#F5F5F0] hover:border-[#C6A96B] hover:text-[#C6A96B]"
            }`}
        >
            {children}
            <Icon name="arrow" size={17} />
        </a>
    );
};

// ==========================================
// LOADING SKELETON
// ==========================================

const LoadingSkeleton = () => (
    <div className="po-page relative min-h-screen overflow-hidden">

        <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#17231C]/70 blur-[150px]" />
            <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-[#C6A96B]/[0.04] blur-[150px]" />
        </div>

        <div className="po-container relative z-10">
            <div className="po-skeleton h-4 w-32 rounded" />

            <div className="po-skeleton mt-20 h-14 max-w-2xl rounded-xl" />

            <div className="po-skeleton mt-6 h-5 max-w-lg rounded" />

            <div className="mt-16 grid gap-10 lg:grid-cols-12">
                <div className="po-skeleton h-[400px] rounded-2xl lg:col-span-8" />

                <div className="space-y-5 lg:col-span-4">
                    <div className="po-skeleton h-40 rounded-2xl" />
                    <div className="po-skeleton h-40 rounded-2xl" />
                    <div className="po-skeleton h-32 rounded-2xl" />
                </div>
            </div>
        </div>
    </div>
);

// ==========================================
// PROJECT OVERVIEW
// ==========================================

const ProjectOverview = () => {
    const { id: projectId } = useParams();
    const navigate = useNavigate();

    const sliderRef = useRef(null);

    const [project, setProject] = useState(undefined);
    const [active, setActive] = useState(0);
    const [lightbox, setLightbox] = useState(false);

    // --------------------------------------
    // FETCH PROJECT
    // --------------------------------------

    useEffect(() => {
        const controller = new AbortController();

        setProject(undefined);
        setActive(0);
        setLightbox(false);

        axios
            .get(
                `${API_BASE}/api/projects/${encodeURIComponent(projectId)}`,
                { signal: controller.signal }
            )
            .then((res) => {
                if (!res.data?.project) {
                    toast.error("Project not found");
                    setProject(null);
                    return;
                }

                setProject(res.data.project);
            })
            .catch((err) => {
                if (axios.isCancel(err)) return;

                console.error("Project fetch error:", err);
                toast.error("Failed to fetch project");
                setProject(null);
            });

        return () => controller.abort();
    }, [projectId]);

    // --------------------------------------
    // PROJECT IMAGE DATA
    // --------------------------------------

    const images = project?.Images ?? [];

    // --------------------------------------
    // IMAGE NAVIGATION
    // --------------------------------------

    const changeImage = (direction) => {
        if (!images.length) return;

        const next =
            (active + direction + images.length) % images.length;

        setActive(next);
        sliderRef.current?.slickGoTo(next);
    };

    const selectImage = (index) => {
        setActive(index);
        sliderRef.current?.slickGoTo(index);
    };

    // --------------------------------------
    // LIGHTBOX KEYBOARD CONTROLS
    // --------------------------------------

    useEffect(() => {
        if (!lightbox) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setLightbox(false);
            }

            if (e.key === "ArrowRight") {
                changeImage(1);
            }

            if (e.key === "ArrowLeft") {
                changeImage(-1);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [lightbox, active, project]);

    // --------------------------------------
    // LOADING STATE
    // --------------------------------------

    if (project === undefined) {
        return <LoadingSkeleton />;
    }

    // --------------------------------------
    // NOT FOUND STATE
    // --------------------------------------

    if (project === null) {
        return (
            <div className="po-page relative min-h-screen overflow-hidden">

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(23,35,28,.8),transparent_65%)]" />

                <div className="po-container relative z-10 flex min-h-[80vh] flex-col items-center justify-center text-center">

                    <div className="rounded-2xl border border-[#C6A96B]/20 bg-[#17231C] p-6">
                        <Icon
                            name="code"
                            size={40}
                            className="text-[#C6A96B]"
                        />
                    </div>

                    <p className="mt-8 text-xs font-semibold uppercase tracking-[.3em] text-[#C6A96B]">
                        Portfolio / Error
                    </p>

                    <h1 className="po-heading mt-5 text-4xl font-semibold text-[#F5F5F0] sm:text-5xl">
                        Project Not Found.
                    </h1>

                    <p className="mt-5 max-w-md text-sm leading-7 text-[#A4AEA8]">
                        This project may have been removed or the link
                        might be incorrect. Return to the collection
                        to explore other projects.
                    </p>

                    <button
                        onClick={() => navigate(-1)}
                        className="po-button mt-9 inline-flex items-center gap-3 rounded-xl bg-[#C6A96B] px-7 py-4 text-sm font-semibold text-[#080D0B] hover:bg-[#F5F5F0]"
                    >
                        <Icon name="back" size={18} />
                        Back to Projects
                    </button>
                </div>
            </div>
        );
    }

    // --------------------------------------
    // PROJECT DATA
    // --------------------------------------

    const technologies = project.technologies ?? [];

    const projectLinks = [
        {
            label: "Live Demo",
            url: project.liveDemo || project.demoLink || project.projectLink,
        },
        {
            label: "GitHub",
            url: project.githubLink || project.github,
        },
    ];

    const category = project.category || "Development Project";

    const sliderSettings = {
        dots: false,
        arrows: false,
        infinite: images.length > 1,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        swipeToSlide: true,
        adaptiveHeight: false,
        beforeChange: (_, next) => setActive(next),
    };

    // ======================================
    // MAIN UI
    // ======================================

    return (
        <div className="po-page relative min-h-screen overflow-hidden">

            {/* BACKGROUND ATMOSPHERE */}

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-60 top-20 h-[600px] w-[600px] rounded-full bg-[#17231C]/70 blur-[170px]" />

                <div className="absolute -right-60 top-[500px] h-[600px] w-[600px] rounded-full bg-emerald-950/20 blur-[170px]" />

                <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#C6A96B]/[0.035] blur-[160px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(198,169,107,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(198,169,107,.5) 1px, transparent 1px)",
                        backgroundSize: "75px 75px",
                    }}
                />
            </div>

            <main className="po-container relative z-10">

                {/* TOP NAVIGATION */}

                <div className="po-enter flex items-center justify-between gap-4">

                    <button
                        onClick={() => navigate(-1)}
                        className="group inline-flex items-center gap-3 text-sm font-medium text-[#A4AEA8] transition hover:text-[#C6A96B]"
                    >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A96B]/20 bg-[#17231C] transition group-hover:border-[#C6A96B] group-hover:bg-[#C6A96B] group-hover:text-[#080D0B]">
                            <Icon name="back" size={18} />
                        </span>

                        Back to Projects
                    </button>

                    <span className="hidden text-[10px] font-medium uppercase tracking-[.25em] text-[#69766F] sm:block">
                        Portfolio / Project Details
                    </span>
                </div>

                {/* PROJECT INTRODUCTION */}

                <section className="po-enter po-delay-1 mt-20 md:mt-28">

                    <div className="mb-7 flex items-center gap-4">
                        <span className="h-px w-10 bg-[#C6A96B]" />

                        <span className="text-[10px] font-semibold uppercase tracking-[.35em] text-[#C6A96B]">
                            {category}
                        </span>

                        <span className="h-px w-10 bg-[#C6A96B]/30" />
                    </div>

                    <div className="grid gap-10 lg:grid-cols-12 lg:items-end">

                        <div className="lg:col-span-8">
                            <h1 className="po-heading max-w-5xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#F5F5F0] sm:text-5xl md:text-6xl lg:text-7xl">
                                {project.projectName}
                                <span className="text-[#C6A96B]">.</span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#A4AEA8] sm:text-base">
                                {project.projectSummary
                                    ? project.projectSummary.slice(0, 220) +
                                      (project.projectSummary.length > 220
                                          ? "..."
                                          : "")
                                    : "Explore the details, technologies and development behind this project."}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">

                            {projectLinks[0].url && (
                                <ActionButton
                                    href={projectLinks[0].url}
                                    primary
                                >
                                    Live Demo
                                </ActionButton>
                            )}

                            {projectLinks[1].url && (
                                <ActionButton href={projectLinks[1].url}>
                                    <Icon name="github" size={18} />
                                    GitHub
                                </ActionButton>
                            )}

                        </div>
                    </div>

                    <div className="po-divider mt-12" />

                </section>

                {/* MAIN PROJECT CONTENT */}

                <section className="mt-14 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">

                    {/* IMAGE GALLERY */}

                    <div className="po-enter po-delay-2 min-w-0 lg:col-span-8">

                        <div className="mb-6 flex items-end justify-between gap-4">

                            <div>
                                <div className="mb-3 flex items-center gap-3">
                                    <Icon
                                        name="sparkle"
                                        size={17}
                                        className="text-[#C6A96B]"
                                    />

                                    <span className="text-[9px] font-semibold uppercase tracking-[.3em] text-[#C6A96B]">
                                        Visual Showcase
                                    </span>
                                </div>

                                <h2 className="po-heading text-2xl font-semibold text-[#F5F5F0] sm:text-3xl">
                                    Project Preview
                                </h2>

                                <p className="mt-2 text-xs text-[#A4AEA8]">
                                    Explore the application screenshots.
                                </p>
                            </div>

                            {images.length > 0 && (
                                <div className="rounded-xl border border-[#C6A96B]/20 bg-[#17231C] px-4 py-2.5">
                                    <span className="text-sm font-semibold text-[#C6A96B]">
                                        {String(active + 1).padStart(2, "0")}
                                    </span>

                                    <span className="mx-2 text-[#69766F]">
                                        /
                                    </span>

                                    <span className="text-sm text-[#A4AEA8]">
                                        {String(images.length).padStart(2, "0")}
                                    </span>
                                </div>
                            )}

                        </div>

                        {images.length > 0 ? (
                            <>
                                <div className="group relative overflow-hidden rounded-2xl border border-[#C6A96B]/20 bg-[#0D1711] p-1 shadow-2xl shadow-black/30">

                                    <div className="overflow-hidden rounded-xl">

                                        <Slider
                                            ref={sliderRef}
                                            {...sliderSettings}
                                            className="po-slider"
                                        >
                                            {images.map((src, index) => (
                                                <div key={`${src}-${index}`}>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            selectImage(index);
                                                            setLightbox(true);
                                                        }}
                                                        className="block h-[280px] w-full cursor-zoom-in bg-[#080D0B] sm:h-[420px] lg:h-[530px]"
                                                        aria-label={`Open screenshot ${index + 1} in full screen`}
                                                    >
                                                        <img
                                                            src={src}
                                                            alt={`${project.projectName} screenshot ${index + 1}`}
                                                            className="po-image h-full w-full object-contain"
                                                            loading={index === 0 ? "eager" : "lazy"}
                                                        />
                                                    </button>
                                                </div>
                                            ))}
                                        </Slider>

                                    </div>

                                    <button
                                        onClick={() => setLightbox(true)}
                                        aria-label="View full screen"
                                        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A96B]/30 bg-[#080D0B]/80 text-[#C6A96B] opacity-100 backdrop-blur-md transition hover:bg-[#C6A96B] hover:text-[#080D0B] sm:opacity-0 sm:group-hover:opacity-100"
                                    >
                                        <Icon name="expand" size={19} />
                                    </button>

                                    <div className="absolute bottom-5 left-5 rounded-lg border border-white/10 bg-[#080D0B]/80 px-4 py-2 text-[10px] uppercase tracking-[.2em] text-[#F5F5F0] backdrop-blur-md">
                                        Project Gallery
                                    </div>

                                </div>

                                {images.length > 1 && (
                                    <>
                                        <div className="mt-6 flex items-center justify-between">

                                            <p className="text-[10px] uppercase tracking-[.2em] text-[#69766F]">
                                                Select a screenshot
                                            </p>

                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() => changeImage(-1)}
                                                    aria-label="Previous image"
                                                    className="po-button flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A96B]/20 bg-[#17231C] text-[#C6A96B] hover:border-[#C6A96B] hover:bg-[#C6A96B] hover:text-[#080D0B]"
                                                >
                                                    <Icon name="left" />
                                                </button>

                                                <button
                                                    onClick={() => changeImage(1)}
                                                    aria-label="Next image"
                                                    className="po-button flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A96B]/20 bg-[#17231C] text-[#C6A96B] hover:border-[#C6A96B] hover:bg-[#C6A96B] hover:text-[#080D0B]"
                                                >
                                                    <Icon name="right" />
                                                </button>

                                            </div>
                                        </div>

                                        <div className="mt-5 flex gap-3 overflow-x-auto pb-3">

                                            {images.map((src, index) => (
                                                <button
                                                    key={`${src}-thumb-${index}`}
                                                    onClick={() => selectImage(index)}
                                                    aria-label={`Show image ${index + 1}`}
                                                    aria-current={index === active}
                                                    className={`po-thumbnail h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 bg-[#17231C] ${
                                                        index === active
                                                            ? "active"
                                                            : "border-[#C6A96B]/10 opacity-50"
                                                    }`}
                                                >
                                                    <img
                                                        src={src}
                                                        alt=""
                                                        className="h-full w-full object-cover"
                                                        loading="lazy"
                                                    />
                                                </button>
                                            ))}

                                        </div>
                                    </>
                                )}

                            </>
                        ) : (
                            <div className="flex h-[350px] items-center justify-center rounded-2xl border border-dashed border-[#C6A96B]/20 bg-[#10251B]/40">

                                <div className="text-center">
                                    <Icon
                                        name="layers"
                                        size={40}
                                        className="mx-auto text-[#C6A96B]/50"
                                    />

                                    <p className="mt-5 text-sm text-[#A4AEA8]">
                                        No screenshots available
                                    </p>
                                </div>

                            </div>
                        )}

                    </div>

                    {/* PROJECT INFORMATION */}

                    <aside className="po-enter po-delay-3 space-y-5 lg:col-span-4 lg:sticky lg:top-8">

                        <div className="po-card rounded-2xl p-6 sm:p-7">

                            <div className="mb-6">
                                <span className="text-[9px] font-semibold uppercase tracking-[.3em] text-[#C6A96B]">
                                    Project Details
                                </span>

                                <h2 className="po-heading mt-3 text-3xl font-semibold text-[#F5F5F0]">
                                    Overview
                                </h2>

                                <div className="mt-5 po-divider" />
                            </div>

                            <div className="flex items-center gap-4 border-b border-white/[0.07] py-5">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C6A96B]/20 bg-[#C6A96B]/[0.07] text-[#C6A96B]">
                                    <Icon name="layers" size={21} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[10px] uppercase tracking-[.18em] text-[#69766F]">
                                        Category
                                    </p>

                                    <p className="mt-1 break-words text-sm font-semibold text-[#F5F5F0]">
                                        {category}
                                    </p>
                                </div>

                            </div>

                            {project.year && (
                                <div className="flex items-center gap-4 border-b border-white/[0.07] py-5">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C6A96B]/20 bg-[#C6A96B]/[0.07] text-[#C6A96B]">
                                        <Icon name="calendar" size={21} />
                                    </div>

                                    <div>
                                        <p className="text-[10px] uppercase tracking-[.18em] text-[#69766F]">
                                            Year
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-[#F5F5F0]">
                                            {project.year}
                                        </p>
                                    </div>

                                </div>
                            )}

                            <div className="pt-7">

                                <div className="flex items-center gap-3">
                                    <Icon
                                        name="code"
                                        size={20}
                                        className="text-[#C6A96B]"
                                    />

                                    <h3 className="po-heading text-xl font-semibold text-[#F5F5F0]">
                                        Technologies
                                    </h3>
                                </div>

                                <p className="mt-2 text-xs leading-6 text-[#69766F]">
                                    Tools and technologies used to build this project.
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">

                                    {technologies.length > 0 ? (
                                        technologies.map((tech, index) => (
                                            <span
                                                key={`${tech}-${index}`}
                                                className="rounded-lg border border-[#C6A96B]/15 bg-[#080D0B]/50 px-3 py-2 text-xs font-medium text-[#A4AEA8] transition hover:border-[#C6A96B]/50 hover:text-[#C6A96B]"
                                            >
                                                {tech}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="text-sm text-[#69766F]">
                                            No technologies listed.
                                        </p>
                                    )}

                                </div>
                            </div>
                        </div>

                        {/* CONTACT CARD */}

                        <div className="relative overflow-hidden rounded-2xl border border-[#C6A96B]/25 bg-gradient-to-br from-[#17231C] to-[#0D1711] p-7">

                            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[#C6A96B]/10" />

                            <div className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#C6A96B]/10" />

                            <div className="relative z-10">

                                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A96B]/30 bg-[#C6A96B]/10 text-[#C6A96B]">
                                    <Icon name="sparkle" size={21} />
                                </div>

                                <span className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#C6A96B]">
                                    Let's Connect
                                </span>

                                <h3 className="po-heading mt-3 text-2xl font-semibold leading-snug text-[#F5F5F0]">
                                    Have an idea in mind?
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#A4AEA8]">
                                    Interested in this project or have an idea
                                    for collaboration? Let's create something
                                    meaningful together.
                                </p>

                                <button
                                    onClick={() => navigate("/contact")}
                                    className="po-button mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#C6A96B] px-5 py-4 text-sm font-semibold text-[#080D0B] hover:bg-[#F5F5F0]"
                                >
                                    Contact Me
                                    <Icon name="arrow" size={17} />
                                </button>

                            </div>
                        </div>

                    </aside>
                </section>

                {/* FULL PROJECT DESCRIPTION */}

                <section className="po-enter po-delay-4 mt-24 border-t border-[#C6A96B]/15 pt-14 md:mt-28">

                    <div className="grid gap-10 md:grid-cols-12 md:gap-14">

                        <div className="md:col-span-4">

                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-8 bg-[#C6A96B]" />

                                <span className="text-[9px] font-semibold uppercase tracking-[.3em] text-[#C6A96B]">
                                    The Story
                                </span>
                            </div>

                            <h2 className="po-heading text-4xl font-semibold leading-tight text-[#F5F5F0] sm:text-5xl">
                                Behind the
                                <span className="po-gradient mt-2 block italic">
                                    Project.
                                </span>
                            </h2>

                            <p className="mt-5 text-xs leading-7 text-[#69766F]">
                                A closer look at the thinking, purpose
                                and development behind this work.
                            </p>

                        </div>

                        <div className="md:col-span-8">

                            <div className="rounded-2xl border border-[#C6A96B]/10 bg-[#10251B]/30 p-6 sm:p-9">

                                <div className="mb-6 flex items-center gap-3">
                                    <span className="h-8 w-1 rounded-full bg-[#C6A96B]" />

                                    <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#C6A96B]">
                                        Project Description
                                    </span>
                                </div>

                                <p className="whitespace-pre-line text-sm leading-8 text-[#A4AEA8] sm:text-base sm:leading-9">
                                    {project.projectSummary ||
                                        "No project description available."}
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* BOTTOM NAVIGATION */}

                <div className="mt-20 flex flex-col gap-6 border-t border-[#C6A96B]/15 pt-8 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <p className="po-heading text-xl italic text-[#F5F5F0]">
                            Thank you for exploring.
                        </p>

                        <p className="mt-2 text-xs text-[#69766F]">
                            More projects, ideas and creations await.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate(-1)}
                        className="po-button inline-flex items-center gap-3 self-start rounded-xl border border-[#C6A96B]/25 px-5 py-3 text-sm font-semibold text-[#C6A96B] hover:border-[#C6A96B] hover:bg-[#C6A96B] hover:text-[#080D0B] sm:self-auto"
                    >
                        <Icon name="back" size={17} />
                        Back to Projects
                    </button>

                </div>

                <div className="mt-16 flex items-center justify-center gap-4">
                    <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C6A96B]/50" />
                    <span className="h-2 w-2 rotate-45 border border-[#C6A96B]/70" />
                    <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A96B]/50" />
                </div>

            </main>

            {/* FULLSCREEN IMAGE LIGHTBOX */}

            {lightbox && images.length > 0 && (
                <div
                    className="po-lightbox fixed inset-0 z-[100] flex items-center justify-center bg-[#050906]/[0.97] p-4 backdrop-blur-xl sm:p-8"
                    onClick={() => setLightbox(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image preview"
                >

                    <button
                        onClick={() => setLightbox(false)}
                        aria-label="Close image preview"
                        className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A96B]/30 bg-[#17231C] text-[#C6A96B] transition hover:bg-[#C6A96B] hover:text-[#080D0B]"
                    >
                        <Icon name="close" size={22} />
                    </button>

                    <div className="absolute left-5 top-7 text-xs font-medium uppercase tracking-[.2em] text-[#C6A96B]">
                        {String(active + 1).padStart(2, "0")}
                        <span className="mx-2 text-[#69766F]">/</span>
                        {String(images.length).padStart(2, "0")}
                    </div>

                    {images.length > 1 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                changeImage(-1);
                            }}
                            aria-label="Previous image"
                            className="absolute left-3 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-[#17231C]/90 text-[#C6A96B] transition hover:bg-[#C6A96B] hover:text-[#080D0B] sm:left-8 sm:h-14 sm:w-14"
                        >
                            <Icon name="left" size={24} />
                        </button>
                    )}

                    <img
                        src={images[active]}
                        alt={`${project.projectName} full-screen preview`}
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[85vh] max-w-[85vw] rounded-xl object-contain shadow-2xl"
                    />

                    {images.length > 1 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                changeImage(1);
                            }}
                            aria-label="Next image"
                            className="absolute right-3 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-[#17231C]/90 text-[#C6A96B] transition hover:bg-[#C6A96B] hover:text-[#080D0B] sm:right-8 sm:h-14 sm:w-14"
                        >
                            <Icon name="right" size={24} />
                        </button>
                    )}

                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
                        <p className="text-xs font-medium tracking-[.15em] text-[#F5F5F0]">
                            {project.projectName}
                        </p>

                        <p className="mt-2 text-[9px] uppercase tracking-[.2em] text-[#69766F]">
                            Use arrow keys to navigate · Esc to close
                        </p>
                    </div>

                </div>
            )}

        </div>
    );
};

export default ProjectOverview;
