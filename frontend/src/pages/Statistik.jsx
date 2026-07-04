import { useEffect, useState } from "react";
import Layout from "../layouts/Layout";
import { getStatistics } from "../services/api";
import { Bar, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, Legend, LinearScale, Tooltip, Title } from "chart.js";
import { FaChartBar } from "react-icons/fa";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Legend, Tooltip, Title);

function Statistik() {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getStatistics();
        setStatistics(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      </Layout>
    );
  }

  const publisherChart = {
    labels: (statistics?.publisherStats || []).map((item) => item.penerbit),
    datasets: [{ label: "Jumlah Buku", data: (statistics?.publisherStats || []).map((item) => item.total), backgroundColor: ["#2563eb", "#38bdf8", "#f59e0b", "#10b981", "#8b5cf6"] }],
  };

  const statusChart = {
    labels: (statistics?.statusStats || []).map((item) => item.status),
    datasets: [{ label: "Jumlah", data: (statistics?.statusStats || []).map((item) => item.total), backgroundColor: ["#f97316", "#10b981"] }],
  };

  const stockChart = {
    labels: (statistics?.stockStats || []).map((item) => item.judul),
    datasets: [{ label: "Stok", data: (statistics?.stockStats || []).map((item) => item.stok), backgroundColor: "#2563eb" }],
  };

  return (
    <Layout>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Statistik</h2>
        <p className="text-muted mb-0">Analisis buku dan peminjaman berdasarkan data database.</p>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <div className="d-flex align-items-center gap-2 mb-3"><FaChartBar className="text-primary" /><h5 className="mb-0">Jumlah Buku per Penerbit</h5></div>
              <Bar data={publisherChart} options={{ responsive: true, maintainAspectRatio: false }} height={260} />
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <h5 className="mb-3">Status Peminjaman</h5>
              <Doughnut data={statusChart} options={{ responsive: true, maintainAspectRatio: false }} height={260} />
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <h5 className="mb-3">Total Stok Buku</h5>
              <Bar data={stockChart} options={{ responsive: true, maintainAspectRatio: false }} height={280} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Statistik;
