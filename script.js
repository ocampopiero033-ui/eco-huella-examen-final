/* ==========================================================================
   ECO-HUELLA - INTERACCIONES, CÁLCULO DE HUELLA, CHATBOT IA Y VERIFICACIÓN
   ========================================================================== */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. DATOS DEL SISTEMA UNIVERSITARIO
  // --------------------------------------------------------------------------
  const EMISSION_FACTORS = {
    "Bicicleta / Scooter": 0.0,
    "Caminata": 0.0,
    "Bus Universitario": 0.04,
    "Metro / Corredor": 0.05,
    "Auto Compartido": 0.09,
    "Auto Particular": 0.19
  };

  const PARKING_DATA = [
    {
      id: "pk-1",
      nombre: "Ciclo-Estación Solar Campus Central",
      ubicacion: "Campus Central",
      precioCategoria: "Gratis",
      precioTexto: "Gratis con carné universitario",
      disponibilidadAlta: true,
      cupos: "28 de 32 espacios libres",
      detalle: "Techado con paneles solares, vigilancia 24/7 y punto de inflado."
    },
    {
      id: "pk-2",
      nombre: "Eco-Parking Puerta Norte (Bicis y Scooters)",
      ubicacion: "Puerta Norte",
      precioCategoria: "Gratis",
      precioTexto: "Gratis (Acceso QR)",
      disponibilidadAlta: true,
      cupos: "19 de 22 espacios libres",
      detalle: "Conexión directa con ciclovía universitaria y casilleros."
    },
    {
      id: "pk-3",
      nombre: "Estacionamiento Preferencial Carpool Ingeniería",
      ubicacion: "Facultad de Ingeniería",
      precioCategoria: "Económico",
      precioTexto: "S/ 2.00 por turno (Auto compartido)",
      disponibilidadAlta: true,
      cupos: "14 de 18 espacios libres",
      detalle: "Tarifa reducida para vehículos con 3 o más estudiantes."
    },
    {
      id: "pk-4",
      nombre: "Zona Movilidad Biblioteca General",
      ubicacion: "Biblioteca General",
      precioCategoria: "Estándar",
      precioTexto: "S/ 5.00 por día",
      disponibilidadAlta: false,
      cupos: "3 de 25 espacios libres",
      detalle: "Zona próxima a pabellones de posgrado y biblioteca."
    }
  ];

  const ECONOMY_RECOMMENDATIONS = {
    bajo: [
      {
        titulo: "Ruta combinada: Caminata + Bus Universitario",
        detalle: "Costo S/ 0.00 utilizando el bus interno de la universidad y tramos cortos a pie. Ahorras aprox. S/ 24 a la semana."
      },
      {
        titulo: "Préstamo gratuito de bicicletas del campus",
        detalle: "Usa el sistema de préstamo diario sin costo mostrando tu carné universitario."
      },
      {
        titulo: "Termo reutilizable en dispensadores gratuitos",
        detalle: "Evita comprar 5 botellas semanales en cafetería y ahorra S/ 15 cada semana."
      }
    ],
    moderado: [
      {
        titulo: "Bono semanal de Corredor / Metro + Ciclovía",
        detalle: "Inversión de S/ 18 semanales con transbordo rápido y reducción de 65% en huella de carbono."
      },
      {
        titulo: "Carpool estudiantil compartido (3 pasajeros)",
        detalle: "Divide combustible y estacionamiento económico entre compañeros de tu misma ruta (S/ 4 por viaje)."
      }
    ],
    inversion: [
      {
        titulo: "Adquisición de bicicleta urbana plegable",
        detalle: "Se amortiza en 4 meses frente al gasto en taxis o movilidad privada y genera 0 emisiones."
      },
      {
        titulo: "Kit universitario cero residuos (táper térmico + vaso)",
        detalle: "Accede a descuentos del 10% en concesionarios saludables del campus."
      }
    ]
  };

  const SUSTAINABLE_ALTERNATIVES = [
    {
      id: "alt-1",
      ods: "ODS 11 • Ciudades Sostenibles",
      titulo: "Movilidad Activa en Tramos Cortos (< 4 km)",
      descripcion: "Reemplaza viajes cortos en taxi o auto por bicicleta o caminata hacia el campus.",
      impacto: "-3.2 kg CO₂eq / semana",
      ahorro: "Ahorra S/ 28 / semana"
    },
    {
      id: "alt-2",
      ods: "ODS 12 • Producción y Consumo Responsable",
      titulo: "Alimentación Sostenible con Envase Retornable",
      descripcion: "Solicita tu menú universitario en envase propio para eliminar tecnopor y plásticos de un solo uso.",
      impacto: "-1.1 kg CO₂eq / semana",
      ahorro: "Ahorra S/ 10 / semana"
    },
    {
      id: "alt-3",
      ods: "ODS 13 • Acción por el Clima",
      titulo: "Carpool Académico Verificado",
      descripcion: "Coordina horarios de salida con compañeros de tu facultad para ocupar al menos 3 asientos por auto.",
      impacto: "-4.5 kg CO₂eq / semana",
      ahorro: "Ahorra S/ 22 / semana"
    },
    {
      id: "alt-4",
      ods: "ODS 7 • Energía Limpia",
      titulo: "Carga de Laptops en Estaciones Solares del Campus",
      descripcion: "Aprovecha las bancas fotovoltaicas exteriores para recargar tus equipos durante horas puente.",
      impacto: "-0.8 kg CO₂eq / semana",
      ahorro: "Costo S/ 0.00"
    }
  ];

  // --------------------------------------------------------------------------
  // 2. ESTADO REACTIVO DE LA APLICACIÓN
  // --------------------------------------------------------------------------
  const state = {
    weeklyTrips: [
      { tipo: "Bus Universitario", km: 32, co2: 1.28 },
      { tipo: "Metro / Corredor", km: 44, co2: 2.20 },
      { tipo: "Bicicleta / Scooter", km: 18, co2: 0.0 },
      { tipo: "Auto Particular", km: 26, co2: 4.94 }
    ],
    lastChatMinutes: 30,
    lastChatTransport: "Corredor Troncal + Bicicleta Universitaria",
    adoptedAlternatives: ["alt-1"],
    habits: [
      {
        id: "hab-1",
        nombre: "Desplazamiento en bicicleta al campus (3 días)",
        categoria: "Movilidad Limpia (ODS 11)",
        impacto: "2.4 kg CO₂eq y S/ 18 ahorrados",
        estado: "Verificado"
      },
      {
        id: "hab-2",
        nombre: "Uso diario de botella térmica recargable",
        categoria: "Consumo Responsable (ODS 12)",
        impacto: "0.9 kg CO₂eq y S/ 12 ahorrados",
        estado: "En revisión"
      },
      {
        id: "hab-3",
        nombre: "Viaje compartido con compañeros de laboratorio",
        categoria: "Acción por el Clima (ODS 13)",
        impacto: "3.1 kg CO₂eq y S/ 20 ahorrados",
        estado: "Pendiente"
      },
      {
        id: "hab-4",
        nombre: "Entrega digital de trabajos sin impresión en papel",
        categoria: "Consumo Responsable (ODS 12)",
        impacto: "0.7 kg CO₂eq y S/ 9 ahorrados",
        estado: "Pendiente"
      },
      {
        id: "hab-5",
        nombre: "Uso de estaciones de carga solar en biblioteca",
        categoria: "Energía Asequible (ODS 7)",
        impacto: "0.6 kg CO₂eq y S/ 5 ahorrados",
        estado: "Verificado"
      }
    ]
  };

  // --------------------------------------------------------------------------
  // 3. UTILIDADES DE INTERFAZ
  // --------------------------------------------------------------------------
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span aria-hidden="true">🌿</span><span>${escapeHTML(message)}</span>`;
    region.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 200ms ease";
      setTimeout(() => toast.remove(), 220);
    }, 3400);
  }

  // --------------------------------------------------------------------------
  // 4. NAVEGACIÓN ENTRE LOS TRES SEGMENTOS
  // --------------------------------------------------------------------------
  const navTabs = document.querySelectorAll(".nav-tab");
  const panels = document.querySelectorAll(".segment-panel");

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;
      navTabs.forEach((t) => {
        const active = t.dataset.target === target;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        const active = panel.id === `panel-${target}`;
        panel.hidden = !active;
        panel.classList.toggle("active", active);
      });
    });
  });

  // --------------------------------------------------------------------------
  // 5. PÁGINA 1: RESUMEN SEMANAL DE HUELLA Y AÑADIR TRANSPORTE
  // --------------------------------------------------------------------------
  function renderWeeklyCarbonSummary() {
    const listEl = document.getElementById("transport-breakdown-list");
    const totalEl = document.getElementById("total-co2-semana");
    const compEl = document.getElementById("co2-comparison-text");

    const totalCo2 = state.weeklyTrips.reduce((acc, item) => acc + item.co2, 0);
    const maxCo2 = Math.max(...state.weeklyTrips.map((t) => t.co2), 1);

    totalEl.textContent = totalCo2.toFixed(1);

    listEl.innerHTML = state.weeklyTrips
      .map((item) => {
        const pct = item.co2 === 0 ? 6 : Math.min(100, Math.round((item.co2 / maxCo2) * 100));
        return `
          <div class="breakdown-row">
            <div class="breakdown-meta">
              <span>${escapeHTML(item.tipo)} (${item.km} km)</span>
              <span>${item.co2.toFixed(2)} kg CO₂eq</span>
            </div>
            <div class="progress-track" aria-hidden="true">
              <div class="progress-fill" style="width: ${pct}%;"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const avgUniversity = 13.5;
    if (totalCo2 <= avgUniversity) {
      const savedPct = Math.max(5, Math.round(((avgUniversity - totalCo2) / avgUniversity) * 100));
      compEl.innerHTML = `🌱 Estás <strong>${savedPct}% por debajo</strong> del promedio semanal universitario (${avgUniversity} kg CO₂eq).`;
    } else {
      compEl.innerHTML = `⚠️ Superaste el promedio semanal universitario (${avgUniversity} kg CO₂eq). Prueba alternar con bus universitario o bicicleta.`;
    }
  }

  document.getElementById("add-transport-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const tipo = document.getElementById("trans-tipo").value;
    const km = parseFloat(document.getElementById("trans-km").value);
    const dia = document.getElementById("trans-dia").value;
    const errBox = document.getElementById("transport-form-error");

    if (Number.isNaN(km) || km <= 0 || km > 200) {
      errBox.textContent = "Ingresa una distancia válida entre 0.5 y 200 km.";
      errBox.hidden = false;
      return;
    }

    errBox.hidden = true;
    const factor = EMISSION_FACTORS[tipo] ?? 0.05;
    const addedCo2 = Number((km * factor).toFixed(2));

    const existing = state.weeklyTrips.find((t) => t.tipo === tipo);
    if (existing) {
      existing.km = Number((existing.km + km).toFixed(1));
      existing.co2 = Number((existing.co2 + addedCo2).toFixed(2));
    } else {
      state.weeklyTrips.push({ tipo, km, co2: addedCo2 });
    }

    renderWeeklyCarbonSummary();
    showToast(`Viaje del ${dia} registrado: ${tipo} (${km} km • +${addedCo2} kg CO₂eq).`);
  });

  // --------------------------------------------------------------------------
  // 6. PÁGINA 1: BUSCADOR DE ESTACIONAMIENTOS CON IMAGEN IA
  // --------------------------------------------------------------------------
  function generateAIParkingSVG(index) {
    // Ilustración SVG estilo vista aérea IA del estacionamiento universitario
    const colors = [
      { bg: "#E0F2FE", roof: "#059669", lane: "#0284C7" },
      { bg: "#ECFDF5", roof: "#0284C7", lane: "#059669" },
      { bg: "#E0F2FE", roof: "#047857", lane: "#0EA5E9" }
    ];
    const c = colors[index % colors.length];
    return `
      <svg width="100%" height="108" viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa generada por IA del estacionamiento">
        <rect width="160" height="110" fill="${c.bg}"/>
        <rect x="12" y="18" width="136" height="74" rx="8" fill="#FFFFFF" stroke="${c.lane}" stroke-width="2"/>
        <line x1="46" y1="18" x2="46" y2="92" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="80" y1="18" x2="80" y2="92" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="114" y1="18" x2="114" y2="92" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 3"/>
        <rect x="20" y="34" width="18" height="42" rx="4" fill="${c.roof}"/>
        <rect x="54" y="34" width="18" height="42" rx="4" fill="${c.roof}" opacity="0.85"/>
        <circle cx="97" cy="55" r="10" fill="#D1FAE5" stroke="${c.roof}" stroke-width="2"/>
        <circle cx="131" cy="55" r="10" fill="#D1FAE5" stroke="${c.roof}" stroke-width="2"/>
      </svg>
    `;
  }

  function renderParkings() {
    const precio = document.getElementById("park-precio").value;
    const ubicacion = document.getElementById("park-ubicacion").value;
    const soloDispAlta = document.getElementById("park-disp-alta").checked;
    const container = document.getElementById("parking-results");
    const countEl = document.getElementById("parking-count");

    const filtered = PARKING_DATA.filter((p) => {
      const okPrecio = precio === "todos" || p.precioCategoria === precio;
      const okUbi = ubicacion === "todas" || p.ubicacion === ubicacion;
      const okDisp = !soloDispAlta || p.disponibilidadAlta;
      return okPrecio && okUbi && okDisp;
    });

    countEl.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "estacionamiento" : "estacionamientos"}`;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">No hay estacionamientos con esos filtros. Desmarca "Solo disponibilidad alta" o amplía la ubicación.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map(
        (p, idx) => `
        <article class="parking-item">
          <div class="ai-parking-thumb">
            <span class="ai-img-tag">Vista IA</span>
            ${generateAIParkingSVG(idx)}
          </div>
          <div class="parking-info">
            <h3>${escapeHTML(p.nombre)}</h3>
            <div class="parking-meta-tags">
              <span class="tag-sky">📍 ${escapeHTML(p.ubicacion)}</span>
              <span class="tag-green">💲 ${escapeHTML(p.precioTexto)}</span>
              <span class="tag-green">${p.disponibilidadAlta ? "🟢 Disponibilidad alta" : "🟡 Cupos limitados"} (${escapeHTML(p.cupos)})</span>
            </div>
            <p class="parking-desc">${escapeHTML(p.detalle)}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  ["park-precio", "park-ubicacion", "park-disp-alta"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderParkings);
  });

  document.getElementById("parking-reset-btn").addEventListener("click", () => {
    document.getElementById("park-precio").value = "todos";
    document.getElementById("park-ubicacion").value = "todas";
    document.getElementById("park-disp-alta").checked = true;
    renderParkings();
    showToast("Filtros de estacionamiento restablecidos.");
  });

  // --------------------------------------------------------------------------
  // 7. PÁGINA 1: CHATBOT RECOMENDADOR SEGÚN TIEMPO Y GENERADOR DE RUTA
  // --------------------------------------------------------------------------
  const timeChips = document.querySelectorAll(".chip-btn");
  const timeInput = document.getElementById("chat-tiempo");

  timeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      timeChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      timeInput.value = chip.dataset.mins;
    });
  });

  document.getElementById("chat-enviar-btn").addEventListener("click", () => {
    const mins = parseInt(timeInput.value, 10) || 25;
    const contextText = document.getElementById("chat-estructura").value.trim();
    const responseBox = document.getElementById("chat-respuesta-texto");
    const routeBox = document.getElementById("chat-ruta-detalle");

    routeBox.hidden = true;
    state.lastChatMinutes = mins;

    let transportRec = "";
    let explanation = "";

    if (mins <= 20) {
      transportRec = "Bicicleta Eléctrica o Scooter Compartido + Acceso Puerta Norte";
      explanation = `Con solo <strong>${mins} minutos</strong>, evita el tráfico vehicular. Te recomiendo <strong>${transportRec}</strong>: llegarás en ~14 minutos con <strong>0.02 kg CO₂eq</strong> de emisión.`;
    } else if (mins <= 40) {
      transportRec = "Corredor Troncal + Bicicleta Universitaria";
      explanation = `Para un margen de <strong>${mins} minutos</strong>${contextText ? " según tu ruta indicada" : ""}, la opción más equilibrada es <strong>${transportRec}</strong>. Ahorras <strong>1.4 kg CO₂eq</strong> y S/ 8.50 frente a un taxi.`;
    } else {
      transportRec = "Bus Universitario Directo + Tramo Peatonal Arborizado";
      explanation = `Dispones de <strong>${mins} minutos</strong>, tiempo ideal para usar el <strong>${transportRec}</strong> sin costo adicional y con mínimo impacto ambiental.`;
    }

    state.lastChatTransport = transportRec;
    responseBox.innerHTML = explanation;
    showToast("Recomendación generada según tu tiempo disponible.");
  });

  document.getElementById("chat-generar-ruta-btn").addEventListener("click", () => {
    const routeBox = document.getElementById("chat-ruta-detalle");
    const mins = state.lastChatMinutes;

    let steps = [];
    if (mins <= 20) {
      steps = [
        "Toma la ciclovía segregada de Av. Universitaria (8 min).",
        "Ingresa por Puerta Norte y estaciona en Eco-Parking Solar gratuito (2 min).",
        "Camina por el bulevar peatonal hasta tu pabellón (4 min)."
      ];
    } else if (mins <= 40) {
      steps = [
        "Aborda el Corredor Troncal en el paradero más cercano (16 min).",
        "Desciende en Estación Campus y retira una bicicleta universitaria gratuita (3 min).",
        "Llega a la Ciclo-Estación Central y dirígete a tu aula (6 min)."
      ];
    } else {
      steps = [
        "Aborda el Bus Universitario en el paradero oficial (28 min).",
        "Desciende en la Plaza Central del campus (2 min).",
        "Recorre el sendero peatonal hacia tu facultad (8 min)."
      ];
    }

    routeBox.innerHTML = `
      <strong>🗺️ Ruta sugerida (${escapeHTML(state.lastChatTransport)}):</strong>
      <ol>
        ${steps.map((s) => `<li>${escapeHTML(s)}</li>`).join("")}
      </ol>
    `;
    routeBox.hidden = false;
    showToast("Ruta paso a paso generada.");
  });

  // --------------------------------------------------------------------------
  // 8. PÁGINA 2: RECOMENDACIONES SEGÚN ECONOMÍA Y DESARROLLO SOSTENIBLE
  // --------------------------------------------------------------------------
  function renderEconomyRecommendations() {
    const level = document.getElementById("eco-presupuesto-select").value;
    const container = document.getElementById("economy-recommendations-list");
    const items = ECONOMY_RECOMMENDATIONS[level] || [];

    container.innerHTML = items
      .map(
        (item) => `
        <article class="economy-item">
          <h3>${escapeHTML(item.titulo)}</h3>
          <p>${escapeHTML(item.detalle)}</p>
        </article>
      `
      )
      .join("");
  }

  document.getElementById("eco-presupuesto-select").addEventListener("change", () => {
    renderEconomyRecommendations();
    showToast("Recomendaciones ajustadas a tu presupuesto estudiantil.");
  });

  function renderSustainableAlternatives() {
    const grid = document.getElementById("sustainable-alternatives-grid");

    grid.innerHTML = SUSTAINABLE_ALTERNATIVES.map((alt) => {
      const isAdopted = state.adoptedAlternatives.includes(alt.id);
      return `
        <article class="alt-card">
          <div>
            <span class="sky-badge">${escapeHTML(alt.ods)}</span>
            <h3>${escapeHTML(alt.titulo)}</h3>
            <p>${escapeHTML(alt.descripcion)}</p>
            <div class="alt-metrics">
              <span class="tag-green">${escapeHTML(alt.impacto)}</span>
              <span class="tag-sky">${escapeHTML(alt.ahorro)}</span>
            </div>
          </div>
          <button
            type="button"
            class="btn ${isAdopted ? "btn-ghost" : "btn-primary"} btn-sm btn-full"
            data-action="adopt-alt"
            data-id="${alt.id}">
            ${isAdopted ? "✓ Alternativa añadida a tus hábitos" : "Adoptar esta alternativa"}
          </button>
        </article>
      `;
    }).join("");
  }

  // --------------------------------------------------------------------------
  // 9. PÁGINA 3: MANEJA TUS HÁBITOS (3 ESTADOS DE VERIFICACIÓN)
  // --------------------------------------------------------------------------
  function renderHabits() {
    const filterStatus = document.getElementById("hab-filtro-estado").value;
    const listEl = document.getElementById("habits-tracking-list");

    const pendingCount = state.habits.filter((h) => h.estado === "Pendiente").length;
    const reviewCount = state.habits.filter((h) => h.estado === "En revisión").length;
    const verifiedCount = state.habits.filter((h) => h.estado === "Verificado").length;

    document.getElementById("count-pendiente").textContent = String(pendingCount);
    document.getElementById("count-revision").textContent = String(reviewCount);
    document.getElementById("count-verificado").textContent = String(verifiedCount);

    const visibleHabits = state.habits.filter(
      (h) => filterStatus === "todos" || h.estado === filterStatus
    );

    if (visibleHabits.length === 0) {
      listEl.innerHTML = `<div class="empty-state">No hay hábitos en el estado seleccionado.</div>`;
      return;
    }

    const badgeMap = {
      Pendiente: { cls: "status-pendiente", label: "⏳ Pendiente de verificación", next: "En revisión", btnText: "Enviar evidencia" },
      "En revisión": { cls: "status-revision", label: "🔍 En revisión", next: "Verificado", btnText: "Completar verificación" },
      Verificado: { cls: "status-verificado", label: "✅ Verificado", next: null, btnText: null }
    };

    listEl.innerHTML = visibleHabits
      .map((h) => {
        const cfg = badgeMap[h.estado] || badgeMap.Pendiente;
        return `
          <article class="habit-row-card">
            <div>
              <h3>${escapeHTML(h.nombre)}</h3>
              <p>${escapeHTML(h.categoria)} • <strong>${escapeHTML(h.impacto)}</strong></p>
            </div>
            <div class="habit-actions">
              <span class="status-badge ${cfg.cls}">${cfg.label}</span>
              ${
                cfg.next
                  ? `<button type="button" class="btn btn-sky btn-sm" data-action="advance-habit" data-id="${h.id}">${cfg.btnText}</button>`
                  : ""
              }
              <button type="button" class="btn btn-ghost btn-sm" data-action="delete-habit" data-id="${h.id}" aria-label="Eliminar hábito ${escapeHTML(h.nombre)}">
                Quitar
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  document.getElementById("hab-filtro-estado").addEventListener("change", renderHabits);

  document.getElementById("new-habit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("hab-nombre");
    const nombre = nameInput.value.trim();
    const categoria = document.getElementById("hab-categoria").value;
    const impacto = document.getElementById("hab-ahorro").value;
    const errBox = document.getElementById("habit-form-error");

    if (nombre.length < 4) {
      errBox.textContent = "Escribe un nombre descriptivo para el hábito (mínimo 4 caracteres).";
      errBox.hidden = false;
      return;
    }

    errBox.hidden = true;
    state.habits.unshift({
      id: `hab-${Date.now()}`,
      nombre,
      categoria,
      impacto,
      estado: "Pendiente"
    });

    nameInput.value = "";
    renderHabits();
    showToast(`Hábito "${nombre}" creado en estado Pendiente de verificación.`);
  });

  // --------------------------------------------------------------------------
  // 10. DELEGACIÓN GLOBAL DE EVENTOS
  // --------------------------------------------------------------------------
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === "adopt-alt") {
      const alt = SUSTAINABLE_ALTERNATIVES.find((a) => a.id === id);
      if (!alt) return;

      if (!state.adoptedAlternatives.includes(id)) {
        state.adoptedAlternatives.push(id);
        state.habits.unshift({
          id: `hab-alt-${Date.now()}`,
          nombre: alt.titulo,
          categoria: alt.ods,
          impacto: `${alt.impacto} y ${alt.ahorro}`,
          estado: "Pendiente"
        });
        renderSustainableAlternatives();
        renderHabits();
        showToast(`Alternativa añadida a "Maneja tus hábitos" para su verificación.`);
      } else {
        showToast("Esta alternativa ya forma parte de tus hábitos activos.");
      }
    } else if (action === "advance-habit") {
      const habit = state.habits.find((h) => h.id === id);
      if (habit) {
        habit.estado = habit.estado === "Pendiente" ? "En revisión" : "Verificado";
        renderHabits();
        showToast(`Estado actualizado a "${habit.estado}": ${habit.nombre}.`);
      }
    } else if (action === "delete-habit") {
      state.habits = state.habits.filter((h) => h.id !== id);
      renderHabits();
      showToast("Hábito eliminado de tu lista.");
    }
  });

  // --------------------------------------------------------------------------
  // 11. INICIALIZACIÓN
  // --------------------------------------------------------------------------
  function init() {
    renderWeeklyCarbonSummary();
    renderParkings();
    renderEconomyRecommendations();
    renderSustainableAlternatives();
    renderHabits();
  }

  init();
})();