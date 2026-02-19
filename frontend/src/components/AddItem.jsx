import React, { useState } from "react";
import "../styles/AddItem.css";

const AddItem = ({ menus }) => {
  const [selectedMenu, setSelectedMenu] = useState(""); // selected menu/submenu
  const [name, setName] = useState("");                 // item name
  const [description, setDescription] = useState("");   // item description
  const [price, setPrice] = useState("");               // item price

  // Recursive function to render menu options with hierarchy
  const renderMenuOptions = (menus, parentId = null, prefix = "") =>
    menus
      .filter(menu => String(menu.parentId) === String(parentId)) // find children
      .flatMap(menu => [
        <option key={menu._id} value={menu._id}>
          {prefix + menu.name} {/* display prefix for hierarchy */}
        </option>,
        ...renderMenuOptions(menus, menu._id, prefix + "🛑") // recursive for submenus
      ]);

  // Submit new item
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMenu) return alert("Select a menu/submenu!");

    try {
      const res = await fetch("http://localhost:5000/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          price,
          menuId: selectedMenu, // assign to submenu if selected
        }),
      });

      if (!res.ok) throw new Error("Failed to add item");

      // Clear form after success
      setName("");
      setDescription("");
      setPrice("");
      setSelectedMenu("");
      alert("Item added successfully!");
    } catch (err) {
      console.error("Error adding item:", err);
      alert("Error adding item");
    }
  };

  return (
    <section className="additem-section">
      <form onSubmit={handleSubmit} className="additem-form">
        <h3>Add Item</h3>

        <input
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
          required
        />

        <select
          value={selectedMenu}
          onChange={e => setSelectedMenu(e.target.value)}
          required
        >
          <option value="">Select Menu / Submenu</option>
          {renderMenuOptions(menus)} {/* Render main menus and submenus */}
        </select>

        <button type="submit">Add Item</button>
      </form>
    </section>
  );
};

export default AddItem;
