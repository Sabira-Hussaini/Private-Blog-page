import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import { Outlet } from "react-router-dom";

export default function Layout({ darkMode, setDarkMode }) {
  return (
    <div
      className={
        darkMode
          ? "bg-[#0f172a] text-white min-h-screen"
          : "bg-gray-50 text-gray-900 min-h-screen"
      }
    >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* CLEAN MAIN */}
      <main className="w-full px-4 py-8">
        <Outlet context={{ darkMode }} />
      </main>

      <Footer darkMode={darkMode} />
    </div>
  );
}