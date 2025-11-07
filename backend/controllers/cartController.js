import axios from "axios";

// In-memory cart
let cart = [];

// Fetch product details from Fake Store API when needed
const getProduct = async (productId) => {
  const { data } = await axios.get(`https://fakestoreapi.com/products/${productId}`);
  return {
    id: data.id.toString(),
    name: data.title,
    price: Math.round(data.price * 80), // convert to INR
    image: data.image
  };
};

const computeCart = async () => {
  const items = [];
  for (let c of cart) {
    const product = await getProduct(c.productId);
    items.push({
      ...c,
      product
    });
  }
  const subtotal = items.reduce((t, item) => t + item.qty * item.product.price, 0);
  const total = subtotal;
  return { items, subtotal, total };
};

export const getCart = async (req, res) => {
  res.json(await computeCart());
};

export const addOrUpdateCart = async (req, res) => {
  const { productId, qty } = req.body;

  if (!productId || typeof qty !== "number")
    return res.status(400).json({ error: "Invalid body" });

  // Validate product exists in Fake Store API
  try { await getProduct(productId); }
  catch { return res.status(400).json({ error: "Product not found" }); }

  const existing = cart.find((c) => c.productId === productId);

  if (existing) {
    if (qty <= 0) cart = cart.filter(c => c.productId !== productId);
    else existing.qty = qty;
  } else {
    if (qty <= 0) return res.status(400).json({ error: "Quantity must be > 0" });
    cart.push({ id: "c_" + crypto.randomUUID(), productId, qty });
  }

  res.status(201).json(await computeCart());
};

export const removeFromCart = async (req, res) => {
  cart = cart.filter(c => c.id !== req.params.id);
  res.json(await computeCart());
};

export const checkout = async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: "name & email required" });

  const { items, total } = await computeCart();
  const orderId = "ord_" + crypto.randomUUID();
  const date = new Date().toISOString();

  cart = []; // empty cart after checkout

  res.json({ orderId, total, date, name, email, items });
};
