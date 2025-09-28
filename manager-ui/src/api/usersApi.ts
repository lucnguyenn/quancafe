import axiosClient from "./axiosClient";
import type { User } from "../types/user";

const usersApi = {
    getAll: (): Promise<User[]> => axiosClient.get("/api/users").then(res => res.data),
    getById: (id: string): Promise<User> =>
        axiosClient.get(`/api/users/${id}`).then(res => res.data),
    create: (data: Partial<User>): Promise<User> =>
        axiosClient.post("/api/users", data).then(res => res.data),
    update: (id: string, data: Partial<User>): Promise<User> =>
        axiosClient.patch(`/api/users/${id}`, data).then(res => res.data),
    remove: (id: string): Promise<void> =>
        axiosClient.delete(`/api/users/${id}`).then(res => res.data),
};

export default usersApi;