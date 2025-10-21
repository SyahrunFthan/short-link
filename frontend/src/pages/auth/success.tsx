import { setItem } from "@/helpers/storage";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@/models/user";
import { CheckCircleOutlined } from "@ant-design/icons";
import { jwtDecode, type JwtPayload } from "jwt-decode";
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export interface MyJWTPayload extends JwtPayload {
  user: User;
}

const AuthSuccessPage = () => {
  const [countdown, setCountdown] = useState(2);
  const [progress, setProgress] = useState(0);
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const { setUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSaveLocal = useCallback(() => {
    if (!token) {
      console.error("Token tidak tersedia");
      return;
    }

    try {
      const decoded = jwtDecode<MyJWTPayload>(token);

      if (!decoded.user) {
        console.error("User data tidak ditemukan dalam token");
        return;
      }

      setUser(decoded.user);
      setItem({
        key: "auth",
        value: {
          user: decoded.user,
          token: token,
          expire: decoded.exp,
        },
      });
      navigate("/app/dashboard");
    } catch (error) {
      console.error("Error decoding token:", error);
    }
  }, [token, setUser, navigate]);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const tokenParam = query.get("token");
    const emailParam = query.get("email");

    if (tokenParam && emailParam) {
      setEmail(emailParam);
      setToken(tokenParam);
    } else {
      console.error("Token atau email tidak ditemukan di URL");
      navigate("/login");
    }
  }, [location.search, navigate]);

  useEffect(() => {
    if (!token) return;

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          handleSaveLocal();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2.5;
      });
    }, 50);

    return () => {
      clearInterval(countdownInterval);
      clearInterval(progressInterval);
    };
  }, [token, handleSaveLocal]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-green-500 rounded-full opacity-20 animate-ping"></div>
            <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mx-auto flex items-center justify-center shadow-lg">
              <CheckCircleOutlined className="text-white text-5xl animate-bounce" />
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-gray-800">Login Berhasil!</h1>
            <p className="text-gray-600">Anda telah berhasil masuk menggunakan akun Google</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-semibold text-gray-800">Google Account</p>
              <p className="text-xs text-gray-500">{email || "Loading..."}</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-gray-600">
              Mengalihkan ke dashboard dalam{" "}
              <span className="inline-flex items-center justify-center w-8 h-8 bg-green-500 text-white rounded-full font-bold text-lg">
                {countdown}
              </span>{" "}
              detik...
            </p>

            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-full transition-all duration-100 ease-linear rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={handleSaveLocal}
            disabled={!token}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Ke Dashboard Sekarang
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Jika tidak diarahkan otomatis, klik tombol di atas
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthSuccessPage;
