import { useAuth } from "@/hooks/useAuth";
import type { AuthForm } from "@/models/auth";
import { authLogin } from "@/services/auth";
import { EyeInvisibleOutlined, EyeTwoTone, LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Form, Input, message, notification } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AuthPage = () => {
  const [processing, setProcessing] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const [notificationApi, contextHolderN] = notification.useNotification();
  const { setUser } = useAuth();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleSubmit = (values: AuthForm) => {
    authLogin({
      data: values,
      form,
      messageApi,
      navigate,
      notificationApi,
      setProcessing,
      setUser,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      {contextHolder}
      {contextHolderN}
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto flex items-center justify-center mb-4">
              <UserOutlined className="text-white text-3xl" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Selamat Datang</h1>
            <p className="text-gray-500">Silakan login ke akun Anda</p>
          </div>

          <Form form={form} layout="vertical" onFinish={handleSubmit} className="space-y-4">
            <Form.Item
              name={"email"}
              label={"Email"}
              rules={[
                { required: true, message: "Email tidak boleh kosong" },
                { type: "email", message: "Email tidak valid" },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Email"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name={"password"}
              label="Password"
              rules={[{ required: true, message: "Password tidak boleh kosong" }]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="Password"
                size="large"
                className="rounded-lg"
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              />
            </Form.Item>

            <div className="flex items-center justify-end">
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Lupa password?
              </a>
            </div>

            <Button
              type="primary"
              loading={processing}
              size="large"
              htmlType="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 border-0 rounded-lg h-12 text-base font-semibold hover:from-blue-600 hover:to-purple-700"
            >
              Masuk
            </Button>
          </Form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Atau masuk dengan</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Link
              to={`${import.meta.env.VITE_SERVER_API}/auth/google`}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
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
              <span className="text-sm font-medium text-gray-700">Google</span>
            </Link>
          </div>

          <div className="text-center text-sm text-gray-600">
            Belum punya akun?{" "}
            <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
              Daftar sekarang
            </a>
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">© 2025 Syahrun Fathan Hidayah.</p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
