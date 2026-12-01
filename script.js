const facilities = [
  { name: "Principal Office",    icon: "", img: "principal.jpg", description: "Office for school administration and inquiries.", left: 62.0, top: 28.0 },
  { name: "Library",             icon: "", img: "library.jpg",   description: "A place for reading, research, and studying.",    left: 32.0, top: 56.0 },
  { name: "Computer Laboratory", icon: "", img: "comlab.jpg",    description: "A room for computer lessons and ICT activities.", left: 21.5, top: 34.0 },
  { name: "Science Laboratory",  icon: "", img: "scilab.jpg",    description: "A facility for science lessons and experiments.", left: 71.0, top: 52.0 },
  { name: "School Canteen",      icon: "", img: "canteen.jpg",   description: "A place where students can buy food and drinks.", left: 32.0, top: 34.0 },
  { name: "Comfort Room",        icon: "", img: "cr.jpg",        description: "A restroom facility for campus users.",         left: 22.0, top: 24.0 },
  { name: "School Entrance",     icon: "", img: "entrance.jpg",  description: "The sample main entry point of the campus.",    left: 50.0, top: 85.0 },
  // INAYOS NA YUNG TURO:
  { name: "HNT",                 icon: "", img: "hnt.jpg",       description: "HNT strand classrooms - Room 201, 202, 203.",   left: 22.5, top: 68.0 },
  { name: "ALS",                 icon: "", img: "als.jpg",       description: "ALS classrooms - ALS Room A.",                  left: 56.0, top: 16.0 },
];

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });
  document.querySelectorAll("nav button").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("nav button").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

const exploreBtn = document.getElementById("exploreBtn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    showPage("mapPage");
  });
}

function showDetails(name) {
  const facility = facilities.find(item => item.name === name);
  if (!facility) return;

  const details = document.getElementById("locationDetails");
  if (!details) return;
  details.style.display = "block";
  details.classList.add("show");

  const sx = 50, sy = 85;
  const corridorY = 52;
  const path = `M ${sx} ${sy} L ${sx} ${corridorY} L ${facility.left} ${corridorY} L ${facility.left} ${facility.top}`;

  details.innerHTML = `<h3>${facility.icon} ${facility.name}</h3><p>${facility.description}</p><div class="detail-map-wrap"><img src="school-map.jpg" class="detail-map-img"><svg class="detail-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${path}" /></svg><div class="map-dot" style="left:${facility.left}%; top:${facility.top}%"></div><span class="detail-start">YOU'RE HERE</span></div>`;
  details.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderMap(searchText = "") {
  const grid = document.getElementById("mapGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const matches = facilities.filter(f => f.name.toLowerCase().includes(searchText.toLowerCase()));
  if (matches.length === 0) {
    grid.innerHTML = '<p class="empty">No matching building found.</p>';
    return;
  }
  matches.forEach(facility => {
    const card = document.createElement("div");
    card.className = "facility-card";
    card.innerHTML = `<img src="${facility.img}" onerror="this.style.display='none'"><p>${facility.icon} ${facility.name}</p>`;
    card.addEventListener("click", () => showDetails(facility.name));
    grid.appendChild(card);
  });
}

const mapSearch = document.getElementById("mapSearch");
if (mapSearch) {
  mapSearch.addEventListener("input", e => {
    renderMap(e.target.value);
    const details = document.getElementById("locationDetails");
    if (details) details.style.display = "none";
  });
}

renderMap();