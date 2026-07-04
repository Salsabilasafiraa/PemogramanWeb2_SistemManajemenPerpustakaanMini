import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layouts/Layout";
import { getBookById, updateBook } from "../services/api";
import Swal from "sweetalert2";

const initialState = {
  judul: "",
  penulis: "",
  penerbit: "",
  tahun_terbit: "",
  stok: "",
};

function EditBuku() {
  const { id } = useParams();
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadBook = async () => {
      try {
        const response = await getBookById(id);
        setForm({ ...response.data, tahun_terbit: response.data.tahun_terbit, stok: response.data.stok });
      } catch (error) {
        Swal.fire({ icon: "error", title: "Gagal memuat data buku" });
      }
    };

    loadBook();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.judul.trim()) newErrors.judul = "Judul wajib diisi";
    if (!form.penulis.trim()) newErrors.penulis = "Penulis wajib diisi";
    if (!form.penerbit.trim()) newErrors.penerbit = "Penerbit wajib diisi";
    if (!form.tahun_terbit) newErrors.tahun_terbit = "Tahun terbit wajib diisi";
    if (!form.stok || Number(form.stok) < 0) newErrors.stok = "Stok minimal 0";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await updateBook(id, { ...form, stok: Number(form.stok), tahun_terbit: Number(form.tahun_terbit) });
      Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Buku berhasil diperbarui", timer: 1500, showConfirmButton: false });
      navigate("/buku");
    } catch (error) {
      Swal.fire({ icon: "error", title: "Gagal memperbarui buku", text: error.response?.data?.message || "Terjadi kesalahan" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Edit Buku</h2>
          <p className="text-muted mb-0">Perbarui informasi buku yang terdaftar.</p>
        </div>
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label">Judul</label>
                <input name="judul" className={`form-control ${errors.judul ? "is-invalid" : ""}`} value={form.judul} onChange={handleChange} />
                {errors.judul && <div className="invalid-feedback">{errors.judul}</div>}
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Penulis</label>
                <input name="penulis" className={`form-control ${errors.penulis ? "is-invalid" : ""}`} value={form.penulis} onChange={handleChange} />
                {errors.penulis && <div className="invalid-feedback">{errors.penulis}</div>}
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Penerbit</label>
                <input name="penerbit" className={`form-control ${errors.penerbit ? "is-invalid" : ""}`} value={form.penerbit} onChange={handleChange} />
                {errors.penerbit && <div className="invalid-feedback">{errors.penerbit}</div>}
              </div>
              <div className="col-12 col-md-3">
                <label className="form-label">Tahun Terbit</label>
                <input type="number" name="tahun_terbit" className={`form-control ${errors.tahun_terbit ? "is-invalid" : ""}`} value={form.tahun_terbit} onChange={handleChange} />
                {errors.tahun_terbit && <div className="invalid-feedback">{errors.tahun_terbit}</div>}
              </div>
              <div className="col-12 col-md-3">
                <label className="form-label">Stok</label>
                <input type="number" name="stok" className={`form-control ${errors.stok ? "is-invalid" : ""}`} value={form.stok} onChange={handleChange} />
                {errors.stok && <div className="invalid-feedback">{errors.stok}</div>}
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              <button className="btn btn-primary" disabled={loading}>{loading ? "Menyimpan..." : "Simpan Perubahan"}</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/buku")}>Batal</button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditBuku;