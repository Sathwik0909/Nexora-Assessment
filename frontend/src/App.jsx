import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCart } from "./api";
import { Toaster } from "react-hot-toast";

export default function App({ children }) {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetchCart().then((c) => setCartCount(c.items?.length || 0));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl h-20 mx-auto px-8 py-6 flex items-center justify-between">

          <Link to="/" className="text-3xl font-bold text-blue-600 tracking-tight">
            VibeStore
          </Link>

          <nav className="hidden md:flex items-center gap-10 text-lg">
            <NavLink to="/" className={({ isActive }) => isActive ? "text-blue-600" : "hover:text-black"}>
              Products
            </NavLink>
            <NavLink to="/checkout" className={({ isActive }) => isActive ? "text-blue-600" : "hover:text-black"}>
              Checkout
            </NavLink>
          </nav>

          <Link to="/cart" className="relative hover:opacity-75 transition">
            <span className="material-icons text-4xl text-gray-800">shopping_cart</span>
           
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 flex-1">
        {children}
      </main>

      <Toaster position="top-center" />
    </div>
  );
}
