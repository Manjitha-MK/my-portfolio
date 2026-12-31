
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
    HomeIcon,
    BriefcaseIcon,
    DocumentTextIcon,
    ChatBubbleLeftRightIcon,
    ArrowLeftOnRectangleIcon,
    XMarkIcon,
    SparklesIcon,
} from "@heroicons/react/24/outline";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {

    const navigate = useNavigate();

    const navigation = [
        { name: "Dashboard", href: "/admin", icon: HomeIcon },
        { name: "Projects", href: "/admin/projects", icon: BriefcaseIcon },
        { name: "Blogs", href: "/admin/blogs", icon: DocumentTextIcon },
        { name: "Messages", href: "/admin/messages", icon: ChatBubbleLeftRightIcon },
    ];

    const handleLogout = () => {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminUser");

        setSidebarOpen(false);
        navigate("/admin/login", { replace: true });
    };

    return (
        <aside
            className={`
                fixed inset-y-0 left-0 z-50
                flex w-[270px] flex-col
                border-r border-white/10
                bg-[#0D1711]
                shadow-2xl shadow-black/30
                transition-transform duration-300 ease-in-out
                md:static md:translate-x-0 md:shadow-none
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            `}
        >

            {/* Brand Header */}
            <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A96B]/40 bg-[#17231C]">

                        <span className="font-serif text-2xl font-bold text-[#C6A96B]">
                            M
                        </span>

                    </div>

                    <div>
                        <h1 className="text-base font-bold tracking-wide text-[#F5F5F0]">
                            Portfolio
                        </h1>

                        <p className="mt-0.5 text-[10px] uppercase tracking-[2px] text-[#C6A96B]">
                            Administration
                        </p>
                    </div>

                </div>

                {/* Mobile Close Button */}
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white md:hidden"
                    aria-label="Close navigation menu"
                >
                    <XMarkIcon className="h-6 w-6" />
                </button>

            </div>


            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-7">

                <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-gray-500">
                    Main Menu
                </p>

                <nav className="space-y-2">

                    {navigation.map((item) => (

                        <NavLink
                            key={item.name}
                            to={item.href}
                            end={item.href === "/admin"}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) => `
                                group relative flex items-center gap-3
                                rounded-xl px-4 py-3.5
                                text-sm font-medium
                                transition-all duration-200
                                ${
                                    isActive
                                        ? "border border-[#C6A96B]/20 bg-[#C6A96B]/10 text-[#C6A96B]"
                                        : "border border-transparent text-[#A4AEA8] hover:border-white/5 hover:bg-white/5 hover:text-[#F5F5F0]"
                                }
                            `}
                        >

                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <span className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#C6A96B]" />
                                    )}

                                    <item.icon className="h-5 w-5 shrink-0" />

                                    <span>{item.name}</span>

                                    <span className="ml-auto opacity-0 transition group-hover:opacity-100">
                                        <SparklesIcon className="h-4 w-4 text-[#C6A96B]" />
                                    </span>
                                </>
                            )}

                        </NavLink>

                    ))}

                </nav>

            </div>


            {/* Account / Logout */}
            <div className="shrink-0 border-t border-white/10 p-4">

                <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-gray-500">
                    Account
                </p>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="
                        flex w-full items-center gap-3
                        rounded-xl px-4 py-3.5
                        text-sm font-medium text-red-400
                        transition-all duration-200
                        hover:bg-red-500/10 hover:text-red-300
                    "
                >
                    <ArrowLeftOnRectangleIcon className="h-5 w-5" />

                    Logout

                </button>

                <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.03] p-3">

                    <p className="text-xs font-medium text-[#F5F5F0]">
                        Portfolio Admin Panel
                    </p>

                    <p className="mt-1 text-[10px] text-gray-500">
                        Manage your portfolio projects
                    </p>

                </div>

            </div>

        </aside>
    );
};

export default Sidebar;
