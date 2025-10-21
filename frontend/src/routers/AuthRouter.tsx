import { getItem } from "@/helpers/storage";
import { AuthPage } from "@/pages";
import { Navigate, Route, Routes } from "react-router-dom";

const AuthRouter = () => {
  const auth = getItem("auth");
  const isAuth = !!auth;

  if (isAuth) return <Navigate to={"/app/dashboard"} />;

  return (
    <Routes>
      <Route index element={<Navigate to={"login"} />} />

      <Route path="login" element={<AuthPage />} />
    </Routes>
  );
};

export default AuthRouter;
