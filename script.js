const API_KEY = "DEMO_KEY";

const currentImageContainer = document.getElementById(
  "current-image-container"
);

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");

const searchHistory = document.getElementById("search-history");


// Fetch Current Image on Page Load
window.onload = function () {
  getCurrentImageOfTheDay();
  addSearchToHistory();
};


// Get Current Image of the Day
async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];

  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${currentDate}`
    );

    const data = await response.json();

    displayImage(data);
  } catch (error) {
    showError("Failed to fetch current image.");
  }
}


// Get Image for Selected Date
async function getImageOfTheDay(date) {
  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`
    );

    const data = await response.json();

    displayImage(data);

    saveSearch(date);

    addSearchToHistory();
  } catch (error) {
    showError("Failed to fetch image.");
  }
}


// Display Image Data in UI
function displayImage(data) {
  currentImageContainer.innerHTML = `
    <h2>${data.title}</h2>
    <p><strong>Date:</strong> ${data.date}</p>
    <img src="${data.url}" alt="${data.title}" />
    <p>${data.explanation}</p>
  `;
}


// Save Search to Local Storage
function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem("searches", JSON.stringify(searches));
  }
}


// Add Search History to UI
function addSearchToHistory() {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  searchHistory.innerHTML = "";

  searches.forEach((date) => {
    const li = document.createElement("li");

    li.textContent = date;

    li.addEventListener("click", function () {
      getImageOfTheDay(date);
    });

    searchHistory.appendChild(li);
  });
}


// Show Error Message
function showError(message) {
  currentImageContainer.innerHTML = `
    <p class="error">${message}</p>
  `;
}


// Form Submit Event
searchForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const selectedDate = searchInput.value;

  if (selectedDate) {
    getImageOfTheDay(selectedDate);
  }
});