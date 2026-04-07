import "./style.css";
import initialLoad from "./initialLoad";
import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";
console.log("Restaurant site loaded.");
function setActiveTab(activeId) {
  const buttons = document.querySelectorAll("header nav button");
  buttons.forEach((btn) => {
    const isActive = btn.id === activeId;
    if (isActive) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
}
function clearContent() {
  const content = document.getElementById("content");
  content.textContent = "";
  return content;
}
function render(tab) {
  const content = clearContent();
  tab(content);
}
function wireTabs() {
  const homeBtn = document.getElementById("tab-home");
  const menuBtn = document.getElementById("tab-menu");
  const contactBtn = document.getElementById("tab-contact");
  homeBtn.addEventListener("click", () => {
    setActiveTab("tab-home");
    render(loadHome);
  });
  menuBtn.addEventListener("click", () => {
    setActiveTab("tab-menu");
    render(loadMenu);
  });
  contactBtn.addEventListener("click", () => {
    setActiveTab("tab-contact");
    render(loadContact);
  });
}
const content = document.getElementById("content");
initialLoad(content);
setActiveTab("tab-home");
wireTabs();
