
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
        <div className="min-h-screen bg-[#080D0B] text-[#F5F5F0]">

            <Routes>
                <Route element={<Layout />}>

                    <Route
                        index
                        element={<Navigate to="projects" replace />}
                    />

                    <Route
                        path="projects"
                        element={<ProjectTable />}
                    />

                    <Route
                        path="projects/addprojects"
                        element={<AdminProjectForm />}
                    />

                    <Route
                        path="projects/editproject"
                        element={<AdminEditprojectForm />}
                    />

                    <Route
                        path="messages"
                        element={<AdminMessages />}
                    />

                </Route>
            </Routes>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="dark"
                newestOnTop
                pauseOnHover
            />

        </div>
    );
};

export default AdminHomePage;
