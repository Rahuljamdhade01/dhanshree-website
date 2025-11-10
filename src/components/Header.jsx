import React from "react";
import { NavLink } from "react-router-dom";

const Nav = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        isActive
          ? "bg-blue-100 text-blue-600"
          : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
      }`
    }
  >
    {children}
  </NavLink>
);

export default function Header() {
  return (
    <header className="bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4 text-white">
        {/* Left Logo Section */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold shadow-sm">
            DT
          </div>
          <div>
            <div className="text-lg font-semibold leading-tight">
               Dhanashree Technologies
           
            </div>
            <div className="text-xs text-gray-100">
               JJ Software Co.
            </div>
          </div>
        </div>

        {/* Right Navigation */}
        <nav className="flex items-center gap-2">
          <Nav to="/">Home</Nav>
          <Nav to="/about">About</Nav>
          <Nav to="/services">Services</Nav>
          <Nav to="/careers">Careers</Nav>
          <Nav to="/contact">Contact</Nav>
          <a
            href="#"
            className="ml-4 inline-flex items-center gap-2 px-4 py-2 bg-white text-blue-600 font-medium rounded-md text-sm shadow hover:bg-gray-100 transition"
          >
          
          </a>
        </nav>
      </div>
    </header>
  );
}
