const express = require("express");
const app = express();
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);


app.listen(3000, () => {
  console.log("line 14 Server running on port 3000: http://localhost:3000 ");
});