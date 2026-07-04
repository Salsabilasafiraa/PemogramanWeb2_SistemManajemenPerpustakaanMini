const db = require("../config/db");

const validateBukuPayload = (data) => {
  const errors = [];
  if (!data.judul || String(data.judul).trim().length < 2) {
    errors.push("judul minimal 2 karakter");
  }
  if (!data.penulis || String(data.penulis).trim().length < 2) {
    errors.push("penulis minimal 2 karakter");
  }
  if (!data.penerbit || String(data.penerbit).trim().length < 2) {
    errors.push("penerbit minimal 2 karakter");
  }
  if (!data.tahun_terbit || Number.isNaN(Number(data.tahun_terbit))) {
    errors.push("tahun_terbit wajib diisi");
  }
  if (data.stok === undefined || Number.isNaN(Number(data.stok))) {
    errors.push("stok wajib diisi");
  }
  return errors;
};

exports.getBuku = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM tabel_buku ORDER BY id_buku DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data buku", error: error.message });
  }
};

exports.getBukuById = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM tabel_buku WHERE id_buku = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Buku tidak ditemukan" });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data buku", error: error.message });
  }
};

exports.createBuku = async (req, res) => {
  const errors = validateBukuPayload(req.body);
  if (errors.length) {
    return res.status(400).json({ message: "Validasi gagal", errors });
  }

  const { judul, penulis, penerbit, tahun_terbit, stok } = req.body;

  try {
    const [result] = await db.execute(
      "INSERT INTO tabel_buku (judul, penulis, penerbit, tahun_terbit, stok) VALUES (?, ?, ?, ?, ?)",
      [String(judul).trim(), String(penulis).trim(), String(penerbit).trim(), Number(tahun_terbit), Number(stok)]
    );
    res.status(201).json({ message: "Buku berhasil ditambahkan", data: { id_buku: result.insertId } });
  } catch (error) {
    res.status(500).json({ message: "Gagal menambahkan buku", error: error.message });
  }
};

exports.updateBuku = async (req, res) => {
  const errors = validateBukuPayload(req.body);
  if (errors.length) {
    return res.status(400).json({ message: "Validasi gagal", errors });
  }

  const { judul, penulis, penerbit, tahun_terbit, stok } = req.body;

  try {
    const [result] = await db.execute(
      "UPDATE tabel_buku SET judul = ?, penulis = ?, penerbit = ?, tahun_terbit = ?, stok = ? WHERE id_buku = ?",
      [String(judul).trim(), String(penulis).trim(), String(penerbit).trim(), Number(tahun_terbit), Number(stok), req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Buku tidak ditemukan" });
    }

    res.json({ message: "Buku berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ message: "Gagal memperbarui buku", error: error.message });
  }
};

exports.deleteBuku = async (req, res) => {
  try {
    await db.execute("DELETE FROM tabel_peminjaman WHERE id_buku = ?", [req.params.id]);
    const [result] = await db.execute("DELETE FROM tabel_buku WHERE id_buku = ?", [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Buku tidak ditemukan" });
    }

    res.json({ message: "Buku berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus buku", error: error.message });
  }
};