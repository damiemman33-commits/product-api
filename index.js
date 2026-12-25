const express = require("express");
const app = express();

app.use(express.json()); //middleware format

let products = [
  { id: 1, name: "Phone", price: 150 },
  { id: 2, name: "Laptop", price: 900 },
  { id: 3, name: "Headphones", price: 50 },
]; // in-memory storage
let nextId = 4; // the next new product gets ID 4

//what find the product
const findProduct = (id) => products.find((p) => p.id === Number(id));

//what checkk name and price are valid
const isValid = (name, price) =>
  typeof name === "string" &&
  name.trim() !== "" &&
  typeof price === "number" &&
  price >= 0;

//create product
app.post("/products", (req, res) => {
  const { name, price } = req.body || {};
  if (!isValid(name, price)) {
    return res
      .status(400)
      .json({ message: "send a name (text) and price (number)" });
  }
  const product = { id: nextId++, name, price };
  products.push(product);
  res.status(201).json(product);
});

// get all procucts

app.get("/products", (req, res) => {
  res.json(products);
});

// get a product by id

app.get("/products/:id", (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: "product not found" });
  res.json(product);
});

//update a product
app.put("/products/:id", (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "product not found" });
  }

  const { name, price } = req.body || {};
  if (!isValid(name, price)) {
    return res
      .status(400)
      .json({ message: "send a name (text) and price (number)" });
  }

  product.name = name;
  product.price = price;
  res.json(product);
});

//delete a product

//delete a product

app.delete("/products/:id", (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: "product not found" });
  products = products.filter((p) => p.id !== product.id);
  res.json({ message: "product deleted" });
});

const PORT = process.env.port || 3000;
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
