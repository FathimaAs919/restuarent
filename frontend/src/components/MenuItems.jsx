import { useEffect, useState } from "react";
import "../styles/MenuItems.css";

const MenuItems = ({ menu, allMenus = [] }) => {
  const [items, setItems] = useState([]);

  // Recursive function to get all menu IDs (menu + its submenus)
  const getAllMenuIds = (menuId) => {
    const childMenus = allMenus.filter(m => String(m.parentId) === String(menuId));
    const childIds = childMenus.flatMap(m => getAllMenuIds(m._id));
    return [menuId, ...childIds];
  };

  useEffect(() => {
    if (!menu?._id || !allMenus.length) return;

    const menuIds = getAllMenuIds(menu._id);

    Promise.all(
      menuIds.map(id =>
        fetch(`http://localhost:5000/api/items/${id}`).then(res => res.json())
      )
    )
      .then(results => setItems(results.flat()))
      .catch(err => console.error(err));
  }, [menu, allMenus]);

  return (
    <section className="menu-items">
      <h2 className="menu-title">{menu.name}</h2>

      {items.length === 0 ? (
        <p className="no-items">No items found</p>
      ) : (
        <div className="menu-items-grid">
          {items.map(item => (
            <div className="menu-item" key={item._id}>
              <div className="menu-item-header">
                <h3>{item.name}</h3>
                <span className="price">₹{item.price}</span>
              </div>
              <p className="description">{item.description || "No description available"}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MenuItems;
