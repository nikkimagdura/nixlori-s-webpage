
/* INTERESTS */

const interests = [
    { name: "Leche Flan", category: "Food" },
    { name: "Chicken Tenders", category: "Food" },
    { name: "Ice Cream", category: "Food" },
    { name: "Mac and Cheese", category: "Food" },
    { name: "Spaghetti", category: "Food" },
    { name: "Lasagna", category: "Food" },
    { name: "Chocolate", category: "Food" },
    { name: "Pomelo", category: "Food" },
    { name: "Orange", category: "Food" },
    { name: "Mango", category: "Food" },
    { name: "Pineapple", category: "Food" },
    { name: "Guava", category: "Food" },
    { name: "Eggs", category: "Food" },
    { name: "Burger", category: "Food" },
    { name: "Fries", category: "Food" },

    { name: "Odetari", category: "Music" },
    { name: "Lumi Athena", category: "Music" },
    { name: "UPSAHL", category: "Music" },
    { name: "Mother Mother", category: "Music" },
    { name: "Melanie Martinez", category: "Music" },
    { name: "Ariana Grande", category: "Music" },
    { name: "Taylor Swift", category: "Music" },
    { name: "Lana Del Rey", category: "Music" },
    { name: "Cavetown", category: "Music" },
    { name: "Mitski", category: "Music" },
    { name: "Olivia Rodrigo", category: "Music" },
    { name: "TV Girl", category: "Music" },
    { name: "The Neighbourhood", category: "Music" },
    { name: "YOASOBI", category: "Music" },
    { name: "wave to earth", category: "Music" },

    { name: "Honkai Star Rail", category: "Games" },
    { name: "Roblox", category: "Games" },
    { name: "Minecraft", category: "Games" },
    { name: "Genshin Impact", category: "Games" },
    { name: "Cookie Run Kingdom", category: "Games" },
    { name: "Danganronpa", category: "Games" },

    { name: "Project SEKAI Songs", category: "Game Music" },

    { name: "Tartaglia", category: "Characters" },
    { name: "Hu Tao", category: "Characters" },
    { name: "Noelle", category: "Characters" },
    { name: "Diluc", category: "Characters" },
    { name: "Venti", category: "Characters" },
    { name: "March 7th", category: "Characters" },
    { name: "Sparkle", category: "Characters" },
    { name: "The Herta", category: "Characters" },
    { name: "Asuka", category: "Characters" },
    { name: "Kana", category: "Characters" },

    { name: "Drawing", category: "Hobbies" },
    { name: "Singing", category: "Hobbies" },
    { name: "Dancing", category: "Hobbies" },
    { name: "Editing", category: "Hobbies" },
    { name: "Doomscrolling", category: "Hobbies" },

    { name: "Red", category: "Favorites" },
    { name: "White", category: "Favorites" },
    { name: "Blue", category: "Favorites" },
    { name: "Pink", category: "Favorites" },
    { name: "Marvel Movies", category: "Favorites" },
    { name: "A Silent Voice", category: "Favorites" },
    { name: "The Amazing World of Gumball", category: "Favorites" },

    { name: "Extrovert but shy", category: "Random Facts" },
    { name: "Talkative when comfortable", category: "Random Facts" }
];


/* SEARCH ELEMENTS */

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("results");
const resultsArea = document.getElementById("resultsArea");
const resultCount = document.getElementById("resultCount");
const categoryButtons = document.querySelectorAll(".category");

let currentCategory = "All";


/* DISPLAY RESULTS */

function displayResults(items) {
    if (!resultsContainer || !resultsArea || !resultCount) return;

    resultsContainer.innerHTML = "";

    resultsArea.hidden = false;
    resultCount.textContent = `${items.length} result(s) found`;

    if (items.length === 0) {
        resultsContainer.innerHTML = "<p>No results found.</p>";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("result-card");
        card.textContent = item.name;

        resultsContainer.appendChild(card);
    });
}


/* SEARCH FUNCTION */

function searchInterests(term = "", saveHistory = true) {
    const query = term.toLowerCase().trim();

    const filtered = interests.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(query);

        const matchesCategory =
            currentCategory === "All" ||
            item.category === currentCategory;

        return matchesSearch && matchesCategory;
    });

    displayResults(filtered);

    if (query && saveHistory) {
        saveRecentSearch(term);
    }
}


/* SEARCH BUTTON */

if (searchButton && searchInput) {
    searchButton.addEventListener("click", () => {
        searchInterests(searchInput.value);
    });

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchInterests(searchInput.value);
        }
    });
}


/* CATEGORY FILTERS */

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        searchInterests(searchInput ? searchInput.value : "", false);
    });
});


/* RECENT SEARCHES */

let recentSearches = [];

try {
    recentSearches = JSON.parse(
        localStorage.getItem("recentSearches")
    ) || [];
} catch {
    recentSearches = [];
}


/* SAVE SEARCH */

function saveRecentSearch(term) {
    const cleanedTerm = term.trim();

    if (!cleanedTerm) return;

    recentSearches = recentSearches.filter(
        item => item.toLowerCase() !== cleanedTerm.toLowerCase()
    );

    recentSearches.unshift(cleanedTerm);
    recentSearches = recentSearches.slice(0, 5);

    localStorage.setItem(
        "recentSearches",
        JSON.stringify(recentSearches)
    );

    displayRecentSearches();
}


/* DISPLAY SEARCH HISTORY */

function displayRecentSearches() {
    const container = document.getElementById("recentSearches");

    if (!container) return;

    container.innerHTML = "";

    if (recentSearches.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No search history.</p>';

        return;
    }

    recentSearches.forEach(term => {
        const button = document.createElement("button");

        button.classList.add("recent-item");
        button.textContent = term;

        button.addEventListener("click", () => {

            if (searchInput) {
                searchInput.value = term;
            }

            currentCategory = "All";

            categoryButtons.forEach(btn => {
                btn.classList.toggle(
                    "active",
                    btn.dataset.category === "All"
                );
            });

            searchInterests(term, false);
        });

        container.appendChild(button);
    });
}

displayRecentSearches();


/* RANDOM SHOWCASE IMAGES */

const showcaseImages = [
    "Showcase1.webp",
    "Showcase2.webp",
    "Showcase3.jpe",
    "Showcase4.jpe"
];

function randomizeShowcase() {

    const image1 = document.getElementById("showcase1");
    const image2 = document.getElementById("showcase2");

    if (!image1 || !image2) return;

    const shuffled = [...showcaseImages];

    // Shuffle images
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Detect the current page folder
    const imageFolder = window.location.pathname.includes("/pages/")
        ? "../images/"
        : "images/";

    image1.src = imageFolder + shuffled[0];
    image2.src = imageFolder + shuffled[1];

    // Randomize image orientations
    const orientations = ["landscape", "portrait"];

    image1.className =
        orientations[Math.floor(Math.random() * orientations.length)];

    image2.className =
        orientations[Math.floor(Math.random() * orientations.length)];
}

randomizeShowcase();


/* HERO SLIDESHOW */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index) {

    if (slides.length === 0 || dots.length === 0) return;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
}


/* NEXT SLIDE */

function nextSlide() {
    if (slides.length === 0) return;

    const next = (currentSlide + 1) % slides.length;

    showSlide(next);
}


/* DOT BUTTONS */

dots.forEach(dot => {
    dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.slide));
    });
});


/* AUTOMATIC SLIDESHOW */

if (slides.length > 0) {
    setInterval(nextSlide, 5000);
}
