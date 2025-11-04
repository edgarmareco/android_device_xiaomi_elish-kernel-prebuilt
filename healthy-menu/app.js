const menuGrid = document.querySelector("#menuGrid");
const categorySelect = document.querySelector("#category");
const nutritionSelect = document.querySelector("#nutri");
const searchInput = document.querySelector("#search");
const onlyFavoritesCheck = document.querySelector("#onlyFavorites");
const suggestionsContainer = document.querySelector("#suggestions");
const refreshSuggestionsBtn = document.querySelector("#refreshSuggestions");
const plannerSlots = document.querySelectorAll(".planner__slots");
const resultsCount = document.querySelector("#resultsCount");
const themeToggle = document.querySelector("#themeToggle");

const MENU_DATA = (() => {
  const categories = {
    desayunos: {
      label: "Desayunos energéticos",
      accent: "var(--gradient-sunrise)",
    },
    smoothies: {
      label: "Smoothies y jugos",
      accent: "var(--gradient-sky)",
    },
    ensaladas: {
      label: "Ensaladas frescas",
      accent: "var(--gradient-forest)",
    },
    bowls: {
      label: "Bowls balanceados",
      accent: "var(--gradient-ocean)",
    },
    proteicos: {
      label: "Proteicos",
      accent: "var(--gradient-mint)",
    },
    snacks: {
      label: "Snacks inteligentes",
      accent: "var(--gradient-citrus)",
    },
    postres: {
      label: "Postres ligeros",
      accent: "var(--gradient-lilac)",
    },
    sopas: {
      label: "Sopas y cremas",
      accent: "var(--gradient-dragonfruit)",
    },
  };

  const createItem = (id, name, description, category, macros, tags) => ({
    id,
    name,
    description,
    category,
    macros,
    tags,
  });

  const items = [];
  const sampleMacros = [
    { calories: 320, protein: 18, carbs: 38, fats: 10 },
    { calories: 280, protein: 12, carbs: 32, fats: 8 },
    { calories: 410, protein: 24, carbs: 44, fats: 14 },
    { calories: 195, protein: 6, carbs: 28, fats: 7 },
    { calories: 520, protein: 36, carbs: 42, fats: 18 },
  ];
  const tagLibrary = [
    "alto-proteina",
    "bajo-calorias",
    "rico-fibra",
    "antioxidante",
    "energetico",
    "rehidratante",
    "vegano",
    "sin-gluten",
    "sin-azucar",
    "whole30",
    "keto",
    "omega-3",
  ];

  const descriptors = [
    "Bowl",
    "Ensalada",
    "Smoothie",
    "Tostadas",
    "Quinoa",
    "Wrap",
    "Parfait",
    "Falafel",
    "Crema",
    "Soup",
    "Latte",
    "Shot",
    "Pancakes",
    "Overnight",
    "Rolls",
    "Risotto",
    "Tabule",
    "Bites",
    "Brownie",
    "Granola",
  ];

  const ingredients = [
    "matcha",
    "acai",
    "spirulina",
    "aguacate",
    "quinua",
    "edamame",
    "chía",
    "almendras",
    "arándanos",
    "mango",
    "cúrcuma",
    "jengibre",
    "cacao",
    "avena",
    "hemp",
    "kombocha",
    "pepino",
    "cítricos",
    "papaya",
    "frambuesa",
  ];

  const categoryKeys = Object.keys(categories);
  let idCounter = 1;

  for (let i = 0; i < 105; i += 1) {
    const category = categoryKeys[i % categoryKeys.length];
    const descriptor = descriptors[i % descriptors.length];
    const ingredient = ingredients[(i * 2) % ingredients.length];
    const extra = ingredients[(i * 3 + 5) % ingredients.length];

    const item = createItem(
      `item-${idCounter}`,
      `${descriptor} de ${ingredient} y ${extra}`,
      `Preparación saludable con ${ingredient}, ${extra} y superfoods que potencian tu día.`,
      category,
      sampleMacros[i % sampleMacros.length],
      Array.from({ length: 3 }, (_, idx) => tagLibrary[(i + idx) % tagLibrary.length])
    );

    items.push(item);
    idCounter += 1;
  }

  return { categories, items };
})();

const FAVORITE_KEY = "vital-kitchen-favorites";
const PLANNER_KEY = "vital-kitchen-planner";

const favorites = new Set(JSON.parse(localStorage.getItem(FAVORITE_KEY) || "[]"));
let plannerData = JSON.parse(localStorage.getItem(PLANNER_KEY) || "{}");

const renderCategoryOptions = () => {
  const fragment = document.createDocumentFragment();
  Object.entries(MENU_DATA.categories).forEach(([value, { label }]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    fragment.append(option);
  });
  categorySelect.append(fragment);
};

const formatMacros = ({ calories, protein, carbs, fats }) =>
  `${calories} kcal · ${protein}g P · ${carbs}g C · ${fats}g G`;

