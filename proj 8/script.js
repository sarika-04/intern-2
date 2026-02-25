const data = [
  { title: "Stranger Things", type: "series", img: "https://via.placeholder.com/200x280" },
  { title: "Money Heist", type: "series", img: "https://via.placeholder.com/200x280" },
  { title: "Breaking Bad", type: "series", img: "https://via.placeholder.com/200x280" },
  { title: "Inception", type: "movie", img: "https://via.placeholder.com/200x280" },
  { title: "Interstellar", type: "movie", img: "https://via.placeholder.com/200x280" },
  { title: "Avengers", type: "movie", img: "https://via.placeholder.com/200x280" }
];

const content = document.getElementById("content");
const sectionTitle = document.getElementById("sectionTitle");

function displayItems(items) {
  content.innerHTML = "";
  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <h3>${item.title}</h3>
    `;
    content.appendChild(card);
  });
}

function showAll() {
  sectionTitle.innerText = "Popular on Netflix";
  displayItems(data);
}

function showMovies() {
  sectionTitle.innerText = "Movies";
  displayItems(data.filter(item => item.type === "movie"));
}

function showSeries() {
  sectionTitle.innerText = "Series";
  displayItems(data.filter(item => item.type === "series"));
}

// Initial load
showAll();
