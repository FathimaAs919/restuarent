const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Menu",
      default: null, // null = main menu
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);
