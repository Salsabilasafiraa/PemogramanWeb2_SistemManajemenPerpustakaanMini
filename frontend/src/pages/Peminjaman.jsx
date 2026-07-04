import { useContext, useEffect, useState } from "react";
import Layout from "../layouts/Layout";
import {
  createLoan,
  deleteLoan,
  getBooks,
  getLoans,
  updateLoan,
} from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";
import { FaEdit, FaTrash } from "react-icons/fa";

const initialState = {
  id_buku: "",
  nama_peminjam: "",
  tanggal_pinjam: "",
  tanggal_kembali: "",
  status: "Dipinjam",
};

function Peminjaman() {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === "admin";

  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialState);

  const loadData = async () => {
  try {
    const [loanResponse, bookResponse] = await Promise.all([
      getLoans(),
      getBooks(),
    ]);

    console.log("BOOK RESPONSE =", bookResponse.data);

    setLoans(loanResponse.data);
    setBooks(bookResponse.data);

  } catch (err) {
    console.log(err);
  }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm(initialState);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      if (editingId) {
        await updateLoan(editingId, form);
      } else {
        await createLoan(form);
      }

      Swal.fire(
        "Berhasil",
        "Data berhasil disimpan",
        "success"
      );

      resetForm();
      loadData();
    } catch (err) {
      Swal.fire(
        "Error",
        err.response?.data?.message || "Terjadi kesalahan",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (loan) => {
    setEditingId(loan.id_peminjaman);

    setForm({
      id_buku: String(loan.id_buku),
      nama_peminjam: loan.nama_peminjam,
      tanggal_pinjam: loan.tanggal_pinjam,
      tanggal_kembali: loan.tanggal_kembali,
      status: loan.status,
    });
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus data?",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    await deleteLoan(id);

    Swal.fire(
      "Berhasil",
      "Data berhasil dihapus",
      "success"
    );

    loadData();
  };

  return (
    <Layout>

      {isAdmin && (
        <div className="card mb-4">
          <div className="card-body">

            <h4 className="mb-4">
              {editingId ? "Edit" : "Tambah"} Peminjaman
            </h4>

            <form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-md-4 mb-3">
                  <label>Nama Peminjam</label>

                  <input
                    className="form-control"
                    name="nama_peminjam"
                    value={form.nama_peminjam}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Buku</label>

                  <select
                    className="form-select"
                    name="id_buku"
                    value={form.id_buku}
                    onChange={handleChange}
                  >
                    <option value="">Pilih Buku</option>

                    {books.length > 0 ? (
                      books.map((book) => (
                        <option
                          key={book.id_buku}
                          value={book.id_buku}
                        >
                          {book.judul}
                        </option>
                      ))
                    ) : (
                      <option disabled>
                        Tidak ada buku
                      </option>
                    )}
                  </select>
                </div>

                <div className="col-md-2 mb-3">
                  <label>Tanggal Pinjam</label>

                  <input
                    type="date"
                    className="form-control"
                    name="tanggal_pinjam"
                    value={form.tanggal_pinjam}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-2 mb-3">
                  <label>Tanggal Kembali</label>

                  <input
                    type="date"
                    className="form-control"
                    name="tanggal_kembali"
                    value={form.tanggal_kembali}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Status</label>

                  <select
                    className="form-select"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Dipinjam">Dipinjam</option>
                    <option value="Dikembalikan">Dikembalikan</option>
                  </select>
                </div>

              </div>

              <button
                className="btn btn-primary"
                disabled={submitting}
              >
                {editingId ? "Update" : "Simpan"}
              </button>

            </form>

          </div>
        </div>
      )}

      <div className="card">
        <div className="card-body">

          {loading ? (
            <p>Loading...</p>
          ) : (
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Peminjam</th>
                  <th>Buku</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>

                {loans.map((loan) => (
                  <tr key={loan.id_peminjaman}>
                    <td>{loan.nama_peminjam}</td>
                    <td>{loan.judul_buku}</td>
                    <td>{loan.status}</td>

                    <td>

                      {isAdmin && (
                        <>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => handleEdit(loan)}
                          >
                            <FaEdit />
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              handleDelete(loan.id_peminjaman)
                            }
                          >
                            <FaTrash />
                          </button>
                        </>
                      )}

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>
          )}

        </div>
      </div>

    </Layout>
  );
}

export default Peminjaman;