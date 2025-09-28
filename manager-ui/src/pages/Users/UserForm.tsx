import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import usersApi from "../../api/usersApi";
import type { User } from "../../types/user";

export default function UserForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [form, setForm] = useState<Partial<User>>({
        full_name: "",
        username: "",
        role: "cashier",
    });

    useEffect(() => {
        if (isEdit && id) {
            usersApi.getById(id).then((data) => setForm(data));
        }
    }, [isEdit, id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit && id) {
            await usersApi.update(id, form);
        } else {
            await usersApi.create(form);
        }
        navigate("/users");
    };

    return (
        <div className="max-w-md mx-auto bg-white shadow rounded p-6">
            <h2 className="text-xl font-bold mb-4">
                {isEdit ? "Edit User" : "New User"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1 font-medium">Full Name</label>
                    <input
                        type="text"
                        name="full_name"
                        value={form.full_name || ""}
                        onChange={handleChange}
                        className="w-full border rounded p-2"
                        required
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={form.username || ""}
                        onChange={handleChange}
                        className="w-full border rounded p-2"
                        required
                    />
                </div>
                {!isEdit && (
                    <div>
                        <label className="block mb-1 font-medium">Password</label>
                        <input
                            type="password"
                            name="password"
                            onChange={handleChange}
                            className="w-full border rounded p-2"
                            required
                        />
                    </div>
                )}
                <div>
                    <label className="block mb-1 font-medium">Role</label>
                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full border rounded p-2"
                    >
                        <option value="admin">Admin</option>
                        <option value="thungan">Thu ngân</option>
                        <option value="quanly">Quản lý</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    {isEdit ? "Update" : "Create"}
                </button>
            </form>
        </div>
    );
}