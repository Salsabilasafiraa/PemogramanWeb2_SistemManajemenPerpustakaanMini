import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Layout({ children }) {
  return (
    <div className="d-flex flex-column flex-lg-row min-vh-100 bg-light">
      <Sidebar />

      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="p-3 p-lg-4">{children}</div>
      </div>
    </div>
  );
}

export default Layout;