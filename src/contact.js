export default function loadContact(container) {
  const page = document.createElement("div");
  page.className = "page";
  const h2 = document.createElement("h2");
  h2.textContent = "Contact";
  const p1 = document.createElement("p");
  p1.textContent = "Questions, reservations, or catering? Reach out anytime.";
  const phone = document.createElement("p");
  phone.innerHTML = "<strong>Phone:</strong> (555) 010-8080";
  const email = document.createElement("p");
  email.innerHTML = "<strong>Email:</strong> hello@space-restaurant.test";
  const addr = document.createElement("p");
  addr.innerHTML = "<strong>Address:</strong> 8080 Webpack Way, Localhost City";
  page.append(h2, p1, phone, email, addr);
  container.appendChild(page);
}