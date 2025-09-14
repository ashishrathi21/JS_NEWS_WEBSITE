let API_KEY = "724753be95494223ae7a9cd7ad59f2a9";
let container = document.querySelector(".container");

// UI Generator
function generateCard(articles) {
  let clutter = "";
  articles.forEach((article) => {
    clutter += `<div class="card">
            <img src="${
              article.urlToImage ||
              "https://plus.unsplash.com/premium_photo-1707080369554-359143c6aa0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bmV3c3xlbnwwfHwwfHx8MA%3D%3D"
            }">
            <div class="card-content">
              <h3>${article.title}</h3>
              <p>${article.description || article.content || ""}</p>
              <a href="${article.url}" target="_blank">Read More</a>
            </div>
          </div>`;
  });
  container.innerHTML = clutter;
}

// Fetch News by category
const getNews = async (category = "general") => {
  container.innerHTML = `<div class="loader">Loading news...</div>`;
  let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;
  let response = await fetch(url);
  if (!response.ok) {
    alert("Data unavailable at the moment. Please try again later");
    return;
  }
  let data = await response.json();
  generateCard(data.articles);
};

// Navbar clicks
document.querySelectorAll(".navbar ul li a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    let category = e.target.getAttribute("data-category");
    getNews(category);
  });
});

// Search functionality
document.getElementById("searchBtn").addEventListener("click", async () => {
  let query = document.getElementById("searchInput").value;
  if (query.trim() === "") return;
  container.innerHTML = "<p>Loading...</p>";
  let url = `https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`;
  let response = await fetch(url);
  let data = await response.json();
  generateCard(data.articles);
});

// Default news
getNews();
