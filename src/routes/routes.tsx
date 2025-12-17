import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "../components/MainLayout/MainLayout";
import { Home } from "../pages/Home/Home";
import { Devices } from "../pages/Devices/Devices";
import { Login } from "../pages/Login/Login";
import { AuthProvider } from "../context/AuthProvider/AuthProvider";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />
          
          <Route
            path="/device"
            element={
              <MainLayout>
                <Devices />
              </MainLayout>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
