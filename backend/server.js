const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const bukuRoutes = require("./routes/bukuRoutes");
const peminjamanRoutes = require("./routes/peminjamanRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/api", authRoutes);
app.use("/api/buku", bukuRoutes);
app.use("/api/peminjaman", peminjamanRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/statistik", dashboardRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Sistem Manajemen Perpustakaan berjalan" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Terjadi kesalahan server", error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});