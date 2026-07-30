import { useState } from "react";
import logo from "../assets/logo.png"

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow">
      <div className="flex justify-between items-center p-6">
        <img src={logo} alt="Localhost Logo" className="h-10 w-auto" />

        <nav className="hidden md:flex space-x-6 text-gray-700">
          <a href="#">Home</a>
          <a href="#">Stays</a>
          <a href="#">Become a host</a>
        </nav>

        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-gray-100 px-6 pb-4 space-y-2">
          <a href="#" className="block">Home</a>
          <a href="#" className="block">Stays</a>
          <a href="#" className="block">Become a host</a>
        </nav>
      )}
    </header>
  );
}
