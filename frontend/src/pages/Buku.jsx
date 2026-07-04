import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layouts/Layout";
import { deleteBook, getBooks } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function Buku() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === "admin";
  const itemsPerPage = 6;

  const fetchBooks = async () => {
    try {
      const response = await getBooks();
      setBooks(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    const keyword = search.toLowerCase();
    return books.filter((book) => `${book.judul} ${book.penulis}`.toLowerCase().includes(keyword));
  }, [books, search]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / itemsPerPage));
  const paginatedBooks = filteredBooks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus buku?",
      text: "Data buku akan dihapus dari sistem.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Ya, hapus",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteBook(id);
      Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Buku berhasil dihapus", timer: 1500, showConfirmButton: false });
      fetchBooks();
    } catch (error) {
      Swal.fire({ icon: "error", title: "Gagal menghapus buku", text: error.response?.data?.message || "Terjadi kesalahan" });
    }
  };

  return (
    <Layout>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Data Buku</h2>
          <p className="text-muted mb-0">Kelola koleksi buku dari database MySQL.</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary rounded-pill" onClick={() => navigate("/tambah-buku")}>
            <FaPlus className="me-2" /> Tambah Buku
          </button>
        )}
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body">
          <div className="row g-3 align-items-center mb-3">
            <div className="col-12 col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Cari berdasarkan judul atau penulis"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" />
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="text-center py-5 text-muted">Tidak ada data buku yang sesuai.</div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Judul</th>
                      <th>Penulis</th>
                      <th>Penerbit</th>
                      <th>Tahun</th>
                      <th>Stok</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedBooks.map((book) => (
                      <tr key={book.id_buku}>
                        <td>{book.judul}</td>
                        <td>{book.penulis}</td>
                        <td>{book.penerbit}</td>
                        <td>{book.tahun_terbit}</td>
                        <td>{book.stok}</td>
                        <td>
                          {isAdmin ? (
                            <div className="d-flex gap-2">
                              <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/edit-buku/${book.id_buku}`)}>
                                <FaEdit />
                              </button>
                              <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(book.id_buku)}>
                                <FaTrash />
                              </button>
                            </div>
                          ) : (
                            <span className="text-muted">Lihat saja</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <nav className="mt-3">
                <ul className="pagination justify-content-end">
                  {[...Array(totalPages)].map((_, index) => (
                    <li key={index + 1} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
                      <button className="page-link" onClick={() => setCurrentPage(index + 1)}>
                        {index + 1}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Buku;
