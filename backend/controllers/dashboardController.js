const db = require("../config/db");

exports.getDashboardStats = async (req, res) => {
  try {
    const [bookStats] = await db.execute(
      `SELECT COUNT(*) AS total_buku, COALESCE(SUM(stok), 0) AS total_stok
       FROM tabel_buku`
    );
    const [loanStats] = await db.execute(
      `SELECT COUNT(*) AS total_peminjaman,
              SUM(CASE WHEN status = 'Dipinjam' THEN 1 ELSE 0 END) AS sedang_dipinjam,
              SUM(CASE WHEN status = 'Dikembalikan' THEN 1 ELSE 0 END) AS sudah_dikembalikan
       FROM tabel_peminjaman`
    );
    const [recentLoans] = await db.execute(
      `SELECT p.id_peminjaman, p.nama_peminjam, p.status, p.tanggal_pinjam, b.judul AS judul_buku
       FROM tabel_peminjaman p
       LEFT JOIN tabel_buku b ON p.id_buku = b.id_buku
       ORDER BY p.id_peminjaman DESC
       LIMIT 5`
    );
    const [publisherStats] = await db.execute(
      `SELECT penerbit, COUNT(*) AS total
       FROM tabel_buku
       GROUP BY penerbit
       ORDER BY total DESC`
    );

    res.json({
      stats: {
        total_buku: Number(bookStats[0].total_buku || 0),
        total_peminjaman: Number(loanStats[0].total_peminjaman || 0),
        total_stok: Number(bookStats[0].total_stok || 0),
        sedang_dipinjam: Number(loanStats[0].sedang_dipinjam || 0),
        sudah_dikembalikan: Number(loanStats[0].sudah_dikembalikan || 0),
      },
      recentLoans,
      publisherStats,
    });
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil statistik", error: error.message });
  }
};

exports.getStatistik = async (req, res) => {
  try {
    const [statusStats] = await db.execute(
      `SELECT status, COUNT(*) AS total
       FROM tabel_peminjaman
       GROUP BY status`
    );
    const [publisherStats] = await db.execute(
      `SELECT penerbit, COUNT(*) AS total
       FROM tabel_buku
       GROUP BY penerbit
       ORDER BY total DESC`
    );
    const [stockStats] = await db.execute(
      `SELECT judul, stok FROM tabel_buku ORDER BY stok ASC LIMIT 6`
    );

    res.json({ statusStats, publisherStats, stockStats });
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data statistik", error: error.message });
  }
};
