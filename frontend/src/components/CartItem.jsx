import { TrashIcon } from "@heroicons/react/24/outline";

export default function CartItem({ item, onQty, onRemove }) {
  const { product, qty } = item;
  const total = product.price * qty;

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-5 flex items-center gap-6">

      <img src={product.image} className="w-20 h-20 object-cover rounded-xl bg-gray-100" />

      <div className="flex-1">
        <p className="text-lg font-semibold">{product.name}</p>
        <p className="text-gray-500 text-sm">₹{product.price} each</p>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => onQty(product.id, qty - 1)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200">-</button>
        <span className="w-6 text-center font-medium">{qty}</span>
        <button onClick={() => onQty(product.id, qty + 1)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200">+</button>
      </div>

      <p className="text-lg font-semibold w-20 text-right">₹{total}</p>

      <button onClick={() => onRemove(item.id)} className="p-2 hover:bg-red-50 rounded-full">
        <TrashIcon className="w-6 h-6 text-gray-600 hover:text-red-600" />
      </button>
    </div>
  );
}
