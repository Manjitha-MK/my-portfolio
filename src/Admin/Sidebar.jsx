
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
    HomeIcon,
    BriefcaseIcon,
    DocumentTextIcon,
    ChatBubbleLeftRightIcon,
    ArrowLeftOnRectangleIcon
} from "@heroicons/react/24/outline";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {

    const navigate = useNavigate();

    const navigation = [
        { name: "Dashboard", href: "/admin", icon: HomeIcon },
        { name: "Projects", href: "/admin/projects", icon: BriefcaseIcon },
        { name: "Blogs", href: "/admin/blogs", icon: DocumentTextIcon },
        { name: "Messages", href: "/admin/messages", icon: ChatBubbleLeftRightIcon },
    ];

    // Logout function
    const handleLogout = () => {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminUser");

        setSidebarOpen(false);

        navigate("/admin/login", { replace: true });
    };

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${
                    sidebarOpen ? "block" : "hidden"
                }`}
                onClick={() => setSidebarOpen(false)}
                aria-hidden="true"
            />

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0 lg:static lg:inset-0`}
            >

                {/* Header */}
                <div className="flex items-center h-16 px-4 border-b border-gray-200 dark:border-gray-700">

                    <div className="w-11 h-11 rounded-xl bg-[#17231C] border border-[#C6A96B]/40 flex items-center justify-center">
                        <span className="text-[#C6A96B] text-xl font-serif">
                            A
                        </span>
                    </div>

                    <div className="ml-3">
                        <h1 className="text-lg font-bold text-gray-800 dark:text-white">
                            Portfolio Admin
                        </h1>

                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            Administration Panel
                        </p>
                    </div>

                </div>

                {/* Navigation */}
                <nav className="mt-6 px-3">

                    <p className="px-3 mb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Main Menu
                    </p>

                    <div className="space-y-2">

                        {navigation.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.href}
                                end={item.href === "/admin"}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                                        isActive
                                            ? "bg-[#17231C] text-[#C6A96B] shadow-md"
                                            : "text-gray-600 hover:bg-[#F5F5F0] hover:text-[#17231C] dark:text-gray-300 dark:hover:bg-gray-700"
                                    }`
                                }
                            >
                                <item.icon
                                    className="mr-3 h-5 w-5 flex-shrink-0"
                                />

                                {item.name}
                            </NavLink>
                        ))}

                    </div>

                    {/* Account Section */}
                    <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">

                        <p className="px-3 mb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Account
                        </p>

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
                        >
                            <ArrowLeftOnRectangleIcon className="mr-3 h-5 w-5" />

                            Logout
                        </button>

                    </div>

                </nav>

            </aside>
        </>
    );
};

export default Sidebar;
