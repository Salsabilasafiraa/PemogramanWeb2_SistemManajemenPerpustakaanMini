import { FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-3 px-lg-4 py-3">
      <span className="navbar-brand mb-0 h4 text-primary">Sistem Manajemen Perpustakaan</span>
      <span className="d-flex align-items-center gap-2 text-muted">
        <FaUserCircle size={20} />
        Admin
      </span>
    </nav>
  );
}

export default Navbar;