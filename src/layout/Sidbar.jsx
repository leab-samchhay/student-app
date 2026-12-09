import React from "react";
import { Link, useLocation } from "react-router-dom";
import { GraduationCap, LayoutDashboard } from "lucide-react";

const Sidebar = () => {
    const { pathname } = useLocation();

    const itemsNav = [
        {
            label: "Dashboard",
            to: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            label: "Student",
            to: "/student",
            icon: GraduationCap,
        },
    ];

    return (
        <aside className="flex h-screen w-64 flex-col border-r border-slate-200 bg-white">
            {/* Brand / Logo */}
            <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-bold text-white shadow-sm">
                    B
                </div>
                <div className="leading-tight">
                    <p className="text-sm font-semibold text-slate-900">BBU Portal</p>
                    <p className="text-xs text-slate-500">Student System</p>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 space-y-1 p-3">
                <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Menu
                </p>

                {itemsNav.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.to || pathname.startsWith(`${item.to}/`);

                    return (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                                isActive
                                    ? "bg-blue-50 text-blue-600 shadow-2xs"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                        >
                            <Icon
                                size={18}
                                className={isActive ? "text-blue-600" : "text-slate-400"}
                            />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="border-t border-slate-100 p-4">
                <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
                    <p className="text-xs font-medium text-slate-700">Academic Term</p>
                    <p className="text-xs text-slate-400">2026 - Semester 1</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;