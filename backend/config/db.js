const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_perpustakaan",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function initializeDatabase() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
  });

  await connection.query("CREATE DATABASE IF NOT EXISTS db_perpustakaan");
  await connection.end();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS tabel_buku (
      id_buku INT PRIMARY KEY AUTO_INCREMENT,
      judul VARCHAR(255) NOT NULL,
      penulis VARCHAR(255) NOT NULL,
      penerbit VARCHAR(255) NOT NULL,
      tahun_terbit INT NOT NULL,
      stok INT NOT NULL DEFAULT 0
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS tabel_peminjaman (
      id_peminjaman INT PRIMARY KEY AUTO_INCREMENT,
      id_buku INT NOT NULL,
      nama_peminjam VARCHAR(255) NOT NULL,
      tanggal_pinjam DATE NOT NULL,
      tanggal_kembali DATE NOT NULL,
      status VARCHAR(50) NOT NULL,
      FOREIGN KEY (id_buku) REFERENCES tabel_buku(id_buku)
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS \`user\` (
      id INT PRIMARY KEY AUTO_INCREMENT,
      nama VARCHAR(255) NOT NULL,
      username VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('admin','user') NOT NULL DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const [users] = await pool.execute("SELECT COUNT(*) AS count FROM `user`");
  if (users[0].count === 0) {
    await pool.execute(
      "INSERT INTO `user` (nama, username, password, role) VALUES (?, ?, ?, ?), (?, ?, ?, ?)",
      ["Safira", "@safira", "user1", "user", "salsabila", "@salsabila", "admin1", "admin"]
    );
  }
}

initializeDatabase()
  .then(() => console.log("Database siap digunakan"))
  .catch((error) => console.error("Database initialization error:", error));

module.exports = pool;