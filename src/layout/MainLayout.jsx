import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidbar";

const MainLayout = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900">
            {/* Sidebar */}
            <Sidebar/>

            {/* Main Content Area */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Top Header */}
                <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
                    <h2 className="text-sm font-medium text-slate-600">
                        Student Management
                    </h2>

                    <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                            AD
                        </div>
                        <span className="text-sm font-medium text-slate-700">
                            Admin
                        </span>
                    </div>
                </header>

                {/* Page Content */}
                <main className="min-h-0 flex-1 overflow-y-auto p-6">
                    <div className="mx-auto h-full max-w-7xl border-1 p-5 rounded-sm border-black/10 shadow-sm">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;