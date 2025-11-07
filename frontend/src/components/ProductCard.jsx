export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card flex flex-col">
      <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
        <img src={product.image} className="object-contain h-full p-4" />
      </div>

      <h3 className="mt-4 text-lg font-medium line-clamp-2">{product.name}</h3>
      <p className="text-xl font-semibold text-blue-600 mt-1 mb-4">₹{product.price}</p>

      <button className="btn mt-auto" onClick={() => onAdd(product.id)}>Add to Cart</button>
    </div>
  );
}
