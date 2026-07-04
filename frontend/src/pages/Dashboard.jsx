import { useEffect, useState } from "react";
import Layout from "../layouts/Layout";
import { getDashboardStats } from "../services/api";
import { Bar, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, Legend, LinearScale, Tooltip, Title } from "chart.js";
import { FaBook, FaExchangeAlt, FaBoxes, FaCheckCircle, FaClock, FaChartBar } from "react-icons/fa";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Legend, Tooltip, Title);

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await getDashboardStats();
        setData(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      </Layout>
    );
  }

  const stats = data?.stats || {};
  const recentLoans = data?.recentLoans || [];
  const publisherStats = data?.publisherStats || [];

  const publisherChart = {
    labels: publisherStats.map((item) => item.penerbit),
    datasets: [
      {
        label: "Jumlah Buku",
        data: publisherStats.map((item) => item.total),
        backgroundColor: ["#2563eb", "#38bdf8", "#0f766e", "#f59e0b", "#8b5cf6"],
      },
    ],
  };

  const statusChart = {
    labels: ["Dipinjam", "Dikembalikan"],
    datasets: [
      {
        data: [stats.sedang_dipinjam || 0, stats.sudah_dikembalikan || 0],
        backgroundColor: ["#f97316", "#10b981"],
      },
    ],
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-muted mb-0">Ringkasan manajemen perpustakaan secara real-time.</p>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {[
          { title: "Total Buku", value: stats.total_buku, icon: <FaBook />, color: "primary" },
          { title: "Total Peminjaman", value: stats.total_peminjaman, icon: <FaExchangeAlt />, color: "info" },
          { title: "Total Stok Buku", value: stats.total_stok, icon: <FaBoxes />, color: "success" },
          { title: "Sedang Dipinjam", value: stats.sedang_dipinjam, icon: <FaClock />, color: "warning" },
          { title: "Sudah Dikembalikan", value: stats.sudah_dikembalikan, icon: <FaCheckCircle />, color: "secondary" },
        ].map((item) => (
          <div className="col-12 col-md-6 col-xl-4" key={item.title}>
            <div className={`card border-0 shadow-sm rounded-4 bg-${item.color} text-white h-100`}>
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <p className="mb-1 opacity-75">{item.title}</p>
                  <h2 className="fw-bold mb-0">{item.value}</h2>
                </div>
                <div className="fs-3">{item.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-7">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <div className="d-flex align-items-center gap-2 mb-3">
                <FaChartBar className="text-primary" />
                <h5 className="mb-0">Distribusi Buku per Penerbit</h5>
              </div>
              <Bar data={publisherChart} options={{ responsive: true, maintainAspectRatio: false }} height={260} />
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <div className="d-flex align-items-center gap-2 mb-3">
                <FaExchangeAlt className="text-primary" />
                <h5 className="mb-0">Status Peminjaman</h5>
              </div>
              <Doughnut data={statusChart} options={{ responsive: true, maintainAspectRatio: false }} height={240} />
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <h5 className="mb-3">Aktivitas Peminjaman Terbaru</h5>
              <div className="list-group">
                {recentLoans.length === 0 ? (
                  <div className="text-muted py-3">Belum ada data peminjaman.</div>
                ) : recentLoans.map((loan) => (
                  <div key={loan.id_peminjaman} className="list-group-item border-0 px-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <strong>{loan.nama_peminjam}</strong>
                        <div className="text-muted small">{loan.judul_buku}</div>
                      </div>
                      <span className={`badge rounded-pill ${loan.status === "Dipinjam" ? "bg-warning text-dark" : "bg-success"}`}>{loan.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h5 className="mb-3">Ketersediaan Stok</h5>
              <div className="d-grid gap-3">
                {publisherStats.length === 0 ? (
                  <div className="text-muted">Belum ada data stok.</div>
                ) : publisherStats.map((item) => (
                  <div key={item.penerbit}>
                    <div className="d-flex justify-content-between small mb-1">
                      <span>{item.penerbit}</span>
                      <span>{item.total} buku</span>
                    </div>
                    <div className="progress" style={{ height: "8px" }}>
                      <div className="progress-bar bg-primary" style={{ width: `${Math.min(item.total * 10, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;