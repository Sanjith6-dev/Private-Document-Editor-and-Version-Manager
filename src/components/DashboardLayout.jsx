import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function DashboardLayout({ isAuthenticated, setIsAuthenticated }) {
  const navigate = useNavigate();

  // Guard: Redirect to /login if NOT authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div style={{ width: 200, padding: 20, background: "#e5e5e5" }}>
        <h3>Sidebar</h3>
        <button onClick={() => navigate("/app")}>Documents</button>
        <br /><br />
        <button onClick={() => navigate("/app/edit")}>Edit Document</button>
        <br /><br />
        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* Main Area */}
      <div style={{ padding: 20, flex: 1 }}>
        <h2>Dashboard</h2>
        <Outlet />
      </div>
    </div>
  );
}
