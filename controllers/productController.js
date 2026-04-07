const db = require("../config/db");

// CREATE
exports.createProduct = (req, res) => {
  const { name, price } = req.body;

  db.query(
    "INSERT INTO products (name, price) VALUES (?, ?)",
    [name, price],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product Created" });
    }
  );
};

// READ ALL
exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// UPDATE
exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;

  db.query(
    "UPDATE products SET name=?, price=? WHERE id=?",
    [name, price, id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product Updated" });
    }
  );
};

// DELETE
exports.deleteProduct = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM products WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product Deleted" });
  });
};