import axios from "axios";
import toast from "react-hot-toast";

const instance = axios.create({
    baseURL: "http://localhost:5000/api",

    headers: {
        "Content-Type": "application/json",
    },
});

instance.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);

instance.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response?.status === 401) {

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            toast.error("Phiên đăng nhập đã hết hạn!");

            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default instance;