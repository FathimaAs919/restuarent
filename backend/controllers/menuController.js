const Menu = require("../models/Menu");

// Create main menu or submenu
exports.createMenu = async (req, res) => {
  try {
    const { name, description, parentId } = req.body;
    const menu = await Menu.create({
      name,
      description,
      parentId: parentId || null, // null = main menu
    });
    res.status(201).json(menu);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Return all menus (root + submenus)
exports.getAllMenus = async (req, res) => {
  try {
    const menus = await Menu.find();
    res.json(menus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Return only root menus
exports.getRootMenus = async (req, res) => {
  try {
    const menus = await Menu.find({ parentId: null });
    res.json(menus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Return children of a menu
exports.getChildMenus = async (req, res) => {
  try {
    const menus = await Menu.find({ parentId: req.params.id });
    res.json(menus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
