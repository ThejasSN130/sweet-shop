import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      <div className="container mt-4">
        <Outlet /> {/* Pages render here */}
      </div>
    </div>
  );
}
