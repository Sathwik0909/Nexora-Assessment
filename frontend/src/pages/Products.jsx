import { useEffect, useState } from "react";
import { fetchProducts, addOrUpdateCart } from "../api";
import ProductCard from "../components/ProductCard";
import { toast } from "react-hot-toast";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const add = async (id) => {
    await addOrUpdateCart(id, 1);
    toast.success("Added to cart!");
  };

  return (
    <>
     <div className="flex justify-center">
  <div className="w-full max-w-6xl px-4">
    <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={add} />
      ))}
    </div>
  </div>
</div>

    </>
  );
}
