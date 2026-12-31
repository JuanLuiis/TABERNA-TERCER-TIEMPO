const MENU_ITEMS = [
  {
    id: "gilda-clasica",
    img: "assets/carta/gilda-clasica.jpg",
    categoria: "gildas",
    nombre: "Gilda Clásica del Cantábrico",
    descripcion: "Anchoa del Cantábrico en salazón, aceituna manzanilla deshuesada y piparra vasca en aceite de oliva virgen extra.",
    precio: "2,50 €",
    etiqueta: "Especialidad",
    alergenos: ["pescado", "sulfitos"]
  },
  {
    id: "gilda-boqueron",
    img: "assets/carta/gilda-boqueron.jpg",
    categoria: "gildas",
    nombre: "Gilda de Boquerón en Vinagre",
    descripcion: "Lomo de boquerón artesanal marinado en casa, aceituna gordal, piparra dulce y toque de AOVE.",
    precio: "2,50 €",
    etiqueta: "",
    alergenos: ["pescado", "sulfitos"]
  },
  {
    id: "gilda-ahumados",
    img: "assets/carta/gilda-ahumados.jpg",
    categoria: "gildas",
    nombre: "Gilda de Bacalao Ahumado y Queso",
    descripcion: "Dado de queso curado de oveja, lámina de bacalao ahumado, aceituna negra y guindilla suave.",
    precio: "2,80 €",
    etiqueta: "Recomendado",
    alergenos: ["pescado", "lacteos"]
  },
  {
    id: "ensaladilla-casa",
    img: "assets/carta/ensaladilla-casa.jpg",
    categoria: "tapas",
    nombre: "Ensaladilla Rusa de Jesuli",
    descripcion: "Receta tradicional de patata cocida, zanahoria, atún en aceite, huevo campero, mayonesa suave y picos de Jerez.",
    precio: "4,00 € / 8,50 €",
    etiqueta: "Top Ventas",
    alergenos: ["gluten", "huevo", "pescado"]
  },
  {
    id: "chicharrones-chiclana",
    img: "assets/carta/chicharrones-chiclana.jpg",
    categoria: "tapas",
    nombre: "Chicharrones Especiales de Chiclana",
    descripcion: "Finas lonchas de chicharrón especial chiclanero recién cortado, servidas con sal en escamas, limón y toque de orégano.",
    precio: "4,50 € / 9,00 €",
    etiqueta: "Producto Local",
    alergenos: []
  },
  {
    id: "papas-alinas",
    img: "assets/carta/papas-alinas.jpg",
    categoria: "tapas",
    nombre: "Papas Aliñás con Melva Canutera",
    descripcion: "Patata de Sanlúcar cocida al punto con cebolleta fresca, perejil, vinagre de Jerez, AOVE y lomos de melva.",
    precio: "4,20 € / 8,50 €",
    etiqueta: "Sin Gluten",
    alergenos: ["pescado", "sulfitos"]
  },
  {
    id: "empanada-ternera-picante",
    img: "assets/carta/empanada-ternera-picante.jpg",
    categoria: "empanadas",
    nombre: "Empanada Criolla de Ternera Picante",
    descripcion: "Masa casera horneada rellena de carne de ternera cortada a cuchillo, cebolla pochada, huevo duro, aceitunas y ají molido.",
    precio: "3,50 €",
    etiqueta: "Estrella",
    alergenos: ["gluten", "huevo"]
  },
  {
    id: "empanada-carne-suave",
    img: "assets/carta/empanada-carne-suave.jpg",
    categoria: "empanadas",
    nombre: "Empanada Argentina de Carne Suave",
    descripcion: "Relleno tradicional jugoso de ternera especiada sin picante, cebolleta dulce y pimiento rojo asado.",
    precio: "3,50 €",
    etiqueta: "",
    alergenos: ["gluten", "huevo"]
  },
  {
    id: "empanada-pollo",
    img: "assets/carta/empanada-pollo.jpg",
    categoria: "empanadas",
    nombre: "Empanada de Pollo Campero al Horno",
    descripcion: "Pechuga de pollo deshilachada cocinada a fuego lento con sofrito de verduras, hierbas aromáticas y toque cremoso.",
    precio: "3,50 €",
    etiqueta: "",
    alergenos: ["gluten", "lacteos"]
  },
  {
    id: "empanada-jamon-queso",
    img: "assets/carta/empanada-jamon-queso.jpg",
    categoria: "empanadas",
    nombre: "Empanada de Jamón York y Mozzarella",
    descripcion: "Generoso relleno fundente de queso mozzarella, provolone suave y jamón cocido extra.",
    precio: "3,50 €",
    etiqueta: "",
    alergenos: ["gluten", "lacteos"]
  },
  {
    id: "tabla-quesos-manzanares",
    img: "assets/carta/tabla-quesos-manzanares.jpg",
    categoria: "quesos",
    nombre: "Tabla Selección Quesos de Manzanares",
    descripcion: "Degustación curada traída directamente de Manzanares (La Mancha): curado en aceite, al romero y viejo de oveja.",
    precio: "7,50 € / 14,00 €",
    etiqueta: "Exclusivo",
    alergenos: ["lacteos"]
  },
  {
    id: "tabla-ibericos",
    img: "assets/carta/tabla-ibericos.jpg",
    categoria: "quesos",
    nombre: "Tabla de Ibéricos de Bellota",
    descripcion: "Surtido de caña de lomo ibérica, salchichón cular, chorizo ibérico y jamón curado acompañado de picos artesanos.",
    precio: "8,00 € / 15,00 €",
    etiqueta: "",
    alergenos: ["gluten"]
  },
  {
    id: "surtido-taberna",
    img: "assets/carta/surtido-taberna.jpg",
    categoria: "quesos",
    nombre: "Tabla Mixta Tercer Tiempo",
    descripcion: "Combinado ideal para compartir: selección de quesos manchegos de Manzanares, embutidos ibéricos y frutos secos.",
    precio: "15,50 €",
    etiqueta: "Para Compartir",
    alergenos: ["gluten", "lacteos", "frutos_secos"]
  },
  {
    id: "montadito-pringa",
    img: "assets/carta/montadito-pringa.jpg",
    categoria: "montaditos",
    nombre: "Montadito de Pringá Casera",
    descripcion: "Pan mollete tostado con pringá tradicional desmenuzada de puchero andaluz hecha a fuego lento.",
    precio: "3,20 €",
    etiqueta: "Clásico",
    alergenos: ["gluten"]
  },
  {
    id: "montadito-carne-mechada",
    img: "assets/carta/montadito-carne-mechada.jpg",
    categoria: "montaditos",
    nombre: "Montadito de Carne Mechada en su Jugo",
    descripcion: "Tierna carne mechada casera en pan crujiente con un toque de su propia salsa reducida y lascas de queso.",
    precio: "3,40 €",
    etiqueta: "Top Ventas",
    alergenos: ["gluten", "lacteos"]
  },
  {
    id: "montadito-lomo-queso",
    img: "assets/carta/montadito-lomo-queso.jpg",
    categoria: "montaditos",
    nombre: "Montadito de Lomo al Ajillo y Queso Viejo",
    descripcion: "Cinta de lomo adobada a la plancha con salsa suave al ajillo y lascas de queso curado de Manzanares.",
    precio: "3,40 €",
    etiqueta: "",
    alergenos: ["gluten", "lacteos"]
  },
  {
    id: "montadito-atun-pimientos",
    img: "assets/carta/montadito-atun-pimientos.jpg",
    categoria: "montaditos",
    nombre: "Montadito de Atún Rojo y Pimientos Asados",
    descripcion: "Ventresca de atún sobre pan cristal tostado con tiras de pimiento rojo asado a la leña y aceite de oliva.",
    precio: "3,80 €",
    etiqueta: "De Temporada",
    alergenos: ["gluten", "pescado"]
  },
  {
    id: "vino-fino-chiclana",
    img: "assets/carta/vino-fino-chiclana.jpg",
    categoria: "bodega",
    nombre: "Copa de Vino Fino de Chiclana",
    descripcion: "Vino fino seco de crianza biológica de bodegas locales de Chiclana, servido muy frío en catavino.",
    precio: "2,20 €",
    etiqueta: "D.O. Jerez",
    alergenos: ["sulfitos"]
  },
  {
    id: "vino-tinto-crianza",
    img: "assets/carta/vino-tinto-crianza.jpg",
    categoria: "bodega",
    nombre: "Copa de Tinto Selección (Ribera / Rioja)",
    descripcion: "Selección de tintos crianza y reserva servidos a temperatura óptima para maridar con quesos e ibéricos.",
    precio: "3,00 €",
    etiqueta: "",
    alergenos: ["sulfitos"]
  },
  {
    id: "vino-verdejo",
    img: "assets/carta/vino-verdejo.jpg",
    categoria: "bodega",
    nombre: "Copa de Blanco Verdejo D.O. Rueda",
    descripcion: "Vino blanco fresco, afrutado y equilibrado, ideal para acompañar nuestras gildas y ensaladilla.",
    precio: "2,80 €",
    etiqueta: "",
    alergenos: ["sulfitos"]
  },
  {
    id: "cana-cerveza",
    img: "assets/carta/cana-cerveza.jpg",
    categoria: "bodega",
    nombre: "Caña Bien Tirada / Tercio Frío",
    descripcion: "Cerveza tirada con la presión exacta y espuma cremosa en vaso helado.",
    precio: "1,80 € / 2,50 €",
    etiqueta: "",
    alergenos: ["gluten"]
  }
];

