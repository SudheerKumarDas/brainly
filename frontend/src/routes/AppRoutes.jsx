
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard.jsx";
import Register from "../features/auth/Register.jsx";
import Login from "../features/auth/Login.jsx";
import ProtectedRoute from "../features/auth/ProtectedRoute.jsx";

function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route element={<ProtectedRoute />} >
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default AppRoutes;
