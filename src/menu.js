function menuItem(name, description, price) {
  const card = document.createElement("div");
  card.className = "card";
  const h3 = document.createElement("h3");
  h3.textContent = name;
  const p = document.createElement("p");
  p.textContent = description;
  const cost = document.createElement("div");
  cost.className = "price";
  cost.textContent = price;
  card.append(h3, p, cost);
  return card;
}
export default function loadMenu(container) {
  const page = document.createElement("div");
  page.className = "page";
  const h2 = document.createElement("h2");
  h2.textContent = "Menu";
  const intro = document.createElement("p");
  intro.textContent =
    "Small menu, big energy. Everything is made fresh and tastes even better when shared.";
  const grid = document.createElement("div");
  grid.className = "menu-grid";
  grid.append(
    menuItem("Fire-Kissed Flatbread", "Charred tomatoes, basil, sea salt.", "$9"),
    menuItem("Golden Garlic Noodles", "Butter, garlic, chili, parmesan.", "$14"),
    menuItem("Crispy Citrus Salad", "Greens, orange, toasted seeds.", "$11"),
    menuItem("Midnight Chocolate Tart", "Rich cocoa + flaky crust.", "$8")
  );
    page.append(h2, intro, grid);
  container.appendChild(page);
}