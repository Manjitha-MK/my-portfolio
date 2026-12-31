
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
    FiImage,
} from "react-icons/fi";

const AdminEditprojectForm = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const project = location.state?.project;
    const API_URL = import.meta.env.VITE_API_URL;

    const [projectId, setProjectId] = useState(project?.projectId || "");
    const [title, setTitle] = useState(project?.projectName || "");
    const [description, setDescription] = useState(project?.description || "");
    const [summary, setSummary] = useState(project?.projectSummary || "");
    const [category, setCategory] = useState(project?.category || "");
    const [technologies, setTechnologies] = useState(
        project?.technologies || []
    );

    const [projectUrl, setProjectUrl] = useState(project?.projectUrl || "");
    const [githubUrl, setGithubUrl] = useState(project?.githubUrl || "");

    const [existingImages, setExistingImages] = useState(
        project?.Images || []
    );

    const [newImages, setNewImages] = useState([]);
    const [newTech, setNewTech] = useState("");
    const [isFeatured, setIsFeatured] = useState(
        project?.isFeatured || false
    );

    const [loading, setLoading] = useState(false);

    // Check project availability
    useEffect(() => {
        if (!project) {
            toast.error("Project information not found");
            navigate("/admin/projects", { replace: true });
        }
    }, [project, navigate]);

    const inputClass = `
        mt-2 w-full rounded-xl border border-white/10
        bg-[#080D0B] px-4 py-3 text-sm text-[#F5F5F0]
        placeholder:text-gray-600 outline-none
        transition duration-200
        focus:border-[#C6A96B]/60
        focus:ring-2 focus:ring-[#C6A96B]/10
    `;

    const labelClass = "text-sm font-medium text-[#D7DED9]";

    // Add technology
    const handleTechAdd = () => {
        const trimmed = newTech.trim();

        if (trimmed && !technologies.includes(trimmed)) {
            setTechnologies([...technologies, trimmed]);
            setNewTech("");
        }
    };

    // Remove technology
    const handleTechRemove = (tech) => {
        setTechnologies(technologies.filter((t) => t !== tech));
    };

    // Add new images
    const handleImageChange = (e) => {
        const selectedFiles = Array.from(e.target.files || []);

        setNewImages((prev) => [...prev, ...selectedFiles]);

        e.target.value = "";
    };

    // Remove existing image
    const handleExistingImageRemove = (image) => {
        setExistingImages((prev) =>
            prev.filter((img) => img !== image)
        );
    };

    // Remove newly selected image
    const handleNewImageRemove = (index) => {
        setNewImages((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    // Update project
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

        try {
            setLoading(true);

            const token = sessionStorage.getItem("adminToken");

            if (!token) {
                toast.error("Please login as admin first");
                navigate("/admin/login");
                return;
            }

            const formData = new FormData();

            formData.append("projectId", projectId.trim());
            formData.append("projectName", title.trim());
            formData.append("description", description.trim());
            formData.append("projectSummary", summary.trim());
            formData.append("category", category);
            formData.append("projectUrl", projectUrl.trim());
            formData.append("githubUrl", githubUrl.trim());
            formData.append("isFeatured", isFeatured ? "true" : "false");

            technologies.forEach((tech) => {
                formData.append("technologies", tech);
            });

            formData.append(
                "existingImages",
                JSON.stringify(existingImages)
            );

            newImages.forEach((file) => {
                formData.append("newImages", file);
            });

            const response = await axios.put(
                `${API_URL}/api/projects/${project.projectId}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (response.status === 200 || response.status === 201) {
                toast.success("Project updated successfully!");
                navigate("/admin/projects");
            }

        } catch (err) {
            console.error(
                "UPDATE ERROR:",
                err.response?.data || err
            );

            toast.error(
                err.response?.data?.message ||
                "Failed to update project"
            );

        } finally {
            setLoading(false);
        }
    };

    if (!project) return null;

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
                        Update Project
                    </h1>

                    <p className="mt-2 text-sm text-[#A4AEA8]">
                        Edit and manage your portfolio project.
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

                    {/* Project Information */}
                    <section className="space-y-6">

                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-lg font-semibold text-[#F5F5F0]">
                                Project Information
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Update your project's basic information.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                            <div>
                                <label htmlFor="projectId" className={labelClass}>
                                    Project ID *
                                </label>

                                <input
                                    id="projectId"
                                    type="text"
                                    value={projectId}
                                    onChange={(e) => setProjectId(e.target.value)}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="title" className={labelClass}>
                                    Project Title *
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

                        <div>
                            <label htmlFor="description" className={labelClass}>
                                Project Description *
                            </label>

                            <textarea
                                id="description"
                                rows={6}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Describe your project..."
                                className={`${inputClass} resize-y`}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="summary" className={labelClass}>
                                Project Summary
                            </label>

                            <textarea
                                id="summary"
                                rows={3}
                                value={summary}
                                onChange={(e) => setSummary(e.target.value)}
                                placeholder="Write a short project summary..."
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
                                Manage your project category and tech stack.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="category" className={labelClass}>
                                Project Category *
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

                        <div>
                            <label htmlFor="newTech" className={labelClass}>
                                Technologies *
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
                                    placeholder="Add a technology"
                                    className={`${inputClass} mt-0 min-w-0 flex-1`}
                                />

                                <button
                                    type="button"
                                    onClick={handleTechAdd}
                                    disabled={!newTech.trim()}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[#C6A96B] px-5 py-3 text-sm font-semibold text-[#080D0B] transition hover:bg-[#D8BD87] disabled:opacity-40"
                                >
                                    <FiPlus />
                                    Add
                                </button>

                            </div>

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
                                            className="rounded-full p-0.5 hover:bg-red-500/20 hover:text-red-400"
                                            aria-label={`Remove ${tech}`}
                                        >
                                            <FiX size={14} />
                                        </button>
                                    </span>
                                ))}

                                {technologies.length === 0 && (
                                    <p className="text-xs text-gray-500">
                                        No technologies added.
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


                    {/* Existing Images */}
                    <section className="space-y-5">

                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-lg font-semibold text-[#F5F5F0]">
                                Existing Project Images
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Remove images you no longer want to display.
                            </p>
                        </div>

                        {existingImages.length > 0 ? (

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

                                {existingImages.map((img, index) => (
                                    <div
                                        key={`${img}-${index}`}
                                        className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#080D0B]"
                                    >

                                        <img
                                            src={img}
                                            alt={`Project image ${index + 1}`}
                                            className="h-32 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-40"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => handleExistingImageRemove(img)}
                                            className="absolute right-2 top-2 rounded-lg bg-red-500 p-2 text-white shadow-lg transition hover:bg-red-600"
                                            aria-label="Remove existing image"
                                        >
                                            <FiX />
                                        </button>

                                    </div>
                                ))}

                            </div>

                        ) : (

                            <div className="rounded-xl border border-dashed border-white/10 p-8 text-center">
                                <FiImage className="mx-auto text-3xl text-gray-500" />

                                <p className="mt-2 text-sm text-gray-500">
                                    No existing images.
                                </p>
                            </div>

                        )}

                    </section>


                    {/* New Images */}
                    <section className="space-y-5">

                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-lg font-semibold text-[#F5F5F0]">
                                Upload New Images
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Add additional screenshots or project images.
                            </p>
                        </div>

                        <label
                            htmlFor="newImages"
                            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080D0B]/60 px-4 py-10 text-center transition hover:border-[#C6A96B]/50 hover:bg-[#C6A96B]/5"
                        >

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#C6A96B]/10">
                                <FiUploadCloud className="text-3xl text-[#C6A96B]" />
                            </div>

                            <p className="text-sm font-semibold text-[#F5F5F0]">
                                Click to upload new images
                            </p>

                            <p className="mt-2 text-xs text-gray-500">
                                PNG, JPG, JPEG or WEBP
                            </p>

                            <input
                                id="newImages"
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                            />

                        </label>

                        {newImages.length > 0 && (
                            <div className="space-y-2">

                                <p className="text-xs font-medium text-[#A4AEA8]">
                                    {newImages.length} new image(s) selected
                                </p>

                                {newImages.map((file, index) => (
                                    <div
                                        key={`${file.name}-${index}`}
                                        className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#080D0B] px-3 py-2"
                                    >
                                        <span className="min-w-0 truncate text-xs text-gray-300">
                                            {file.name}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => handleNewImageRemove(index)}
                                            className="shrink-0 rounded-lg p-2 text-red-400 transition hover:bg-red-500/10"
                                            aria-label={`Remove ${file.name}`}
                                        >
                                            <FiX />
                                        </button>
                                    </div>
                                ))}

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

                                <p className="mt-1 text-xs text-gray-400">
                                    Highlight this project on your portfolio homepage.
                                </p>
                            </div>

                        </label>

                    </section>

                </div>


                {/* Footer */}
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
                        <FiFolder />

                        {loading ? "Updating Project..." : "Update Project"}
                    </button>

                </div>

            </form>

        </div>
    );
};

export default AdminEditprojectForm;
