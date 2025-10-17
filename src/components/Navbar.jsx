import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="font-bold text-xl tracking-widest">FocusArena ⚡</h1>
        <div className="space-x-6 text-sm">
          <Link to="/" className="hover:text-yellow-300">Home</Link>
          <Link to="/arena" className="hover:text-yellow-300">Arena</Link>
          <Link to="/results" className="hover:text-yellow-300">Results</Link>
          <Link to="/wallet" className="hover:text-yellow-300">Wallet</Link>
        </div>
      </div>
    </nav>
  );
}
