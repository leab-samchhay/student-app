import React, { useEffect, useState } from "react";
import { Outlet,useLocation } from "react-router-dom";
import Sidebar from "./Sidbar";
import { authService } from "../service/authService";
import { VscLoadingCompact } from "react-icons/vsc";
import { motion,AnimatePresence  } from "motion/react";

const MainLayout = () => {
    
    const [userProfile,setUserProfile] = useState();
    const [loading,setLoading] = useState(false);
    const location = useLocation();

    const fetchProfile = async() => {
        try{
            setLoading(true);
            const res = await authService.me();
            setUserProfile(res);
            console.log(res);
        }
        catch(err){
            console.log(err)
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProfile();
    },[])

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900">
            {/* Sidebar */}
            <Sidebar/>

            {/* Main Content Area */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Top Header */}
                <header className="flex justify-end  w-full items-center  h-16 shrink-0  border-b border-slate-200 bg-white px-6">

                    <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                            {userProfile?.name
                                ? userProfile.name
                                    .trim()
                                    .split(/\s+/)
                                    .map((n) => n[0])
                                    .slice(0, 2)
                                    .join("")
                                : "U"
                            }
                        </div>
                        <span className="text-sm font-medium text-slate-700">
                            {loading ? <VscLoadingCompact className="w-4 h-4 animate-spin" /> : <p>{userProfile?.name}</p>}
                        </span>
                    </div>
                </header>

                {/* Page Content */}
                <main className="min-h-0 flex-1 p-4 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.3 }}
                            className="mx-auto h-full max-w-7xl border p-5 rounded-sm border-black/10 shadow-sm"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>

                
            </div>
        </div>
    );
};

export default MainLayout;