
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
  FolderOpenIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ProjectTable = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  const fetchProjects = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API_URL}/api/projects`);

      setProjects(res.data.projects || []);
    } catch (err) {
      console.error("Error fetching projects:", err);
      toast.error("Failed to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleEdit = (project) => {
    navigate("/admin/projects/editproject", {
      state: { project },
    });
  };

  const handleDelete = async (projectId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      setDeletingId(projectId);

      await axios.delete(`${API_URL}/api/projects/${projectId}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
        },
      });

      toast.success("Project deleted successfully!");

      setProjects((prev) =>
        prev.filter((project) => project.projectId !== projectId)
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete project"
      );
      console.error("Delete error:", err);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-[#A4AEA8]">
        <div className="w-9 h-9 border-2 border-[#C6A96B] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen text-[#F5F5F0]">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">

        <div>
          <div className="flex items-center gap-2 text-[#C6A96B] mb-2">
            <FolderOpenIcon className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Portfolio Management
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F0]">
            Projects
          </h1>

          <p className="text-sm text-[#A4AEA8] mt-2">
            Manage, update and organize your portfolio projects.
          </p>
        </div>

        <Link
          to="/admin/projects/addprojects"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C6A96B] text-[#080D0B] font-semibold text-sm hover:bg-[#D7BB83] transition-all duration-200 shadow-lg shadow-black/20"
        >
          <PlusIcon className="w-5 h-5" />
          Add New Project
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">

        <div className="bg-[#0D1711] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#A4AEA8]">Total Projects</p>
              <h2 className="text-3xl font-semibold mt-2 text-[#F5F5F0]">
                {projects.length}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-[#C6A96B]/10 flex items-center justify-center">
              <FolderOpenIcon className="w-6 h-6 text-[#C6A96B]" />
            </div>
          </div>
        </div>

        <div className="bg-[#0D1711] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#A4AEA8]">Featured Projects</p>
              <h2 className="text-3xl font-semibold mt-2 text-[#F5F5F0]">
                {projects.filter((project) => project.isFeatured).length}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-[#C6A96B]/10 flex items-center justify-center">
              <CodeBracketIcon className="w-6 h-6 text-[#C6A96B]" />
            </div>
          </div>
        </div>

      </div>

      {/* Empty State */}
      {projects.length === 0 ? (
        <div className="bg-[#0D1711] border border-white/10 rounded-2xl p-10 text-center">
          <FolderOpenIcon className="w-12 h-12 text-[#C6A96B] mx-auto mb-4" />

          <h2 className="text-lg font-semibold text-[#F5F5F0]">
            No projects found
          </h2>

          <p className="text-sm text-[#A4AEA8] mt-2 mb-6">
            Start building your portfolio by adding your first project.
          </p>

          <Link
            to="/admin/projects/addprojects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C6A96B] text-[#080D0B] font-semibold text-sm hover:bg-[#D7BB83] transition"
          >
            <PlusIcon className="w-5 h-5" />
            Add Project
          </Link>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden xl:block bg-[#0D1711] border border-white/10 rounded-2xl overflow-hidden">

            <div className="px-6 py-5 border-b border-white/10">
              <h2 className="font-semibold text-[#F5F5F0]">
                All Projects
              </h2>
              <p className="text-xs text-[#A4AEA8] mt-1">
                Your complete portfolio project collection
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#17231C] text-[#A4AEA8] text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-4">Project</th>
                    <th className="px-5 py-4">Description</th>
                    <th className="px-5 py-4">Technologies</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Links</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {projects.map((project) => (
                    <tr
                      key={project.projectId}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="px-5 py-5">
                        <div className="font-semibold text-[#F5F5F0]">
                          {project.projectName}
                        </div>

                        <div className="text-xs text-[#A4AEA8] mt-1">
                          ID: {project.projectId}
                        </div>

                        {project.isFeatured && (
                          <span className="inline-block mt-2 text-[10px] uppercase tracking-wider text-[#C6A96B] bg-[#C6A96B]/10 px-2 py-1 rounded-md">
                            Featured
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-5 max-w-[250px]">
                        <p className="text-[#A4AEA8] line-clamp-3">
                          {project.description}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex flex-wrap gap-1.5 max-w-[220px]">
                          {(project.technologies || []).map((tech, index) => (
                            <span
                              key={`${tech}-${index}`}
                              className="text-xs px-2 py-1 rounded-md bg-[#17231C] text-[#C6A96B] border border-white/5"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-5 py-5">
                        <span className="text-xs px-3 py-1.5 rounded-full bg-[#17231C] text-[#F5F5F0] border border-white/10">
                          {project.category}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex flex-col gap-2">
                          {project.projectUrl && (
                            <a
                              href={project.projectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 text-[#C6A96B] hover:text-[#F5F5F0] transition"
                            >
                              Live Site
                              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 text-[#A4AEA8] hover:text-[#F5F5F0] transition"
                            >
                              GitHub
                              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleEdit(project)}
                            className="p-2 rounded-lg text-[#C6A96B] hover:bg-[#C6A96B]/10 transition"
                            title="Edit project"
                          >
                            <PencilSquareIcon className="w-5 h-5" />
                          </button>

                          <button
                            onClick={() => handleDelete(project.projectId)}
                            disabled={deletingId === project.projectId}
                            className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition disabled:opacity-40"
                            title="Delete project"
                          >
                            {deletingId === project.projectId ? (
                              <span className="block w-5 h-5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <TrashIcon className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile and Tablet Project Cards */}
          <div className="xl:hidden space-y-4">

            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[#F5F5F0]">
                All Projects
              </h2>
              <span className="text-xs text-[#A4AEA8]">
                {projects.length} projects
              </span>
            </div>

            {projects.map((project) => (
              <div
                key={project.projectId}
                className="bg-[#0D1711] border border-white/10 rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">

                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#F5F5F0] break-words">
                      {project.projectName}
                    </h3>

                    <p className="text-xs text-[#A4AEA8] mt-1">
                      ID: {project.projectId}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleEdit(project)}
                      className="p-2 rounded-lg text-[#C6A96B] hover:bg-[#C6A96B]/10 transition"
                      title="Edit project"
                    >
                      <PencilSquareIcon className="w-5 h-5" />
                    </button>

                    <button
                      onClick={() => handleDelete(project.projectId)}
                      disabled={deletingId === project.projectId}
                      className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition disabled:opacity-40"
                      title="Delete project"
                    >
                      {deletingId === project.projectId ? (
                        <span className="block w-5 h-5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <TrashIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {project.isFeatured && (
                  <span className="inline-block mt-3 text-[10px] uppercase tracking-wider text-[#C6A96B] bg-[#C6A96B]/10 px-2 py-1 rounded-md">
                    Featured Project
                  </span>
                )}

                <p className="text-sm text-[#A4AEA8] mt-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-4">
                  <p className="text-xs text-[#A4AEA8] uppercase tracking-wider mb-2">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {(project.technologies || []).map((tech, index) => (
                      <span
                        key={`${tech}-${index}`}
                        className="text-xs px-2.5 py-1 rounded-md bg-[#17231C] text-[#C6A96B] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-white/10">

                  <span className="text-xs text-[#A4AEA8]">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-4">
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#C6A96B] flex items-center gap-1"
                      >
                        Live Site
                        <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#A4AEA8] flex items-center gap-1"
                      >
                        GitHub
                        <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectTable;
