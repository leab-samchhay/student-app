import React, { useEffect, useState } from "react";
import { StudentService } from "../../service/StudentService";

const initialForm = {
    student_code: "",
    name: "",
    gender: "Male",
    email: "",
    major: "Information Technology",
};

const StudentForm = ({ studentId = null, onClose, onSuccess }) => {
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!studentId) {
            setForm(initialForm);
            setError("");
            return;
        }

        const fetchById = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await StudentService.getById(studentId);
                const result = res?.data?.data?.data ?? res?.data?.data ?? res?.data ?? {};

                setForm({
                    student_code: result.student_code ?? "",
                    name: result.name ?? "",
                    gender: result.gender ?? "Male",
                    email: result.email ?? "",
                    major: result.major ?? "Information Technology",
                });
            } catch (err) {
                console.error(err);
                setError(
                    err?.response?.data?.message || "Failed to load student details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchById();
    }, [studentId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            if (studentId) {
                await StudentService.putData(studentId, form);
            } else {
                await StudentService.postData(form);
            }

            if (onSuccess) {
                await onSuccess();
            }
        } catch (err) {
            console.error(err);
            setError(
                err?.response?.data?.message || "Failed to save student data."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md rounded-lg border border-black/20 bg-white p-5 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                    {studentId ? "Update Student" : "Create Student"}
                </h2>
                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    >
                        ✕
                    </button>
                )}
            </div>

            {error && (
                <div className="mb-4 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label
                        htmlFor="student_code"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Student Code
                    </label>
                    <input
                        id="student_code"
                        name="student_code"
                        type="text"
                        value={form.student_code}
                        onChange={handleChange}
                        placeholder="Input student code"
                        required
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="student-name"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Name
                    </label>
                    <input
                        id="student-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Input name"
                        required
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="gender"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Gender
                    </label>
                    <select
                        id="gender"
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Input email"
                        required
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="major"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Major
                    </label>
                    <input
                        id="major"
                        name="major"
                        type="text"
                        value={form.major}
                        onChange={handleChange}
                        placeholder="Input major"
                        required
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                    {onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="cursor-pointer rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                        >
                        Cancel
                        </button>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Saving..." : studentId ? "Update" : "Save"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default StudentForm;