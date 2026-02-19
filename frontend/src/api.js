const BASE_URL = "http://localhost:5000/api";

export const getMenus = async () =>
  fetch(`${BASE_URL}/menus`).then(res => res.json());

export const getMenuItems = async (menuId) =>
  fetch(`${BASE_URL}/items/${menuId}`).then(res => res.json());

export const createMenu = async (data) =>
  fetch(`${BASE_URL}/menus`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const createItem = async (data) =>
  fetch(`${BASE_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
