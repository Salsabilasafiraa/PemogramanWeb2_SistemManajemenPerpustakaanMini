import Layout from "../layouts/Layout";

function AdminDashboard() {
  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard Admin</h2>
          <p className="text-muted mb-0">Panel administrasi perpustakaan.</p>
        </div>
      </div>
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <p className="mb-0">Selamat datang di panel admin. Anda dapat mengelola buku, peminjaman, dan statistik.</p>
        </div>
      </div>
    </Layout>
  );
}

export default AdminDashboard;
