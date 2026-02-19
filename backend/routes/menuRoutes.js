const express = require("express");
const router = express.Router();
const {
  createMenu,
  getAllMenus,
  getRootMenus,
  getChildMenus,
} = require("../controllers/menuController");

router.post("/", createMenu);
router.get("/", getAllMenus);       // returns all menus
router.get("/roots", getRootMenus); // only main menus
router.get("/:id/children", getChildMenus);

module.exports = router;
