const express = require("express");
const router = express.Router();
const {
  askQuestion,
  getHistory,
} = require("../controllers/faqController");

router.post("/ask", askQuestion);
router.get("/history", getHistory);

module.exports = router;
