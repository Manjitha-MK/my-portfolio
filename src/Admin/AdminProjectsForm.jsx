
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
    FiArrowLeft,
    FiPlus,
    FiX,
    FiUploadCloud,
    FiStar,
    FiGithub,
    FiExternalLink,
    FiFolder,
    FiCode,
} from "react-icons/fi";

const AdminProjectForm = () => {
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    const [projectId, setProjectId] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [summary, setSummary] = useState("");
    const [category, setCategory] = useState("");
    const [technologies, setTechnologies] = useState([]);
    const [projectUrl, setProjectUrl] = useState("");
    const [githubUrl, setGithubUrl] = useState("");
    const [newTech, setNewTech] = useState("");
    const [images, setImages] = useState([]);
    const [isFeatured, setIsFeatured] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleTechAdd = () => {
        const trimmed = newTech.trim();

        if (trimmed && !technologies.includes(trimmed)) {
            setTechnologies([...technologies, trimmed]);
            setNewTech("");
        }
    };

    const handleTechRemove = (tech) => {
        setTechnologies(technologies.filter((t) => t !== tech));
    };

    const cleanUrl = (url) => {
        const trimmed = url.trim();
        return trimmed === "" ? "" : trimmed;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !projectId.trim() ||
            !title.trim() ||
            !description.trim() ||
            !category ||
            !technologies.length
        ) {
            toast.error("Please fill all required fields");
            return;
        }

        const formData = new FormData();

        formData.append("projectId", projectId.trim());
        formData.append("projectName", title.trim());
        formData.append("description", description.trim());
        formData.append("projectSummary", summary.trim());
        formData.append("category", category);
        formData.append("projectUrl", cleanUrl(projectUrl));
        formData.append("githubUrl", cleanUrl(githubUrl));
        formData.append("isFeatured", isFeatured);

        technologies.forEach((tech) => {
            formData.append("technologies", tech);
        });

        images.forEach((img) => {
            formData.append("images", img);
        });

        try {
            setLoading(true);

            const token = sessionStorage.getItem("adminToken");

            if (!token) {
                toast.error("Please login as admin first");
                navigate("/admin/login");
                return;
            }

            const response = await axios.post(
                `${API_URL}/api/projects`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (response.status === 201 || response.status === 200) {
                toast.success("Project created successfully!");
                navigate("/admin/projects");
            }

        } catch (err) {
            console.error("API error:", err.response?.data || err);

            toast.error(
                err.response?.data?.message || "Failed to create project"
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass = `
        mt-2 w-full rounded-xl border border-white/10
        bg-[#080D0B] px-4 py-3 text-sm text-[#F5F5F0]
        placeholder:text-gray-600 outline-none
        transition duration-200
        focus:border-[#C6A96B]/60
        focus:ring-2 focus:ring-[#C6A96B]/10
    `;

    const labelClass = "text-sm font-medium text-[#D7DED9]";

    return (
        <div className="space-y-7 pb-10">

            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <button
                        type="button"
                        onClick={() => navigate("/admin/projects")}
                        className="mb-4 flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#C6A96B]"
                    >
                        <FiArrowLeft />
                        Back to Projects
                    </button>

                    <h1 className="text-2xl font-bold tracking-tight text-[#F5F5F0] sm:text-3xl">
                        Create New Project
                    </h1>

                    <p className="mt-2 text-sm text-[#A4AEA8]">
                        Add a new project to your portfolio.
                    </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center self-start rounded-xl border border-[#C6A96B]/20 bg-[#C6A96B]/10">
                    <FiFolder className="text-2xl text-[#C6A96B]" />
                </div>

            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1711] shadow-xl shadow-black/20"
            >

                <div className="space-y-9 p-4 sm:p-6 lg:p-8">

                    {/* Basic Information */}
                    <section className="space-y-6">

                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-lg font-semibold text-[#F5F5F0]">
                                Project Information
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Enter the basic details of your project.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                            {/* Project ID */}
                            <div>
                                <label htmlFor="projectId" className={labelClass}>
                                    Project ID <span className="text-red-400">*</span>
                                </label>

                                <input
                                    id="projectId"
                                    type="text"
                                    value={projectId}
                                    onChange={(e) => setProjectId(e.target.value)}
                                    placeholder="e.g. PRJ001"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            {/* Project Title */}
                            <div>
                                <label htmlFor="title" className={labelClass}>
                                    Project Title <span className="text-red-400">*</span>
                                </label>

                                <input
                                    id="title"
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Enter project title"
                                    className={inputClass}
                                    required
                                />
                            </div>

                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className={labelClass}>
                                Project Description <span className="text-red-400">*</span>
                            </label>

                            <textarea
                                id="description"
                                rows={6}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Describe your project, its features, functionality and technologies..."
                                className={`${inputClass} resize-y`}
                                required
                            />

                            <p className="mt-2 text-xs text-gray-500">
                                Provide a detailed explanation of your project.
                            </p>
                        </div>

                        {/* Summary */}
                        <div>
                            <label htmlFor="summary" className={labelClass}>
                                Project Summary
                            </label>

                            <textarea
                                id="summary"
                                rows={3}
                                value={summary}
                                onChange={(e) => setSummary(e.target.value)}
                                placeholder="Write a short summary of your project..."
                                className={`${inputClass} resize-y`}
                            />
                        </div>

                    </section>


                    {/* Category and Technologies */}
                    <section className="space-y-6">

                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-lg font-semibold text-[#F5F5F0]">
                                Category & Technologies
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Organize your project and add its tech stack.
                            </p>
                        </div>

                        {/* Category */}
                        <div>
                            <label htmlFor="category" className={labelClass}>
                                Project Category <span className="text-red-400">*</span>
                            </label>

                            <select
                                id="category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className={inputClass}
                                required
                            >
                                <option value="" className="bg-[#0D1711]">
                                    Select a category
                                </option>

                                <option value="Web Development">Web Development</option>
                                <option value="Mobile App">Mobile App</option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value="Machine Learning">Machine Learning</option>
                                <option value="Data Science">Data Science</option>
                                <option value="Windows Form Application">
                                    Windows Form Application
                                </option>
                            </select>
                        </div>

                        {/* Technologies */}
                        <div>

                            <label htmlFor="newTech" className={labelClass}>
                                Technologies <span className="text-red-400">*</span>
                            </label>

                            <div className="mt-2 flex flex-col gap-2 sm:flex-row">

                                <input
                                    id="newTech"
                                    type="text"
                                    value={newTech}
                                    onChange={(e) => setNewTech(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();
                                            handleTechAdd();
                                        }
                                    }}
                                    placeholder="e.g. React, Node.js, MongoDB"
                                    className={`${inputClass} mt-0 min-w-0 flex-1`}
                                />

                                <button
                                    type="button"
                                    onClick={handleTechAdd}
                                    disabled={!newTech.trim()}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[#C6A96B] px-5 py-3 text-sm font-semibold text-[#080D0B] transition hover:bg-[#D8BD87] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <FiPlus />
                                    Add
                                </button>

                            </div>

                            {/* Technology Tags */}
                            <div className="mt-4 flex flex-wrap gap-2">

                                {technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="inline-flex items-center gap-2 rounded-lg border border-[#C6A96B]/20 bg-[#C6A96B]/10 px-3 py-2 text-xs font-medium text-[#D8BD87]"
                                    >
                                        <FiCode />
                                        {tech}

                                        <button
                                            type="button"
                                            onClick={() => handleTechRemove(tech)}
                                            className="ml-1 rounded-full p-0.5 transition hover:bg-red-500/20 hover:text-red-400"
                                            aria-label={`Remove ${tech}`}
                                        >
                                            <FiX size={14} />
                                        </button>
                                    </span>
                                ))}

                                {technologies.length === 0 && (
                                    <p className="text-xs text-gray-500">
                                        No technologies added yet.
                                    </p>
                                )}

                            </div>

                        </div>

                    </section>


                    {/* Project Links */}
                    <section className="space-y-6">

                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-lg font-semibold text-[#F5F5F0]">
                                Project Links
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Add links to your live project and source code.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                            <div>
                                <label htmlFor="projectUrl" className={labelClass}>
                                    <span className="inline-flex items-center gap-2">
                                        <FiExternalLink className="text-[#C6A96B]" />
                                        Live Project URL
                                    </span>
                                </label>

                                <input
                                    id="projectUrl"
                                    type="url"
                                    value={projectUrl}
                                    onChange={(e) => setProjectUrl(e.target.value)}
                                    placeholder="https://example.com"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="githubUrl" className={labelClass}>
                                    <span className="inline-flex items-center gap-2">
                                        <FiGithub className="text-[#C6A96B]" />
                                        GitHub Repository URL
                                    </span>
                                </label>

                                <input
                                    id="githubUrl"
                                    type="url"
                                    value={githubUrl}
                                    onChange={(e) => setGithubUrl(e.target.value)}
                                    placeholder="https://github.com/username/repository"
                                    className={inputClass}
                                />
                            </div>

                        </div>

                    </section>


                    {/* Images */}
                    <section className="space-y-5">

                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-lg font-semibold text-[#F5F5F0]">
                                Project Images
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Upload screenshots or images of your project.
                            </p>
                        </div>

                        <label
                            htmlFor="images"
                            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080D0B]/60 px-4 py-10 text-center transition hover:border-[#C6A96B]/50 hover:bg-[#C6A96B]/5"
                        >

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#C6A96B]/10">
                                <FiUploadCloud className="text-3xl text-[#C6A96B]" />
                            </div>

                            <p className="text-sm font-semibold text-[#F5F5F0]">
                                Click to upload project images
                            </p>

                            <p className="mt-2 text-xs text-gray-500">
                                PNG, JPG, JPEG or WEBP
                            </p>

                            <input
                                id="images"
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={(e) => setImages(Array.from(e.target.files || []))}
                                className="hidden"
                            />

                        </label>

                        {images.length > 0 && (
                            <div className="space-y-2">

                                <p className="text-xs font-medium text-[#A4AEA8]">
                                    {images.length} image(s) selected
                                </p>

                                <div className="space-y-2">
                                    {images.map((img, index) => (
                                        <div
                                            key={`${img.name}-${index}`}
                                            className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#080D0B] px-3 py-2"
                                        >
                                            <span className="min-w-0 truncate text-xs text-gray-300">
                                                {img.name}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() => setImages(images.filter((_, i) => i !== index))}
                                                className="shrink-0 rounded-lg p-2 text-red-400 transition hover:bg-red-500/10"
                                                aria-label={`Remove ${img.name}`}
                                            >
                                                <FiX />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                            </div>
                        )}

                    </section>


                    {/* Featured Project */}
                    <section className="rounded-xl border border-[#C6A96B]/20 bg-[#C6A96B]/5 p-4 sm:p-5">

                        <label className="flex cursor-pointer items-start gap-3">

                            <input
                                type="checkbox"
                                checked={isFeatured}
                                onChange={(e) => setIsFeatured(e.target.checked)}
                                className="mt-1 h-4 w-4 shrink-0 accent-[#C6A96B]"
                            />

                            <div>
                                <span className="flex items-center gap-2 text-sm font-semibold text-[#F5F5F0]">
                                    <FiStar className="text-[#C6A96B]" />
                                    Feature this project
                                </span>

                                <p className="mt-1 text-xs leading-relaxed text-gray-400">
                                    Highlight this project on your portfolio homepage.
                                </p>
                            </div>

                        </label>

                    </section>

                </div>


                {/* Form Footer */}
                <div className="flex flex-col-reverse gap-3 border-t border-white/10 bg-[#080D0B]/50 p-4 sm:flex-row sm:justify-end sm:p-6">

                    <button
                        type="button"
                        onClick={() => navigate("/admin/projects")}
                        disabled={loading}
                        className="rounded-xl border border-white/15 px-6 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#C6A96B] px-7 py-3 text-sm font-bold text-[#080D0B] transition hover:bg-[#D8BD87] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <FiPlus />

                        {loading ? "Creating Project..." : "Create Project"}
                    </button>

                </div>

            </form>

        </div>
    );
};

export default AdminProjectForm;
