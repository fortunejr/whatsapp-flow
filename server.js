const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Fake in-memory menu
let menu = [];

// Add to menu
app.post("/menu/add", (req, res) => {
  const { name, category, saleQuantity, price } = req.body;
  const newItem = { id: Date.now(), name, category, saleQuantity, price, available: true };
  menu.push(newItem);
  res.json({ success: true, item: newItem });
});

// Update visibility
app.post("/menu/update", (req, res) => {
  const { id, availability } = req.body;
  let item = menu.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  item.availability = availability;
  res.json({ success: true, item });
});

// Fetch menu
app.get("/menu", (req, res) => {
  res.json(menu);
});

// Delete from menu
app.delete("/menu/:id", (req, res) => {
  const { id } = req.params;
  menu = menu.filter(i => i.id != id);
  res.json({ success: true, id });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
