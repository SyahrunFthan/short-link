import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { AuthSuccessPage } from "./pages";
import AppRouter from "./routers/AppRouter";
import AuthRouter from "./routers/AuthRouter";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/app/*" element={<AppRouter />} />
          <Route path="/auth/*" element={<AuthRouter />} />
          <Route path="/auth-success" element={<AuthSuccessPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
