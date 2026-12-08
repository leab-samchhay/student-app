import React, { useState } from "react";
import { LuUserRound, LuUsers } from "react-icons/lu";
import { RiAddFill } from "react-icons/ri";

const initalForm = {
    name: "",
    gender: "",
    major: "",
};

const StudentsManage = () => {
    const [modal, setModal] = useState(false);
    const [data, setData] = useState([]);
    const [form, setForm] = useState(initalForm);
    const [search, setSearch] = useState("");

    const addNew = () => {
        setForm(initalForm);
        setModal(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((pre) => ({ ...pre, [name]: value }));
    };

    const Submit = (e) => {
        e.preventDefault();

        if (!form.name.trim()) return;

        const newRecord = {
            id: Date.now(),
            ...form,
        };

        setData((pre) => [...pre, newRecord]);
        setForm(initalForm);
        setModal(false);
    };

    const handleDelete = (id) => {
        setData((pre) => pre.filter((item) => item.id !== id));
    };

    const filteredData = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    const totalMale = data.filter((item) => item.gender === "Male").length;
    const totalFemale = data.filter((item) => item.gender === "Female").length;

    return (
        <div className="relative m-5 md:m-20 p-5 border-2 border-black/10 rounded-lg shadow-sm min-h-screen">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="border-2 border-black/10 p-6 text-left rounded-lg space-y-2">
                    <div className="text-black/40">
                        <LuUsers />
                    </div>
                    <p className="text-blue-500 font-medium text-3xl">{data.length}</p>
                    <p className="text-black/40 font-medium">Total Student</p>
                </div>

                <div className="border-2 border-black/10 p-6 text-left rounded-lg space-y-2">
                    <div className="text-black/40">
                        <LuUserRound />
                    </div>
                    <p className="text-blue-500 font-medium text-3xl">{totalMale}</p>
                    <p className="text-black/40 font-medium">Male</p>
                </div>

                <div className="border-2 border-black/10 p-6 text-left rounded-lg space-y-2">
                    <div className="text-black/40">
                        <LuUserRound />
                    </div>
                    <p className="text-blue-500 font-medium text-3xl">{totalFemale}</p>
                    <p className="text-black/40 font-medium">Female</p>
                </div>
            </div>

            {/* Search & Add Button */}
            <div className="w-full flex gap-3 mt-4">

                <div className="w-full">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search student name..."
                            className="rounded-lg border-black/20 border-2 w-full px-4 py-2 outline-none focus:border-blue-500"
                        />
                </div>

                <div>
                    <button
                        type="button"
                        onClick={addNew}
                        className="bg-black text-white p-2 rounded-lg cursor-pointer hover:bg-blue-500 duration-500 w-40 active:scale-110"
                    >
                        <div className="flex items-center justify-center gap-2">
                            <RiAddFill />
                            <span>Add Students</span>
                        </div>
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="mt-5 overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b text-black/60">
                        <th className="py-2">ID</th>
                        <th>Name</th>
                        <th>Major</th>
                        <th>Active</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredData.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="py-6 text-center text-black/40">
                                No student records
                                </td>
                            </tr>
                        ) : (
                            filteredData.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-b text-center hover:bg-black/5 duration-300"
                                >
                                    <td className="py-3">{item.id}</td>
                                    <td>{item.name}</td>
                                    <td>{item.major}</td>
                                    <td>
                                        <div className="flex gap-2 items-center justify-center">
                                            <button
                                                type="button"
                                                className="bg-blue-500 text-white px-3 py-1 rounded-sm cursor-pointer active:scale-110 duration-300"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(item.id)}
                                                className="bg-red-500 text-white px-3 py-1 rounded-sm cursor-pointer active:scale-110 duration-300"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal Input */}
            {modal && (
                <div className="fixed inset-0 z-50 min-h-screen w-full bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                <form
                    onSubmit={Submit}
                    className="space-y-4 bg-white px-6 py-6 rounded-xl shadow-lg w-full max-w-md"
                >
                    <div className="text-gray-600 font-semibold text-2xl text-center">
                    Insert Student
                    </div>

                    <div>
                    <label className="block mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter student name"
                        required
                        className="outline-none border-2 border-gray-300 focus:border-blue-500 duration-300 rounded-lg px-3 py-2 w-full"
                    />
                    </div>

                    <div>
                    <label className="block mb-1">Gender</label>
                    <select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        required
                        className="outline-none border-2 border-gray-300 focus:border-blue-500 duration-300 rounded-lg px-3 py-2 w-full"
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    </div>

                    <div>
                        <label className="block mb-1">Major</label>
                        <input
                            type="text"
                            name="major"
                            value={form.major}
                            onChange={handleChange}
                            placeholder="Enter major"
                            required
                            className="outline-none border-2 border-gray-300 focus:border-blue-500 duration-300 rounded-lg px-3 py-2 w-full"
                        />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setModal(false)}
                            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer duration-300"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 active:scale-95 cursor-pointer duration-300"
                        >
                            Submit
                        </button>
                    </div>
                </form>
                </div>
            )}
        </div>
    );
};

export default StudentsManage;