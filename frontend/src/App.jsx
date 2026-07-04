import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext, AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./routes/PrivateRoute";
import AdminRoute from "./routes/AdminRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Buku from "./pages/Buku";
import TambahBuku from "./pages/TambahBuku";
import EditBuku from "./pages/EditBuku";
import Peminjaman from "./pages/Peminjaman";
import Statistik from "./pages/Statistik";

function DashboardRoute() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return user.role === "admin" ? <AdminDashboard /> : <Dashboard />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<PrivateRoute />}>
            <Route path="/buku" element={<Buku />} />
            <Route path="/peminjaman" element={<Peminjaman />} />
            <Route path="/dashboard" element={<DashboardRoute />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/statistik" element={<Statistik />} />
            <Route path="/tambah-buku" element={<TambahBuku />} />
            <Route path="/edit-buku/:id" element={<EditBuku />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;