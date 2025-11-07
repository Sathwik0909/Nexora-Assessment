import axios from "axios";

export const getProducts = async (req, res) => {
  try {
    // Fetch products from Fake Store API
    const { data } = await axios.get("https://fakestoreapi.com/products");
    
    // Convert to your assessment-required fields
    const formatted = data.slice(0, 10).map(item => ({
      id: item.id.toString(),
      name: item.title,
      price: Math.round(item.price * 80), // convert USD → INR approx
      image: item.image
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Failed to fetch products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};
