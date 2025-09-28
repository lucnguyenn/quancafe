import axios from "axios";

const axiosClient = axios.create({
    baseURL: "http://localhost:3000", // đổi theo backend của bạn
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosClient;