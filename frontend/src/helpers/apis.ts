import axios, { AxiosError } from "axios";
import { jwtDecode } from "jwt-decode";
import { getItem, removeItem, setItem } from "./storage";

const SERVER_API = axios.create({
  baseURL: import.meta.env.VITE_SERVER_API,
  withCredentials: true,
});

SERVER_API.interceptors.request.use(
  async (req) => {
    const auth = getItem("auth");
    if (auth?.token) {
      const currentDate = new Date();
      const isExpired = auth?.expire && auth?.expire * 1000 < currentDate.getTime();

      if (isExpired) {
        try {
          const response = await axios.get(`${import.meta.env.VITE_SERVER_API}/auth/refresh-token`);
          const { accessToken, user } = response.data;
          const decoded = jwtDecode(accessToken);
          setItem({
            key: "auth",
            value: {
              token: accessToken,
              user: user,
              expire: decoded.exp,
            },
          });

          req.headers.Authorization = `Bearer ${accessToken}`;
        } catch (error) {
          const axiosError = error as AxiosError<{ auth: boolean }>;
          if (axiosError.response?.status === 401 && axiosError.response?.data?.auth === false) {
            removeItem("auth");
            window.location.href = "/auth";
          }
        }
      } else {
        req.headers.Authorization = `Bearer ${auth?.token}`;
      }
    }

    return req;
  },
  (err) => {
    return Promise.reject(err);
  }
);

export default SERVER_API;
