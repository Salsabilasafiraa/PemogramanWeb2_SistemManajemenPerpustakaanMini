import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaBook, FaChartBar, FaExchangeAlt, FaTachometerAlt, FaUserShield, FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

function Sidebar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const role = user?.role;

  const menu = [
    { to: role === "admin" ? "/admin" : "/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
    { to: "/buku", label: "Data Buku", icon: <FaBook /> },
    { to: "/peminjaman", label: "Peminjaman", icon: <FaExchangeAlt /> },
  ];

  if (role === "admin") {
    menu.push({ to: "/statistik", label: "Statistik", icon: <FaChartBar /> });
    menu.push({ to: "/admin", label: "Kelola User", icon: <FaUserShield /> });
  }

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="bg-primary text-white p-3 p-lg-4 d-flex flex-column" style={{ width: "260px", minHeight: "100vh" }}>
      <div className="d-flex align-items-center gap-2 mb-4">
        <div className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center" style={{ width: 42, height: 42 }}>
          <FaBook />
        </div>
        <div>
          <h5 className="mb-0">Perpustakaan</h5>
          <small className="text-white-50">{role === "admin" ? "Admin Panel" : "User Panel"}</small>
        </div>
      </div>

      <ul className="nav flex-column gap-2 flex-grow-1">
        {menu.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === "/dashboard" || item.to === "/admin"}
              className={({ isActive }) =>
                `nav-link rounded-pill px-3 py-2 d-flex align-items-center gap-2 ${isActive ? "bg-white text-primary" : "text-white"}`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <button className="btn btn-outline-light w-100" onClick={handleLogout}>
        <FaSignOutAlt className="me-2" /> Logout
      </button>
    </aside>
  );
}

export default Sidebar;