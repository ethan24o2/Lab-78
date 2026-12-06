
// Lab 7 & 8: Campus Cafe page (index.html).
// I used ChatGPT to draft, debug and explain the JavaScript.

// PART B: CHANGE THE PAGE

// Change the page heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "UTM Campus Cafe";

// Select the welcome note and button
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Show or hide the welcome note
noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");

  if (note.classList.contains("d-none")) {
    noteBtn.textContent = "Show note";
    noteBtn.setAttribute("aria-expanded", "false");
  } else {
    noteBtn.textContent = "Hide note";
    noteBtn.setAttribute("aria-expanded", "true");
  }
});

// Select the dark mode button
const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

// Switch between light and dark mode
themeBtn.addEventListener("click", function () {
  if (html.getAttribute("data-bs-theme") === "light") {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }
});

// PART C: CARDS FROM THE ARRAY

// Return a label based on the price
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// Create the HTML for one menu card
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button"
            class="btn-solid theme-primary save-btn"
            data-id="${item.id}"
            aria-pressed="false">
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}

// Select the card container and counters
const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");
const savedCount = document.querySelector("#savedCount");

// Display all menu cards
tourList.innerHTML = items.map(cardHTML).join("");

count.textContent = `${items.length} items`;
savedCount.textContent = "0";

// Handle clicks on all Save buttons
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  button.classList.toggle("is-saved");

  if (button.classList.contains("is-saved")) {
    button.textContent = "Saved";
    button.setAttribute("aria-pressed", "true");
  } else {
    button.textContent = "Save";
    button.setAttribute("aria-pressed", "false");
  }

  savedCount.textContent =
    tourList.querySelectorAll(".save-btn.is-saved").length;
});
