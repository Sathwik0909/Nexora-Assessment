import { useEffect, useState } from "react";
import { fetchCart, addOrUpdateCart, removeFromCart } from "../api";
import CartItem from "../components/CartItem";
import { toast } from "react-hot-toast";

export default function Cart() {
  const [cart, setCart] = useState({ items: [], total: 0 });

  const load = () => fetchCart().then(setCart);
  useEffect(() => { load(); }, []);

  const updateQty = async (id, qty) => {
    if (qty < 1) return;
    await addOrUpdateCart(id, qty);
    load();
    toast.success("Quantity updated");
  };

  const deleteItem = async (id) => {
    await removeFromCart(id);
    load();
    toast.error("Item removed");
  };

  if (cart.items.length === 0)
    return (
      <h2 className="py-20 w-full h-full text-center text-gray-600 mt-20 text-2xl">
        Your cart is empty.
      </h2>
    );

  return (
    <div className="w-full flex justify-center px-4 py-12">
      <div className="w-full max-w-3xl">

        <p className="text-3xl font-bold text-center mb-10">
          Your Cart
        </p>

        {/* Cart Items */}
        <div className="flex flex-col items-center gap-5">
          {cart.items.map((item) => (
            <div key={item.id} className="w-full sm:w-[90%] md:w-[85%]">
              <CartItem
                item={item}
                onQty={updateQty}
                onRemove={deleteItem}
              />
            </div>
          ))}
        </div>

        {/* Summary + Checkout */}
        <div className="mt-10 w-full flex justify-center">
          <div className="bg-white shadow-lg rounded-2xl px-10 py-6 w-full max-w-md flex flex-col gap-4">

            <div className="flex items-center justify-between">
              <p className="text-xl font-semibold text-gray-700">Subtotal</p>
              <p className="text-2xl font-bold text-gray-900">₹{cart.total}</p>
            </div>

            <a
              href="/checkout"
              className="bg-blue-500 hover:bg-blue-600 text-white text-lg w-full text-center py-3 m-4 rounded-l "
            >
              Proceed to Checkout →
            </a>

          </div>
        </div>

      </div>
    </div>
  );
}
