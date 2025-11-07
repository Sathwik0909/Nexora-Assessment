import { useEffect, useState } from "react";
import { fetchCart, doCheckout } from "../api";
import ReceiptModal from "../components/ReceiptModal";
import { toast } from "react-hot-toast";

export default function Checkout() {
  const [cart, setCart] = useState({ total: 0 });
  const [receipt, setReceipt] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => { fetchCart().then(setCart); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return toast.error("Please fill all fields");
    const res = await doCheckout(name, email);
    setReceipt(res);
    toast.success("Order Placed Successfully!");
  };

  return (
    <>
      <div className="w-full flex justify-center px-4 py-14">
        <div className="w-full max-w-lg">

          <h1 className="text-3xl font-bold text-center mb-10">Checkout</h1>

          <div className="bg-white shadow-lg rounded-2xl p-8 space-y-8">

            {/* Total Display */}
            <div className="flex justify-between items-center p-5 border-b">
              <span className="text-lg text-gray-700">Order Total</span>
              <span className="text-3xl font-bold text-gray-900">₹{cart.total}</span>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-xl p-3 text-gray-800 focus:ring-blue-600 focus:ring-2 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-xl p-3 text-gray-800 focus:ring-blue-600 focus:ring-2 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-4 rounded-xl shadow-md transition-transform hover:scale-[1.03]"
              >
                Complete Checkout →
              </button>

            </form>

          </div>
        </div>
      </div>

      <ReceiptModal open={!!receipt} receipt={receipt} onClose={() => setReceipt(null)} />
    </>
  );
}
