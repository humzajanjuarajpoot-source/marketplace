import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/sidebar";
import { Navebar } from "../components/navebar";

export default function Layout() {
  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar on the left */}
      <Sidebar />
      
      <div style={{ flex: 1 }}>
        {/* Navbar at top */}
        <Navebar />
        
        {/* Main content changes depending on route */}
        <div style={{ padding: "20px" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
