import { LuLogOut } from "react-icons/lu";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { GraduationCap, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { authService } from "../service/authService";
import { VscLoadingCompact } from "react-icons/vsc";

const Sidebar = () => {
    const { pathname } = useLocation();
    const [loading,setLoading] = useState(false);
    const navigate = useNavigate();

    

    const handleLogout = async() => {
        
        try{
            setLoading(true);
            const res = await authService.logout();
            navigate("/login" , {replace : true})
        }
        catch(err){
            console.log(err)
        }
        finally{
            setLoading(false);
        }

    }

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
        <aside className="flex h-screen w-64 flex-col border-r-1 shadow-sm border-slate-200 bg-white overflow-hidden">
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
            <div className="mt-auto border-t-2 border-slate-100 p-4">
                <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loading}
                    className="group w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold text-red-600 bg-red-50/80 hover:bg-red-600 hover:text-white disabled:opacity-60 disabled:pointer-events-none transition-all duration-200 cursor-pointer active:scale-95 shadow-xs hover:shadow-md hover:shadow-red-500/20"
                >
                    <span>{loading ? "Logging out..." : "Log Out"}</span>

                    <span className="p-1.5 rounded-sm bg-red-100/80 text-red-600 group-hover:bg-white/20 group-hover:text-white transition-colors duration-200">
                        {loading ? (
                            <VscLoadingCompact className="w-4 h-4 animate-spin" />
                        ) : (
                            <LuLogOut className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        )}
                    </span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;