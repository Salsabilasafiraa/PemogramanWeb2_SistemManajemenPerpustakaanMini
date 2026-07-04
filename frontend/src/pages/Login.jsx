import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const targetPath = user.role === "admin" ? "/admin" : "/dashboard";
      navigate(targetPath, { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await login(form.username, form.password);
      Swal.fire({ icon: "success", title: result.message || "Login berhasil.", toast: true, position: "top-end", timer: 1400, showConfirmButton: false });
      const targetPath = result.user?.role === "admin" ? "/admin" : "/dashboard";
      navigate(targetPath, { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || "Login gagal";
      Swal.fire({ icon: "error", title: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-sm rounded-4" style={{ width: 380 }}>
        <div className="card-body p-4">
          <h3 className="mb-3 text-center text-primary">Masuk</h3>
          <p className="text-center text-muted mb-4">Akses admin atau user dengan akun database.</p>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                placeholder=""
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? "Memproses..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
