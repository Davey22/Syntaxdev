import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter(); // Get the current route

  useEffect(() => {
    // Check cookie for last state
    const lastState = Cookies.get("sidebarOpen") === "true";
    setIsOpen(lastState);
  }, []);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    Cookies.set("sidebarOpen", !isOpen, { expires: 7 }); // Save state for 7 days
  };

  return (
    <div className="relative h-screen">
      {/* Only show Hamburger Button on /app/app */}
      {router.pathname === "/app/app" && (
        <button
          onClick={toggleSidebar}
          className="absolute top-4 left-4 z-50 text-white bg-gray-800 p-2 rounded-md focus:outline-none"
        >
          <span className="material-icons">menu</span>
        </button>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={toggleSidebar}
          className="absolute top-4 right-4 text-white"
        >
          X
        </button>
        <div className="p-6">
          <h1 className="text-xl font-bold mb-6">SyntaxHunt</h1>
          <ul className="space-y-4">
            <li className="hover:text-gray-400">
              <a href="#">Dashboard</a>
            </li>
            <li className="hover:text-gray-400">
              <a href="#">Workspace</a>
            </li>
            <li className="hover:text-gray-400">
              <a href="#">Pockets</a>
            </li>
            <li className="hover:text-gray-400">
              <a href="#">Bounty</a>
            </li>
            <li className="hover:text-gray-400">
              <a href="#">Message</a>
            </li>
          </ul>
          <div className="mt-8 space-y-4">
            <button className="w-full bg-gray-800 p-2 rounded-md">
              Notifications
            </button>
            <button className="w-full bg-gray-800 p-2 rounded-md">
              Help Center
            </button>
            <button className="w-full bg-gray-800 p-2 rounded-md">
              Settings
            </button>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-4">
            <p>Username</p>
            <p className="text-gray-500">user@app.co</p>
          </div>
        </div>
      </div>
    </div>
  );
}
