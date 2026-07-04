const db = require("../config/db");

const normalizeStatus = (status) => status?.trim();

const validatePeminjamanPayload = (data) => {
  const errors = [];
  if (!data.id_buku || Number.isNaN(Number(data.id_buku))) {
    errors.push("id_buku wajib diisi");
  }
  if (!data.nama_peminjam || String(data.nama_peminjam).trim().length < 2) {
    errors.push("nama_peminjam minimal 2 karakter");
  }
  if (!data.tanggal_pinjam) {
    errors.push("tanggal_pinjam wajib diisi");
  }
  if (!data.tanggal_kembali) {
    errors.push("tanggal_kembali wajib diisi");
  }
  const status = normalizeStatus(data.status);
  if (!status || !["Dipinjam", "Dikembalikan"].includes(status)) {
    errors.push("status harus Dipinjam atau Dikembalikan");
  }
  return errors;
};

exports.getPeminjaman = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT p.*, b.judul AS judul_buku
       FROM tabel_peminjaman p
       LEFT JOIN tabel_buku b ON p.id_buku = b.id_buku
       ORDER BY p.id_peminjaman DESC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data peminjaman", error: error.message });
  }
};

exports.getPeminjamanById = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT p.*, b.judul AS judul_buku
       FROM tabel_peminjaman p
       LEFT JOIN tabel_buku b ON p.id_buku = b.id_buku
       WHERE p.id_peminjaman = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data peminjaman tidak ditemukan" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data peminjaman", error: error.message });
  }
};

exports.createPeminjaman = async (req, res) => {
  const errors = validatePeminjamanPayload(req.body);
  if (errors.length) {
    return res.status(400).json({ message: "Validasi gagal", errors });
  }

  const { id_buku, nama_peminjam, tanggal_pinjam, tanggal_kembali, status } = req.body;

  try {
    const [bookRows] = await db.execute("SELECT id_buku FROM tabel_buku WHERE id_buku = ?", [id_buku]);
    if (bookRows.length === 0) {
      return res.status(400).json({ message: "Buku tidak ditemukan" });
    }

    const [result] = await db.execute(
      `INSERT INTO tabel_peminjaman (id_buku, nama_peminjam, tanggal_pinjam, tanggal_kembali, status)
       VALUES (?, ?, ?, ?, ?)`,
      [id_buku, String(nama_peminjam).trim(), tanggal_pinjam, tanggal_kembali, normalizeStatus(status)]
    );

    res.status(201).json({ message: "Peminjaman berhasil ditambahkan", data: { id_peminjaman: result.insertId } });
  } catch (error) {
    res.status(500).json({ message: "Gagal menambahkan peminjaman", error: error.message });
  }
};

exports.updatePeminjaman = async (req, res) => {
  const errors = validatePeminjamanPayload(req.body);
  if (errors.length) {
    return res.status(400).json({ message: "Validasi gagal", errors });
  }

  const { id_buku, nama_peminjam, tanggal_pinjam, tanggal_kembali, status } = req.body;

  try {
    const [bookRows] = await db.execute("SELECT id_buku FROM tabel_buku WHERE id_buku = ?", [id_buku]);
    if (bookRows.length === 0) {
      return res.status(400).json({ message: "Buku tidak ditemukan" });
    }

    const [result] = await db.execute(
      `UPDATE tabel_peminjaman
       SET id_buku = ?, nama_peminjam = ?, tanggal_pinjam = ?, tanggal_kembali = ?, status = ?
       WHERE id_peminjaman = ?`,
      [id_buku, String(nama_peminjam).trim(), tanggal_pinjam, tanggal_kembali, normalizeStatus(status), req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data peminjaman tidak ditemukan" });
    }

    res.json({ message: "Peminjaman berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ message: "Gagal memperbarui peminjaman", error: error.message });
  }
};

exports.deletePeminjaman = async (req, res) => {
  try {
    const [result] = await db.execute("DELETE FROM tabel_peminjaman WHERE id_peminjaman = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data peminjaman tidak ditemukan" });
    }
    res.json({ message: "Peminjaman berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus peminjaman", error: error.message });
  }
};
