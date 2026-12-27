
import { useState } from "react";
import { Link } from "react-router";
import { FiMenu, FiX, FiSearch, FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold tracking-wide">
          Shop<span className="text-blue-500">ify.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-blue-400 transition">Home</Link>
          <Link to="/products" className="hover:text-blue-400 transition">Products</Link>
          <Link to="/categories" className="hover:text-blue-400 transition">Categories</Link>
          <Link to="/about" className="hover:text-blue-400 transition">About</Link>
          <Link to="/contact" className="hover:text-blue-400 transition">Contact</Link>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className="text-xl hover:text-blue-400 transition">
            <FiSearch />
          </button>

          <button className="text-xl hover:text-blue-400 transition">
            <FiShoppingCart />
          </button>

          <Link
            to="/login"
            className="bg-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6 pt-2 border-t border-slate-800">
          <Link onClick={() => setIsOpen(false)} to="/">Home</Link>
          <Link onClick={() => setIsOpen(false)} to="/products">Products</Link>
          <Link onClick={() => setIsOpen(false)} to="/categories">Categories</Link>
          <Link onClick={() => setIsOpen(false)} to="/about">About</Link>
          <Link onClick={() => setIsOpen(false)} to="/contact">Contact</Link>
          <Link onClick={() => setIsOpen(false)} to="/login" className="bg-blue-600 text-center py-2 rounded-lg">
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}