const menuCardTemplate = (item) => {
  const categories = MENU_DATA.categories;
  const container = document.createElement("article");
  container.className = "menu-card";
  container.dataset.id = item.id;
  container.style.setProperty("--card-accent", categories[item.category].accent);
  container.draggable = true;

  container.innerHTML = `
    <div class="menu-card__body">
      <div class="menu-card__top">
        <div>
          <span class="menu-card__category">${categories[item.category].label}</span>
          <h3>${item.name}</h3>
        </div>
        <button class="menu-card__favorite" aria-label="Favorito">${
          favorites.has(item.id) ? "★" : "☆"
        }</button>
      </div>
      <p>${item.description}</p>
      <div class="tag-list">
        ${item.tags
          .map((tag) => `<span class="tag" data-tag="${tag}">${tag.replace("-", " ")}</span>`)
          .join("")}
      </div>
      <div class="macros">
        <span>🔥 ${item.macros.calories} kcal</span>
        <span>💪 ${item.macros.protein}g</span>
        <span>⚡ ${item.macros.carbs}g</span>
        <span>🥑 ${item.macros.fats}g</span>
      </div>
      <div class="menu-card__actions">
        <button class="menu-card__add">Agregar al plan</button>
      </div>
    </div>
  `;

  return container;
};

const renderMenu = () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const categoryFilter = categorySelect.value;
  const nutritionFilter = nutritionSelect.value;
  const onlyFavorites = onlyFavoritesCheck.checked;

  const filteredItems = MENU_DATA.items.filter((item) => {
    if (onlyFavorites && !favorites.has(item.id)) {
      return false;
    }

    if (categoryFilter !== "todos" && item.category !== categoryFilter) {
      return false;
    }

    if (nutritionFilter !== "todos" && !item.tags.includes(nutritionFilter)) {
      return false;
    }

    if (searchTerm) {
      const haystack = `${item.name} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(searchTerm)) {
        return false;
      }
    }

    return true;
  });

  menuGrid.innerHTML = "";

  if (!filteredItems.length) {
    menuGrid.innerHTML = `<div class="no-results">No encontramos resultados con esos filtros. Ajusta la búsqueda.</div>`;
    resultsCount.textContent = "";
    return;
  }

  const fragment = document.createDocumentFragment();
  filteredItems.forEach((item) => fragment.append(menuCardTemplate(item)));
  menuGrid.append(fragment);

  resultsCount.textContent = `${filteredItems.length} opciones saludables disponibles.`;
};

const toggleFavorite = (id, button) => {
  if (favorites.has(id)) {
    favorites.delete(id);
    button.textContent = "☆";
    button.classList.remove("favorited");
  } else {
    favorites.add(id);
    button.textContent = "★";
    button.classList.add("favorited");
  }
  localStorage.setItem(FAVORITE_KEY, JSON.stringify(Array.from(favorites)));
  renderMenu();
};

const plannerSlotTemplate = (day, slot) => ({
  day,
  slot,
  title: `${slot} libre`,
  itemId: null,
});

const initPlannerData = () => {
  const days = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
  ];
  const slots = ["Desayuno", "Almuerzo", "Cena", "Snack"];

  const planner = {};
  days.forEach((day) => {
    planner[day] = slots.map((slot) => plannerSlotTemplate(day, slot));
  });
  return planner;
};

if (!Object.keys(plannerData).length) {
  plannerData = initPlannerData();
}

const savePlanner = () => {
  localStorage.setItem(PLANNER_KEY, JSON.stringify(plannerData));
};

const renderPlanner = () => {
  document.querySelectorAll(".planner__day").forEach((dayEl) => {
    const day = dayEl.dataset.day;
    const slotsContainer = dayEl.querySelector(".planner__slots");
    slotsContainer.innerHTML = "";

    plannerData[day].forEach((entry) => {
      const slot = document.createElement("div");
      slot.className = "planner__slot";
      slot.dataset.slot = entry.slot;
      slot.dataset.day = day;

      const title = document.createElement("span");
      title.className = "slot-title";
      title.textContent = entry.slot;

      const content = document.createElement("span");
      content.className = "slot-content";
      content.textContent = entry.itemId ? entry.title : "Selecciona una opción";

      const macros = document.createElement("span");
      macros.className = "slot-macros";
      macros.textContent = entry.description || "";

      if (entry.itemId) {
        slot.classList.add("filled");
        const removeBtn = document.createElement("button");
        removeBtn.className = "slot-remove";
        removeBtn.textContent = "Quitar";
        removeBtn.addEventListener("click", () => {
          entry.itemId = null;
          entry.title = `${entry.slot} libre`;
          entry.description = "";
          renderPlanner();
          savePlanner();
        });
        slot.append(title, content, macros, removeBtn);
      } else {
        slot.append(title, content, macros);
      }

      slotsContainer.append(slot);
    });
  });
};

const randomItems = (count = 4) => {
  const shuffled = MENU_DATA.items.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

const renderSuggestions = () => {
  suggestionsContainer.innerHTML = "";
  const picks = randomItems();

  picks.forEach((item) => {
    const card = document.createElement("div");
    card.className = "suggestion-card";
    card.innerHTML = `
      <strong>${item.name}</strong>
      <span>${MENU_DATA.categories[item.category].label}</span>
      <span>${formatMacros(item.macros)}</span>
      <button data-id="${item.id}">Agregar</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      addItemToPlanner(item);
    });

    suggestionsContainer.append(card);
  });
};

