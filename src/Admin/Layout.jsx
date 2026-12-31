
import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { FiMenu } from "react-icons/fi";

const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    // Close mobile sidebar after navigation
    useEffect(() => {
        setSidebarOpen(false);
    }, [location.pathname]);

    // Prevent background scrolling when mobile sidebar is open
    useEffect(() => {
        document.body.style.overflow = sidebarOpen
            ? "hidden"
            : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [sidebarOpen]);

    return (
        <div className="flex h-screen overflow-hidden bg-[#080D0B] text-[#F5F5F0]">

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

                {/* Mobile Header */}
                <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#0D1711] px-4 md:hidden">

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-lg p-2 text-[#C6A96B] transition hover:bg-white/10"
                            aria-label="Open navigation menu"
                        >
                            <FiMenu size={24} />
                        </button>

                        <h1 className="text-lg font-semibold tracking-wide">
                            Admin <span className="text-[#C6A96B]">Panel</span>
                        </h1>
                    </div>

                    <div className="h-2 w-2 rounded-full bg-[#C6A96B]" />
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto bg-[#080D0B] p-4 sm:p-6 lg:p-8">

                    <div className="mx-auto w-full max-w-7xl">

                        <Outlet />

                    </div>

                </main>
            </div>
        </div>
    );
};

export default Layout;
