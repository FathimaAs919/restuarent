const MenuItem = require("../models/MenuItem");

// Create item under menu/submenu
exports.createItem = async (req, res) => {
  try {
    const { name, description, price, menuId } = req.body;

    const item = await MenuItem.create({
      name,
      description,
      price,
      menuId,
    });

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get items by menu
exports.getItemsByMenu = async (req, res) => {
  try {
    const items = await MenuItem.find({ menuId: req.params.menuId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
