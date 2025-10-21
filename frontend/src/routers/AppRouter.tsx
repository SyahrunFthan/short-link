import { getItem } from "@/helpers/storage";
import { DashboardPage, UserPage } from "@/pages";
import { Navigate, Route, Routes } from "react-router-dom";

const AppRouter = () => {
  const auth = getItem("auth");
  const isAuth = !!auth;

  if (!isAuth) return <Navigate to={"/auth/login"} />;

  return (
    <Routes>
      <Route index element={<Navigate to={"dashboard"} />} />

      <Route path="dashboard" element={<DashboardPage />} />
      <Route path="user" element={<UserPage />} />
    </Routes>
  );
};

export default AppRouter;