const addItemToPlanner = (item) => {
  const freeSlot = findFirstFreeSlot();
  if (!freeSlot) {
    alert("Tu plan semanal está completo. Libera un espacio para agregar más opciones.");
    return;
  }

  const { day, slotIndex } = freeSlot;
  plannerData[day][slotIndex] = {
    day,
    slot: plannerData[day][slotIndex].slot,
    title: item.name,
    itemId: item.id,
    description: formatMacros(item.macros),
  };

  renderPlanner();
  savePlanner();
};

const findFirstFreeSlot = () => {
  for (const [day, slots] of Object.entries(plannerData)) {
    const index = slots.findIndex((entry) => !entry.itemId);
    if (index !== -1) {
      return { day, slotIndex: index };
    }
  }
  return null;
};

const initDragAndDrop = () => {
  let draggedItem = null;

  menuGrid.addEventListener("dragstart", (event) => {
    const card = event.target.closest(".menu-card");
    if (!card) return;
    draggedItem = MENU_DATA.items.find((item) => item.id === card.dataset.id);
    event.dataTransfer.effectAllowed = "copy";
    card.classList.add("dragging");
  });

  menuGrid.addEventListener("dragend", (event) => {
    const card = event.target.closest(".menu-card");
    if (!card) return;
    card.classList.remove("dragging");
  });

  document.querySelectorAll(".planner__slot").forEach((slot) => {
    slot.addEventListener("dragover", (event) => {
      event.preventDefault();
      slot.dataset.active = "true";
      event.dataTransfer.dropEffect = "copy";
    });

    slot.addEventListener("dragleave", () => {
      slot.dataset.active = "false";
    });

    slot.addEventListener("drop", () => {
      slot.dataset.active = "false";
      if (!draggedItem) return;
      const day = slot.closest(".planner__day").dataset.day;
      const slotName = slot.dataset.slot;
      const slotIndex = plannerData[day].findIndex((entry) => entry.slot === slotName);
      plannerData[day][slotIndex] = {
        day,
        slot: slotName,
        title: draggedItem.name,
        itemId: draggedItem.id,
        description: formatMacros(draggedItem.macros),
      };
      renderPlanner();
      savePlanner();
    });
  });
};

const handleMenuClick = (event) => {
  const card = event.target.closest(".menu-card");
  if (!card) return;

  const id = card.dataset.id;
  if (event.target.classList.contains("menu-card__favorite")) {
    toggleFavorite(id, event.target);
    return;
  }

  if (event.target.classList.contains("menu-card__add")) {
    const item = MENU_DATA.items.find((entry) => entry.id === id);
    addItemToPlanner(item);
  }
};

const persistThemePreference = (theme) => {
  localStorage.setItem("vital-theme", theme);
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
};

const loadThemePreference = () => {
  const stored = localStorage.getItem("vital-theme");
  if (stored) {
    persistThemePreference(stored);
    return;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  persistThemePreference(prefersDark ? "dark" : "light");
};

const initSlots = () => {
  document.querySelectorAll(".planner__day").forEach((dayEl) => {
    const day = dayEl.dataset.day;
    const slotsContainer = dayEl.querySelector(".planner__slots");
    if (slotsContainer.children.length) return;

    plannerData[day].forEach((entry) => {
      const slot = document.createElement("div");
      slot.className = "planner__slot";
      slot.dataset.slot = entry.slot;
      slotsContainer.append(slot);
    });
  });
};

const bindEvents = () => {
  menuGrid.addEventListener("click", handleMenuClick);
  searchInput.addEventListener("input", renderMenu);
  categorySelect.addEventListener("change", renderMenu);
  nutritionSelect.addEventListener("change", renderMenu);
  onlyFavoritesCheck.addEventListener("change", renderMenu);
  refreshSuggestionsBtn.addEventListener("click", renderSuggestions);

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    persistThemePreference(current === "dark" ? "light" : "dark");
  });
};

const init = () => {
  renderCategoryOptions();
  initSlots();
  renderPlanner();
  renderMenu();
  renderSuggestions();
  initDragAndDrop();
  bindEvents();
  loadThemePreference();
};

document.addEventListener("DOMContentLoaded", init);
