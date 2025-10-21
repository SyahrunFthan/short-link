import SERVER_API from "@/helpers/apis";
import {
  processErrorN,
  processFail,
  processFinish,
  processStart,
  processSuccessN,
} from "@/helpers/process";
import { setItem } from "@/helpers/storage";
import type { AuthForm } from "@/models/auth";
import type { User } from "@/models/user";
import type { FormInstance } from "antd";
import type { MessageInstance } from "antd/es/message/interface";
import type { NotificationInstance } from "antd/es/notification/interface";
import type { AxiosError } from "axios";
import { jwtDecode } from "jwt-decode";
import type { Dispatch, SetStateAction } from "react";
import type { NavigateFunction } from "react-router-dom";

interface AuthProps {
  messageApi: MessageInstance;
  notificationApi: NotificationInstance;
  form: FormInstance;
  data: AuthForm;
  navigate: NavigateFunction;
  setUser: Dispatch<SetStateAction<User | null>>;
  setProcessing: Dispatch<SetStateAction<boolean>>;
}

export const authLogin = async (param: AuthProps) => {
  const { data, form, messageApi, navigate, notificationApi, setProcessing, setUser } = param;

  try {
    setProcessing(true);
    processStart(messageApi, "authLogin", "Loading...");
    const response = await SERVER_API.post("/auth", data);
    if (response.status === 200) {
      const { user, accessToken } = response.data;
      processSuccessN(notificationApi, "authLogin", "Login Berhasil", () => {
        setItem({
          key: "auth",
          value: { token: accessToken, user: user, expire: jwtDecode(accessToken).exp },
        });
        navigate("/app/dashboard");
        setUser(user);
        setProcessing(false);
      });
    }
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    if (axiosError.response?.status === 400) {
      processErrorN(notificationApi, "authLogin", form, axiosError);
    } else {
      processFail(messageApi, "authLogin", axiosError.response?.data?.message || "Server Error");
    }
  } finally {
    processFinish(messageApi, () => {
      setProcessing(false);
    });
  }
};
