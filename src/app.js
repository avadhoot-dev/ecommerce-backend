import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Welcome to the Ecommerce Backend!");
});

app.get("/products", (req, res) => {
  const { category } = req.query;
  res.json({
    message: "Here is the complete product list",
    category: category,
  });
});

app.post("/products", (req, res) => {
  const product = req.body;
  if (
    typeof product.category !== "string" ||
    typeof product.name !== "string" ||
    !product.name ||
    product.name.trim() === "" ||
    !Number.isFinite(product.price) ||
    product.price <= 0 ||
    !product.category ||
    product.category.trim() === "" ||
    !Number.isInteger(product.stock) ||
    product.stock < 0
  ) {
    console.log("error in the sent data");
    res.status(400).json("Incorrect data sent");
  } else {
    res.json({
      message: "The product received successfully",
      product: product,
    });
  }
});

app.get("/products/:id", (req, res) => {
  res.send(`This is your product with the id ${req.params.id}`);
});
app.get("/categories", (req, res) => {
  res.send("Here r the product categories");
});

export default app;
