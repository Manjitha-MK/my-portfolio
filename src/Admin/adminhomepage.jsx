
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Layout from "./Layout";
import ProjectTable from "./Adminprojecttable";
import AdminProjectForm from "./AdminProjectsForm";
import AdminEditprojectForm from "./AdminEditprojectForm";
import AdminMessages from "./AdminMessages";

const AdminHomePage = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">

            <Routes>
                <Route element={<Layout />}>

                    {/* Default Admin Page */}
                    <Route
                        index
                        element={<Navigate to="projects" replace />}
                    />

                    {/* Projects */}
                    <Route
                        path="projects"
                        element={<ProjectTable />}
                    />

                    {/* Add Project */}
                    <Route
                        path="projects/addprojects"
                        element={<AdminProjectForm />}
                    />

                    {/* Edit Project */}
                    <Route
                        path="projects/editproject"
                        element={<AdminEditprojectForm />}
                    />

                    {/* Contact Messages */}
                    <Route 
                        path="messages"
                        element={<AdminMessages />}
                    />

                </Route>
            </Routes>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="colored"
            />

        </div>
    );
};

export default AdminHomePage;