const ALLERGEN_LABELS = {
  gluten: "🌾 Gluten",
  lacteos: "🥛 Lácteos",
  huevo: "🥚 Huevo",
  pescado: "🐟 Pescado",
  frutos_secos: "🥜 Frutos Secos",
  sulfitos: "🍷 Sulfitos"
};

document.addEventListener("DOMContentLoaded", () => {
  const menuGrid = document.getElementById("menu-grid");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const categoryBtns = document.querySelectorAll(".cat-btn");
  const searchInput = document.getElementById("menu-search");
  const allergenCheckboxes = document.querySelectorAll("#allergen-filters input[type='checkbox']");
  const resetAllergensBtn = document.getElementById("reset-allergens");
  const clearAllBtn = document.getElementById("clear-all-btn");

  let activeCategory = "todos";
  let searchQuery = "";
  let excludedAllergens = [];

  function renderMenu() {
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === "todos" || item.categoria === activeCategory;
      const matchesSearch =
        item.nombre.toLowerCase().includes(searchQuery) ||
        item.descripcion.toLowerCase().includes(searchQuery);
      const hasExcludedAllergen = excludedAllergens.some((al) =>
        item.alergenos.includes(al)
      );
      return matchesCat && matchesSearch && !hasExcludedAllergen;
    });

    resultsCount.textContent =
      filtered.length === 1
        ? "Mostrando 1 especialidad"
        : `Mostrando ${filtered.length} especialidades`;

    if (filtered.length === 0) {
      menuGrid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    menuGrid.innerHTML = filtered
      .map((item) => {
        const badgeHtml = item.etiqueta
          ? `<span class="dish-badge">${item.etiqueta}</span>`
          : "";

        const allergensHtml =
          item.alergenos.length > 0
            ? item.alergenos
                .map((al) => `<span class="tag-allergen">${ALLERGEN_LABELS[al] || al}</span>`)
                .join("")
            : `<span class="tag-safe">✓ Libre de alérgenos principales</span>`;

        return `
          <article class="dish-card">
            <div class="dish-img-wrap">
              ${badgeHtml}
              <img src="${item.img}" alt="${item.nombre} - Taberna Tercer Tiempo" loading="lazy" />
            </div>
            <div class="dish-body">
              <div class="dish-top">
                <h3 class="dish-title">${item.nombre}</h3>
                <span class="dish-price">${item.precio}</span>
              </div>
              <p class="dish-desc">${item.descripcion}</p>
              <div class="dish-allergens">
                ${allergensHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderMenu();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderMenu();
  });

  allergenCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      excludedAllergens = Array.from(allergenCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.value);

      resetAllergensBtn.hidden = excludedAllergens.length === 0;
      renderMenu();
    });
  });

  resetAllergensBtn.addEventListener("click", () => {
    allergenCheckboxes.forEach((cb) => (cb.checked = false));
    excludedAllergens = [];
    resetAllergensBtn.hidden = true;
    renderMenu();
  });

  clearAllBtn.addEventListener("click", () => {
    activeCategory = "todos";
    searchQuery = "";
    searchInput.value = "";
    categoryBtns.forEach((b) => b.classList.remove("active"));
    categoryBtns[0].classList.add("active");
    allergenCheckboxes.forEach((cb) => (cb.checked = false));
    excludedAllergens = [];
    resetAllergensBtn.hidden = true;
    renderMenu();
  });

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("client-name").value.trim();
      const date = document.getElementById("booking-date").value;
      const time = document.getElementById("booking-time").value;
      const guests = document.getElementById("booking-guests").value;
      const zone = document.getElementById("booking-zone").value;
      const notes = document.getElementById("booking-notes").value.trim();

      let message = `¡Hola Taberna Tercer Tiempo! 👋 Soy *${name}* y me gustaría consultar disponibilidad de mesa:\n\n`;
      message += `📅 *Fecha:* ${date}\n`;
      message += `🕒 *Turno:* ${time}\n`;
      message += `👥 *Personas:* ${guests}\n`;
      message += `📍 *Zona:* ${zone}`;
      if (notes) {
        message += `\n📝 *Notas:* ${notes}`;
      }

      const phone = "34669424401";
      const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  renderMenu();
});