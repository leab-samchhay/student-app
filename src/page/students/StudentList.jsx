import { useEffect, useState } from "react";
import { IoIosAdd } from "react-icons/io";
import { StudentService } from "../../service/StudentService";

const StudentList = ({ onAddClick }) => {
    
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await StudentService.getAll();
            const raw =
                res?.data?.data?.data ??
                res?.data?.data ??
                res?.data ??
                res ??
                [];

            setData(Array.isArray(raw) ? raw : []);
        } catch (err) {
            console.error(err);
            setError(
                err?.response?.data?.message || "Failed to load student list."
            );
            setData([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                    Student List
                </h2>

                <button
                    type="button"
                    onClick={onAddClick}
                    className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-2xs transition duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white active:scale-95"
                >
                    <IoIosAdd className="text-xl" />
                    <span>Add New</span>
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
                    <span>{error}</span>
                    <button
                        type="button"
                        onClick={fetchData}
                        className="cursor-pointer font-medium underline hover:text-rose-900"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Table Card */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                {loading ? (
                    <div className="py-10 text-center text-sm text-slate-500">
                        Loading data...
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                            <thead className="bg-slate-50 text-xs font-semibold tracking-wider text-slate-600 uppercase">
                                <tr>
                                    <th className="w-16 px-4 py-3">No</th>
                                    <th className="px-4 py-3">Code</th>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Gender</th>
                                    <th className="px-4 py-3">Email</th>
                                    <th className="px-4 py-3">Major</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                                {data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="py-8 text-center text-slate-500"
                                        >
                                            No students found.
                                        </td>
                                    </tr>
                                ) : (
                                    data.map((item, index) => (
                                        <tr
                                            key={item.id}
                                            className="transition hover:bg-slate-50"
                                        >
                                            <td className="px-4 py-3 font-medium text-slate-500">
                                                {index + 1}
                                            </td>
                                            <td className="px-4 py-3 font-medium whitespace-nowrap text-slate-900">
                                                {item.student_code}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {item.name}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {item.gender}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {item.email}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {item.major}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentList;