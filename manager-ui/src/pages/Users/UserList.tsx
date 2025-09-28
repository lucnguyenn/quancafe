import { useEffect, useState } from "react";
import usersApi from "../../api/usersApi";
import type { User } from "../../types/user";
import { Link } from "react-router-dom";

export default function UserList() {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        usersApi.getAll().then(setUsers);
    }, []);

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure?")) {
        await usersApi.remove(id);
        setUsers(users.filter((u) => u.id !== id));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Users</h2>
                <Link
                to="/users/new"
                className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                + Add User
                </Link>
            </div>

            <table className="w-full bg-white shadow rounded">
                <thead>
                <tr className="bg-gray-100 text-left">
                    <th className="p-2">Full Name</th>
                    <th className="p-2">Username</th>
                    <th className="p-2">Role</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {users.map((u) => (
                    <tr key={u.id} className="border-t">
                    <td className="p-2">{u.full_name}</td>
                    <td className="p-2">{u.username}</td>
                    <td className="p-2">{u.role}</td>
                    <td className="p-2 flex gap-2">
                        <Link
                        to={`/users/edit/${u.id}`}
                        className="px-2 py-1 bg-yellow-400 rounded text-sm"
                        >
                        Edit
                        </Link>
                        <button
                        onClick={() => handleDelete(u.id)}
                        className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                        >
                        Delete
                        </button>
                    </td>
                    </tr>
                ))}
                {users.length === 0 && (
                    <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                        No users found
                    </td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}