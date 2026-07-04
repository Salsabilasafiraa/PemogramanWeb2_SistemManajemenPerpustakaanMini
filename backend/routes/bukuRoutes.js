const express = require("express");
const router = express.Router();

const {
  getBuku,
  getBukuById,
  createBuku,
  updateBuku,
  deleteBuku,
} = require("../controllers/bukuController");

router.get("/", getBuku);
router.get("/:id", getBukuById);
router.post("/", createBuku);
router.put("/:id", updateBuku);
router.delete("/:id", deleteBuku);

module.exports = router;