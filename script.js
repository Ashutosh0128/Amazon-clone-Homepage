const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");

searchIcon.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if(query){
        alert("Searching for: " + query);
    } else {
        alert("Please enter something to search!");
    }
});

const backToTop = document.querySelector(".back-to-top");
backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const panelAll = document.querySelector(".panel-all");
const panelOps = document.querySelector(".panel-ops");

panelAll.addEventListener("click", () => {
    panelOps.classList.toggle("open");
});

const accountBox = document.querySelector(".account");
const listSelect = document.querySelector(".list");

accountBox.addEventListener("click", () => {
    listSelect.classList.toggle("open");
});

const globe = document.querySelector(".change-lang");
const langSelect = globe.querySelector("select");

globe.addEventListener("click", () => {
    langSelect.classList.toggle("open");
});

searchInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter"){
        searchIcon.click();
    }
});
