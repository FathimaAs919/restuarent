import React, { useState } from "react";
import "../styles/MenuCategories.css";

const MenuItem = ({ menu, menus, activeMenu, onSelectMenu, level = 0 }) => {
  const subMenus = menus.filter(m => String(m.parentId) === String(menu._id));
  const [isHover, setIsHover] = useState(false);

  const isOpen = subMenus.length > 0 && (isHover || menu._id === activeMenu);

  return (
    <div
      className="menu-item-wrapper"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{ marginLeft: level * 20, marginTop: "5px" }}
    >
      <button
        className={`menu-category ${activeMenu === menu._id ? "active" : ""}`}
        onClick={() => onSelectMenu(menu)}
      >
        {menu.name}
      </button>
{/* Popup for description */}
      {isHover && menu.description && (
        <div className="menu-tooltip">
          {menu.description}
        </div>
      )}

      {isOpen && (
        <div className="submenu">
          {subMenus.map(sub => (
            <MenuItem
              key={sub._id}
              menu={sub}
              menus={menus}
              activeMenu={activeMenu}
              onSelectMenu={onSelectMenu}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const MenuCategories = ({ menus, onSelectMenu }) => {
  const [activeMenu, setActiveMenu] = useState(null);

  const handleClick = (menu) => {
    setActiveMenu(menu._id);
    onSelectMenu(menu);
  };

  return (
    <section className="menu-categories">
      <div className="menu-buttons">
        {menus
          .filter(menu => menu.parentId === null)
          .map(menu => (
            <MenuItem
              key={menu._id}
              menu={menu}
              menus={menus}
              activeMenu={activeMenu}
              onSelectMenu={handleClick}
            />
          ))}
      </div>
    </section>
  );
};

export default MenuCategories;
