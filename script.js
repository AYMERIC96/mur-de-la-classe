/**
 * Villes du Cameroun — script d'affichage interactif.
 *
 * Ce fichier contient :
 *   - `cities`       : la liste complète des villes, chacune liée à une région.
 *   - `regionColors` : une couleur de teinte (--tint) propre à chaque région.
 *
 * Le numéro affiché sur chaque carte est le RANG de la ville dans la liste
 * complète (`fullIndex`) : il reste donc STABLE même après une recherche ou
 * un filtrage par région.
 *
 * Raccourci clavier : la touche Échap vide la recherche et réaffiche toutes
 * les villes du Cameroun.
 *
 * Fonctions principales :
 *   - normalize()    : retire les accents pour une recherche insensible à la
 *                      casse (é/è/ê -> e, etc.).
 *   - renderCities() : construit les cartes selon le texte et la région choisis.
 */
const cities = [
  { name: "Bafoussam", region: "Ouest" },
  { name: "Dschang", region: "Ouest" },
  { name: "Mbouda", region: "Ouest" },
  { name: "Bangangté", region: "Ouest" },
  { name: "Foumban", region: "Ouest" },
  { name: "Douala", region: "Littoral" },
  { name: "Edéa", region: "Littoral" },
  { name: "Nkongsamba", region: "Littoral" },
  { name: "Manjo", region: "Littoral" },
  { name: "Yaoundé", region: "Centre" },
  { name: "Mbalmayo", region: "Centre" },
  { name: "Bafia", region: "Centre" },
  { name: "Eséka", region: "Centre" },
  { name: "Obala", region: "Centre" },
  { name: "Ebolowa", region: "Sud" },
  { name: "Kribi", region: "Sud" },
  { name: "Sangmélima", region: "Sud" },
  { name: "Ambam", region: "Sud" },
  { name: "Bertoua", region: "Est" },
  { name: "Batouri", region: "Est" },
  { name: "Abong-Mbang", region: "Est" },
  { name: "Yokadouma", region: "Est" },
  { name: "Garoua", region: "Nord" },
  { name: "Guider", region: "Nord" },
  { name: "Figuil", region: "Nord" },
  { name: "Poli", region: "Nord" },
  { name: "Maroua", region: "Extrême-Nord" },
  { name: "Kousséri", region: "Extrême-Nord" },
  { name: "Mokolo", region: "Extrême-Nord" },
  { name: "Yagoua", region: "Extrême-Nord" },
  { name: "Ngaoundéré", region: "Adamaoua" },
  { name: "Meiganga", region: "Adamaoua" },
  { name: "Tibati", region: "Adamaoua" },
  { name: "Banyo", region: "Adamaoua" },
  { name: "Bamenda", region: "Nord-Ouest" },
  { name: "Kumbo", region: "Nord-Ouest" },
  { name: "Wum", region: "Nord-Ouest" },
  { name: "Ndop", region: "Nord-Ouest" },
  { name: "Limbe", region: "Sud-Ouest" },
  { name: "Buea", region: "Sud-Ouest" },
  { name: "Kumba", region: "Sud-Ouest" },
  { name: "Mamfe", region: "Sud-Ouest" },
  { name: "Tiko", region: "Sud-Ouest" },
  { name: "Ekondo-Titi", region: "Sud-Ouest" },
  { name: "Bafang", region: "Ouest" },
  { name: "Baham", region: "Ouest" },
  { name: "Loum", region: "Littoral" },
  { name: "Yabassi", region: "Littoral" },
  { name: "Monatélé", region: "Centre" },
  { name: "Lolodorf", region: "Sud" },
  { name: "Campo", region: "Sud" },
  { name: "Bétaré-Oya", region: "Est" },
  { name: "Garoua-Boulaï", region: "Est" },
  { name: "Lagdo", region: "Nord" },
  { name: "Tcholliré", region: "Nord" },
  { name: "Mora", region: "Extrême-Nord" },
  { name: "Kaélé", region: "Extrême-Nord" },
  { name: "Tignère", region: "Adamaoua" },
  { name: "Djohong", region: "Adamaoua" },
  { name: "Bali", region: "Nord-Ouest" },
  { name: "Fundong", region: "Nord-Ouest" }
];

const regionColors = {
  "Adamaoua": "#fce4ec",
  "Centre": "#e3f2fd",
  "Est": "#e8f5e9",
  "Extrême-Nord": "#fff3e0",
  "Littoral": "#e0f7fa",
  "Nord": "#fff8e1",
  "Nord-Ouest": "#f3e5f5",
  "Ouest": "#ede7f6",
  "Sud": "#f1f8e9",
  "Sud-Ouest": "#fbe9e7"
};

const grid = document.getElementById("cityGrid");
const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const resetButton = document.getElementById("resetButton");

// Les régions du filtre sont déduites automatiquement des données des villes,
// puis triées selon l'ordre alphabétique français.
const regions = [...new Set(cities.map(city => city.region))].sort((a, b) => a.localeCompare(b, "fr"));
regions.forEach(region => {
  const option = document.createElement("option");
  option.value = region;
  option.textContent = region;
  regionFilter.appendChild(option);
});

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function renderCities() {
  const query = normalize(searchInput.value.trim());
  const selectedRegion = regionFilter.value;

  grid.innerHTML = "";
  let visibleCount = 0;

  cities.forEach((city, fullIndex) => {
    const matchesName = normalize(city.name).includes(query);
    const matchesRegion = selectedRegion === "Toutes" || city.region === selectedRegion;
    if (!matchesName || !matchesRegion) return;

    const card = document.createElement("article");
    card.className = "city-card";
    card.style.animationDelay = `${Math.min(visibleCount * 35, 350)}ms`;
    card.style.setProperty("--tint", regionColors[city.region] || "#e4f3e9");

    const top = document.createElement("div");
    top.className = "city-top";

    const heading = document.createElement("h3");
    heading.textContent = city.name;

    const number = document.createElement("span");
    number.className = "city-number";
    number.textContent = String(fullIndex + 1).padStart(2, "0");

    const tag = document.createElement("span");
    tag.className = "region-tag";
    tag.textContent = city.region;

    top.append(heading, number);
    card.append(top, tag);
    grid.appendChild(card);

    visibleCount += 1;
  });

  resultCount.textContent = `${visibleCount} ville${visibleCount > 1 ? "s" : ""} affichée${visibleCount > 1 ? "s" : ""}`;
  emptyState.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", renderCities);
regionFilter.addEventListener("change", renderCities);
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  regionFilter.value = "Toutes";
  renderCities();
});

// Touche Échap : vide la recherche et réaffiche toutes les villes.
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    renderCities();
  }
});

renderCities();
