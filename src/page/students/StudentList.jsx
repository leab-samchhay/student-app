import { useEffect, useState } from "react";
import { IoIosAdd } from "react-icons/io";
import { StudentService } from "../../service/StudentService";
import { MdDelete, MdOutlineEdit } from "react-icons/md";
import StudentForm from "./StudentForm";

const StudentList = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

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

    const handleAdd = () => {
        setSelectedId(null);
        setModalOpen(true);
    };

    const handleEdit = (item) => {
        setSelectedId(item.id);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setSelectedId(null);
    };

    const handleSuccess = async () => {
        handleCloseModal();
        await fetchData();
    };

    const handleDelete = async (id) => {
        const isConfirmed = window.confirm("Do you want to delete this record?");
        if (!isConfirmed) return;

        try {
            setLoading(true);
            await StudentService.deleteData(id);
            await fetchData();
        } catch (err) {
            console.error("Failed to delete record:", err);
            setError(
                err?.response?.data?.message || "Failed to delete student record."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                    Student List
                </h2>

                <button
                    type="button"
                    onClick={handleAdd}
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
                            <th className="px-4 py-3 text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                            {data.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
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
                                        <td className="px-4 py-2 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    type="button"
                                                    aria-label="Edit"
                                                    onClick={() => handleEdit(item)}
                                                    className="cursor-pointer rounded p-1 text-xl transition duration-200 hover:bg-blue-50 hover:text-blue-600 active:scale-95"
                                                >
                                                    <MdOutlineEdit />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label="Delete"
                                                    onClick={() => handleDelete(item.id)}
                                                    className="cursor-pointer rounded p-1 text-xl transition duration-200 hover:bg-red-50 hover:text-red-600 active:scale-95"
                                                >
                                                    <MdDelete />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                )}
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
                    <StudentForm
                        studentId={selectedId}
                        onClose={handleCloseModal}
                        onSuccess={handleSuccess}
                    />
                </div>
            )}
        </div>
    );
};

export default StudentList;