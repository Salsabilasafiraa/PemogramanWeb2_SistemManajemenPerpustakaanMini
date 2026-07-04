const db = require("../config/db");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "supersecret123";
const JWT_EXPIRES = "8h";

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username dan password wajib diisi" });
  }

  try {
    const [rows] = await db.execute("SELECT id, nama, username, password, role FROM `user` WHERE username = ?", [username]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Username tidak ditemukan." });
    }

    const user = rows[0];
    if (user.password !== password) {
      return res.status(401).json({ message: "Password salah." });
    }

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role, nama: user.nama }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES,
    });

    res.json({ message: "Login berhasil.", token, user: { id: user.id, nama: user.nama, username: user.username, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: "Gagal melakukan login", error: error.message });
  }
};

exports.logout = async (req, res) => {
  res.json({ message: "Logout berhasil" });
};

exports.profile = async (req, res) => {
  try {
    const user = req.user;
    res.json({ id: user.id, nama: user.nama, username: user.username, role: user.role });
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil profil", error: error.message });
  }
};
