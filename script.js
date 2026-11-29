const cities = [
  { name: "Kaboul", country: "Afghanistan" },
  { name: "Lusaka", country: "Zambie" },
  { name: "Ankara", country: "Turquie" },
  { name: "Berne", country: "Suisse" },
  { name: "Khartoum", country: "Soudan" },
  { name: "Douala", country: "Cameroon" },
  { name: "Bafoussam", country: "Cameroon" },
  { name: "Edéa", country: "Cameroon" },
  { name: "Doha", country: "Qatar" },
  { name: "New Delhi", country: "Inde" },
  { name: "Lisbonne", country: "Portugal" },
  { name: "Porto", country: "Portugal" },
  { name: "Mascate", country: "Oman" },
  { name: "Tripolie", country: "Libye" },
  { name: "Paris", country: "France" },
  { name: "Lille", country: "France" },
  { name: "Nantes", country: "France" },
  { name: "Marseille", country: "France" },
  { name: "Bordeaux", country: "France" },
  { name: "Madrid", country: "Espagne" },
  { name: "Barcelone", country: "Espagne" },
  { name: "Seville", country: "Espagne" },
  { name: "Washington", country: "Etat-Unis" },
  { name: "Libreville", country: "Gabon" },
  { name: "Abuja", country: "Nigeria" },
  { name: "Sangmélima", region: "Sud" },
  { name: "Porto-Novo", country: "Benin" },
  { name: "Cotonou", country: "Benin" },
  { name: "Canberra", country: "Australie" },
  { name: "Gaborone", country: "Botswana" },
  { name: "Ouagadougou", country: "Burkina Faso" },
  { name: "Pretoria", country: "Afrique du Sud" },
  { name: "Manschester", counrty: "Angleterre" },
  { name: "Tokyo", country: "Japon" },
  { name: "Anfield", counrty: "Angleterre" },
  { name: "Londres", counrty: "Angleterre" },
  { name: "Buea", region: "Cameroun" },
  { name: "Stuttgart", country: "Allemagne" },
  { name: "Frankfurt", country: "Allemagne" },
  { name: "Berlin", country: "Allemagne" }
];

const grid = document.getElementById("cityGrid");
const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const resetButton = document.getElementById("resetButton");

const regions = [...new Set(cities.map(city => city.country))].sort((a, b) => a.localeCompare(b, "fr"));
regions.forEach(country => {
  const option = document.createElement("option");
  option.value = country;
  option.textContent = country;
  regionFilter.appendChild(option);
});

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function renderCities() {
  const query = normalize(searchInput.value.trim());
  const selectedRegion = regionFilter.value;

  const filtered = cities.filter(city => {
    const matchesName = normalize(city.name).includes(query);
    const matchesRegion = selectedRegion === "Toutes" || city.country === selectedRegion;
    return matchesName && matchesRegion;
  });

  grid.innerHTML = "";
  filtered.forEach((city, index) => {
    const card = document.createElement("article");
    card.className = "city-card";
    card.style.animationDelay = `${Math.min(index * 35, 350)}ms`;
    card.style.setProperty("--tint", ["#e4f3e9", "#fff3d4", "#fce8e8"][index % 3]);

    const top = document.createElement("div");
    top.className = "city-top";

    const heading = document.createElement("h3");
    heading.textContent = city.name;

    const number = document.createElement("span");
    number.className = "city-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const tag = document.createElement("span");
    tag.className = "region-tag";
    tag.textContent = city.country;

    top.append(heading, number);
    card.append(top, tag);
    grid.appendChild(card);
  });

  resultCount.textContent = `${filtered.length} ville${filtered.length > 1 ? "s" : ""} affichée${filtered.length > 1 ? "s" : ""}`;
  emptyState.hidden = filtered.length !== 0;
}

searchInput.addEventListener("input", renderCities);
regionFilter.addEventListener("change", renderCities);
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  regionFilter.value = "Toutes";
  renderCities();
});

renderCities();
