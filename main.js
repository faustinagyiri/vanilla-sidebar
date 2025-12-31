const btn = document.querySelector(".btn");
const sidebar = document.querySelector(".sidebar");
const searchBtn = document.querySelector(".search");
const listItem = document.querySelector(".list-item");

btn.onclick = () => {
  sidebar.classList.toggle("active");
};

searchBtn.onclick = () => {
  sidebar.classList.toggle("active");
};

function activeLink() {
  listItem.forEach((item) => item.classList.remove("active"));
  this.classList.add("active");
}

listItem.forEach((item) => (item.onclick = activeLink));
