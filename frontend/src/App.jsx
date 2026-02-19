import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuCategories from "./components/MenuCategories";
import MenuItems from "./components/MenuItems";
import AddMenu from "./components/AddMenu";
import AddItem from "./components/AddItem";
import Footer from "./components/Footer";
import AppetizersSection from "./components/AppetizersSection";

function App() {
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [menus, setMenus] = useState([]);

  // Fetch all menus from backend
  const fetchMenus = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/menus");
      const data = await res.json();
      setMenus(data);
    } catch (err) {
      console.error("Error fetching menus:", err);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  // Called by AddMenu after a new menu/submenu is added
  const handleMenuAdded = (newMenu) => {
    // Option 1: Add to state immediately
    setMenus(prev => [...prev, newMenu]);

    // Option 2 (better): refetch all menus to get consistent hierarchy
    // fetchMenus();
  };

  return (
    <>
      <Navbar />
      <Hero />

      {/* ADMIN FORMS */}
      <AddMenu onMenuAdded={handleMenuAdded} />
      <AddItem menus={menus} />

      {/* USER VIEW */}
      <MenuCategories menus={menus} onSelectMenu={setSelectedMenu} />
      {selectedMenu && <MenuItems menu={selectedMenu} allMenus={menus} />}

      <AppetizersSection />
      <Footer />
    </>
  );
}

export default App;
