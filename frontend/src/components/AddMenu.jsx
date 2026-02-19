import React, { useState, useEffect } from "react";
import "../styles/AddMenu.css";

const AddMenu = ({ onMenuAdded }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [parentId, setParentId] = useState("");
  const [mainMenus, setMainMenus] = useState([]);

  // Fetch main menus initially
  const fetchMainMenus = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/menus/roots");
      const data = await res.json();
      setMainMenus(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMainMenus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/menus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          parentId: parentId || null
        }),
      });

      const data = await res.json();

      // Notify parent App.jsx
      onMenuAdded(data);

      // If it's a root menu, update mainMenus so it shows as a parent option immediately
      if (!parentId) {
        setMainMenus(prev => [...prev, data]);
      }

      // Clear form
      setName("");
      setDescription("");
      setParentId("");

      alert("Menu added successfully!");
    } catch (err) {
      console.error(err);
      alert("Error adding menu");
    }
  };

  return (
    <section className="addmenu-section">
      <form onSubmit={handleSubmit} className="addmenu-form">
        <h3>Add Menu / Submenu</h3>
        <input
          placeholder="Menu Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={parentId} onChange={e => setParentId(e.target.value)}>
          <option value="">No Parent (Main Menu)</option>
          {mainMenus.map(menu => (
            <option key={menu._id} value={menu._id}>{menu.name}</option>
          ))}
        </select>
        <button type="submit">Add Menu</button>
      </form>
    </section>
  );
};

export default AddMenu;
