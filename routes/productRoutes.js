const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const productController = require("../controllers/productController");

router.post("/create",  productController.createProduct);
router.get("/get",   productController.getProducts);
router.put("/update/:id",   productController.updateProduct);
router.delete("/delete/:id",   productController.deleteProduct);



module.exports = router;


