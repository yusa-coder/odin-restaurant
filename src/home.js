export default function loadHome(container) {
  const page = document.createElement("div");
  page.className = "page";
  const hero = document.createElement("div");
  hero.className = "hero";
  const img = document.createElement("img");
  img.alt = "A warm, inviting dish";
  img.src =
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=320&q=80";
  img.loading = "lazy";
  const copy = document.createElement("div");
  const h1 = document.createElement("h1");
  h1.textContent = "SPACE Restaurant";
  const p1 = document.createElement("p");
  p1.textContent =
    "Welcome to the coziest corner of the internet: wood-fired flavors, bright seasonal sides, and desserts that disappear suspiciously fast.";
  const p2 = document.createElement("p");
  p2.textContent =
    "Hours: Tue–Sun 5pm–10pm. Walk-ins welcome, reservations encouraged.";
     copy.append(h1, p1, p2);
  hero.append(img, copy);
  const note = document.createElement("p");
  note.textContent =
    "Tip: Click the tabs above to see our Menu and Contact info.";
  page.append(hero, note);
  container.appendChild(page);
}