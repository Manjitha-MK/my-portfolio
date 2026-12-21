
import {
    BrowserRouter,
    Route,
    Routes,
    useLocation,
    Navigate
} from "react-router-dom";

import { useEffect } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import AdminHomePage from "./Admin/adminhomepage";
import AdminLogin from "./Admin/AdminLogin";
import ProtectedRoute from "./Admin/ProtectRoute";

import ProjectOverview from "./components/ProjectOverview";
import AllProjects from "./components/AllProjects";
import ScrollToTop from "./components/ScrollToTop";


function ScrollToSectionOnLoad() {
    const location = useLocation();

    useEffect(() => {
        const sectionId = location.state?.scrollTo;

        if (!sectionId) return;

        const timer = setTimeout(() => {
            const section = document.getElementById(sectionId);

            if (section) {
                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }, 100);

        return () => clearTimeout(timer);

    }, [location]);

    return null;
}


// Portfolio Layout
function PortfolioLayout() {
    return (
        <div className="min-h-screen bg-[#080D19] text-white font-sans">

            <ScrollToSectionOnLoad />

            <Navbar />

            <main className="pt-0">

                <section id="home" className="scroll-mt-20">
                    <Hero />
                </section>

                <section id="about" className="scroll-mt-20">
                    <About />
                </section>

                <section id="projects" className="scroll-mt-20">
                    <Projects />
                </section>

                <section id="contact" className="scroll-mt-20">
                    <Contact />
                </section>

            </main>

            <Footer />

        </div>
    );
}


// Main Application
function App() {
    return (
        <BrowserRouter>

            <ScrollToTop />

            <Routes>

                {/* Admin Login - Public */}
                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                {/* Protected Admin Dashboard */}
                <Route
                    path="/admin/*"
                    element={
                        <ProtectedRoute>
                            <AdminHomePage />
                        </ProtectedRoute>
                    }
                />

                {/* Portfolio */}
                <Route
                    path="/"
                    element={<PortfolioLayout />}
                />

                {/* Project Details */}
                <Route
                    path="/projectInfo/:id"
                    element={<ProjectOverview />}
                />

                {/* All Projects */}
                <Route
                    path="/allprojects"
                    element={<AllProjects />}
                />

                {/* Unknown URLs */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
