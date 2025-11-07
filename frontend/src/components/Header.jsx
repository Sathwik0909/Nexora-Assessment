import { Link } from "react-router-dom";

export default function Header({ cartCount }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          VibeStore
        </Link>

        <Link to="/cart" className="relative flex items-center gap-2 text-gray-700 hover:text-blue-600 transition">
          <span className="material-icons">shopping_cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 text-xs bg-red-600 text-white rounded-full px-2 py-0.5">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
