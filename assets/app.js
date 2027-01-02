(function () {
  const BOOKS = window.STRONG_SISTERS_BOOKS || [];
  const FILTERS = [
    { id: "all", labelKey: "filterAll" },
    { id: "everyday", labelKey: "filterEveryday" },
    { id: "out", labelKey: "filterOut" },
    { id: "emergency", labelKey: "filterEmergency" },
    { id: "digital", labelKey: "filterDigital" },
  ];

  const I18N = {
    en: {
      skip: "Skip to content",
      navRead: "Read-Alongs",
      navBooks: "Books",
      navSpanish: "Español",
      navPromise: "Promise",
      navPack: "Free coloring pack",
      langLabel: "Language",
      badge: "Strong Sisters Safety Series · Ages 3–7 · By Armando Tosado",
      heroTitle: "You've Got This! Read-Alongs, Books & Family Safety Guides",
      heroSubtitle:
        "Welcome, families. Sisters Mica and Emi share gentle picture-book stories that help children ages 3–7 practice body safety, trusted grown-ups, and everyday confidence—together with the people who love them.",
      ctaYoutube: "Watch Read-Alongs on YouTube",
      ctaBooks: "Explore All 10 Books",
      bilingual: "Welcome, English- and Spanish-speaking families. ¡Ediciones en Español próximamente!",
      qrNote: "You scanned a Strong Sisters book. This page is free to use—no sign-in needed.",
      youtubeKicker: "YouTube Read-Along Hub",
      youtubeTitle: "Watch Book 1 together",
      youtubeLead:
        "Start with the live read-along of My Body Belongs to Me! Then follow the channel for new stories as they arrive.",
      openShort: "Watch Full Read-Along on YouTube",
      subscribe: "Subscribe on YouTube",
      readAlongList: "Read-alongs for all 10 books",
      comingSoon: "Read-Along Coming Soon",
      watchNow: "Watch Read-Along",
      spanishSoonVideo: "Spanish read-along coming soon",
      booksKicker: "The complete series",
      booksTitle: "All 10 Strong Sisters books",
      booksLead:
        "Tap a cover to open the story details. Books 1–5 are available on Amazon now. Books 1–4 are available as a Kindle eBook and a paperback. Book 5 is Kindle only. Books 6–10 roll out on Amazon through February 2027.",
      filterAll: "All Books",
      filterEveryday: "Everyday & Body Safety",
      filterOut: "Out & About",
      filterEmergency: "Emergencies & Water",
      filterDigital: "Digital & Feelings",
      bookLabel: "Book",
      liveKindle: "Kindle on Amazon",
      livePaperback: "Paperback on Amazon",
      kindleOnly: "Kindle only",
      comingPaperback: "Paperback coming soon",
      comingAmazon: "Coming Soon on Amazon",
      openKindle: "Get Kindle on Amazon",
      openPaperback: "Get Paperback on Amazon",
      close: "Close",
      details: "Story details",
      spanishKicker: "Serie de Seguridad Hermanas Fuertes",
      spanishTitle: "All 10 Spanish editions are complete",
      spanishBody:
        "All 10 Spanish editions of Serie de Seguridad Hermanas Fuertes are complete and rolling out on Amazon KDP, so bilingual households can share these stories in the language that feels like home. Follow along on YouTube for release updates.",
      spanishCta: "Follow release updates on YouTube",
      promiseKicker: "A keepsake for bedtime",
      promiseTitle: "The Strong Sisters Promise",
      promiseBody:
        "I listen to my inner voice. If something feels like an uh-oh, I can use my strong, calm voice. I talk to a trusted grown-up. I am loved. I am safe. I am a Strong Sister.",
      tipsTitle: "A quick parent guide",
      tipsLead: "Calm, practical ways to read safety stories with children ages 3–7.",
      tip1Title: "Choose a cozy moment",
      tip1Body: "Read at bedtime, on the couch, or after a bath—when your child feels close and unhurried.",
      tip2Title: "Keep your voice warm",
      tip2Body: "These stories work best as gentle conversations. Pause, smile, and let your child repeat a phrase.",
      tip3Title: "Name trusted grown-ups together",
      tip3Body:
        "After reading, invite your child to name the people in their safety circle: family, caregivers, and other trusted adults.",
      tip4Title: "Practice one small skill",
      tip4Body:
        "Try a strong voice, a family safe word, or asking before tapping a screen. One practice is enough for today.",
      tip5Title: "Read it again",
      tip5Body:
        "Young children learn through familiar stories. Returning to a favorite book helps the message feel safe and steady.",
      footerCredit: "Strong Sisters Safety Series · By Armando Tosado",
      footerYoutube: "YouTube channel",
      footerAmazon: "Buy books on Amazon",
      footerPack: "Free coloring pack",
      footerPrivacy: "Privacy",
      packTitle: "Free coloring pack for parents",
      packBody:
        "Get 4 printable Mica & Emi coloring pages and new-book news. Parents only, and we never collect anything about your kids.",
      emptyFilter: "No books match this topic yet.",
    },
    es: {
      skip: "Saltar al contenido",
      navRead: "Lecturas",
      navBooks: "Libros",
      navSpanish: "Español",
      navPromise: "Promesa",
      navPack: "Pack para colorear",
      langLabel: "Idioma",
      badge: "Strong Sisters Safety Series · Edades 3–7 · Por Armando Tosado",
      heroTitle: "¡Tú puedes! Lecturas, libros y guías de seguridad familiar",
      heroSubtitle:
        "Bienvenidas, familias. Las hermanas Mica y Emi comparten cuentos ilustrados y tiernos que ayudan a niñas y niños de 3 a 7 años a practicar la seguridad corporal, los adultos de confianza y la confianza de cada día—junto a las personas que los quieren.",
      ctaYoutube: "Ver lecturas en YouTube",
      ctaBooks: "Explorar los 10 libros",
      bilingual: "Bienvenidas las familias de habla inglesa y española. ¡Ediciones en Español próximamente!",
      qrNote: "Escaneaste un libro de Strong Sisters. Esta página es de uso libre—no hace falta iniciar sesión.",
      youtubeKicker: "Centro de lecturas en YouTube",
      youtubeTitle: "Vean juntas el Libro 1",
      youtubeLead:
        "Empiecen con la lectura en vivo de My Body Belongs to Me! Luego sigan el canal para los nuevos cuentos.",
      openShort: "Ver cuento completo en YouTube",
      subscribe: "Suscribirse en YouTube",
      readAlongList: "Lecturas de los 10 libros",
      comingSoon: "Lectura próximamente",
      watchNow: "Ver lectura",
      spanishSoonVideo: "Lectura en español próximamente",
      booksKicker: "La serie completa",
      booksTitle: "Los 10 libros de Strong Sisters",
      booksLead:
        "Toca una portada para ver los detalles. Los libros 1–5 ya están en Amazon. Los libros 1–4 están disponibles en Kindle y en edición de bolsillo. El libro 5 está solo en Kindle. Los libros 6–10 salen en Amazon hasta febrero de 2027.",
      filterAll: "Todos los libros",
      filterEveryday: "Seguridad diaria y corporal",
      filterOut: "Fuera de casa",
      filterEmergency: "Emergencias y agua",
      filterDigital: "Pantallas y sentimientos",
      bookLabel: "Libro",
      liveKindle: "Kindle en Amazon",
      livePaperback: "Libro de bolsillo en Amazon",
      kindleOnly: "Solo Kindle",
      comingPaperback: "Edición de bolsillo próximamente",
      comingAmazon: "Próximamente en Amazon",
      openKindle: "Consigue el Kindle en Amazon",
      openPaperback: "Consigue el libro de bolsillo en Amazon",
      close: "Cerrar",
      details: "Detalles del cuento",
      spanishKicker: "Serie de Seguridad Hermanas Fuertes",
      spanishTitle: "Las 10 ediciones en español ya están listas",
      spanishBody:
        "Las 10 ediciones en español de la Serie de Seguridad Hermanas Fuertes ya están completas y saliendo en Amazon KDP, para que los hogares bilingües puedan compartir estas historias en el idioma del hogar. Sigan el canal de YouTube para novedades de lanzamiento.",
      spanishCta: "Seguir novedades en YouTube",
      promiseKicker: "Un recuerdo para la hora de dormir",
      promiseTitle: "La Promesa de las Hermanas Fuertes",
      promiseBody:
        "Escucho mi voz interior. Si algo se siente como un oh-oh, puedo usar mi voz fuerte y tranquila. Hablo con un adulto de confianza. Me quieren. Estoy a salvo. Soy una Hermana Fuerte.",
      tipsTitle: "Guía rápida para familias",
      tipsLead: "Formas tranquilas y prácticas de leer cuentos de seguridad con niñas y niños de 3 a 7 años.",
      tip1Title: "Elijan un momento acogedor",
      tip1Body: "Lean a la hora de dormir, en el sofá o después del baño—cuando su hijo o hija se sienta cerca y sin prisa.",
      tip2Title: "Mantengan una voz cálida",
      tip2Body: "Estos cuentos funcionan mejor como conversaciones suaves. Hagan una pausa, sonrían y dejen que repitan una frase.",
      tip3Title: "Nombren juntos a los adultos de confianza",
      tip3Body:
        "Después de leer, inviten a nombrar a las personas de su círculo de seguridad: familia, cuidadores y otros adultos de confianza.",
      tip4Title: "Practiquen una sola habilidad",
      tip4Body:
        "Prueben una voz fuerte, una palabra clave familiar o preguntar antes de tocar una pantalla. Una práctica basta por hoy.",
      tip5Title: "Léanlo otra vez",
      tip5Body:
        "Los niños pequeños aprenden con historias conocidas. Volver a un libro favorito ayuda a que el mensaje se sienta seguro y constante.",
      footerCredit: "Strong Sisters Safety Series · Por Armando Tosado",
      footerYoutube: "Canal de YouTube",
      footerAmazon: "Comprar libros en Amazon",
      footerPack: "Pack para colorear",
      footerPrivacy: "Privacidad",
      packTitle: "Pack gratis para colorear, para familias",
      packBody:
        "Reciban 4 páginas para colorear de Mica y Emi y noticias de libros nuevos. Solo para madres, padres y cuidadores, y nunca recopilamos nada sobre sus hijos.",
      emptyFilter: "Aún no hay libros en este tema.",
    },
  };

  const state = {
    lang: localStorage.getItem("strong-sisters-lang") === "es" ? "es" : "en",
    filter: "all",
    openBook: null,
    lastFocus: null,
  };

  const els = {
    readalongList: document.getElementById("readalong-list"),
    filterRow: document.getElementById("filter-row"),
    bookGrid: document.getElementById("book-grid"),
    emptyFilter: document.getElementById("empty-filter"),
    drawer: document.getElementById("book-drawer"),
    backdrop: document.getElementById("drawer-backdrop"),
    drawerClose: document.getElementById("drawer-close"),
    drawerCover: document.getElementById("drawer-cover"),
    drawerKicker: document.getElementById("drawer-kicker"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerTheme: document.getElementById("drawer-theme"),
    drawerDescription: document.getElementById("drawer-description"),
    drawerActions: document.getElementById("drawer-actions"),
  };

  function t(key) {
    return I18N[state.lang][key] ?? I18N.en[key] ?? key;
  }

  function localized(book) {
    const spanish = state.lang === "es";
    return {
      theme: spanish ? book.themeEs : book.theme,
      description: spanish ? book.descriptionEs : book.description,
    };
  }

  function isLive(book) {
    return Boolean(book.kindleUrl || book.paperbackUrl);
  }

  function formatChips(book) {
    if (!isLive(book)) {
      return `<span class="chip">${t("comingAmazon")}</span>`;
    }
    const chips = [];
    if (book.kindleUrl) {
      chips.push(`<span class="chip chip-live">${t("liveKindle")}</span>`);
    }
    if (book.paperbackUrl) {
      chips.push(`<span class="chip chip-live">${t("livePaperback")}</span>`);
    } else if (book.kindleUrl) {
      chips.push(`<span class="chip">${t("kindleOnly")}</span>`);
    }
    return chips.join("");
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = t(key);
    });
    document.querySelectorAll(".lang-btn").forEach((button) => {
      const active = button.dataset.lang === state.lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderFilters();
    renderBooks();
    renderReadAlongs();
    if (state.openBook) fillDrawer(state.openBook);
  }

  function renderFilters() {
    els.filterRow.innerHTML = FILTERS.map((filter) => {
      const active = filter.id === state.filter;
      return `<button type="button" class="filter-pill${active ? " is-active" : ""}" data-filter="${filter.id}" aria-pressed="${active}">${t(filter.labelKey)}</button>`;
    }).join("");
  }

  function visibleBooks() {
    return BOOKS.filter((book) => state.filter === "all" || book.filter === state.filter);
  }

  function renderBooks() {
    const books = visibleBooks();
    els.emptyFilter.classList.toggle("hidden", books.length > 0);
    els.bookGrid.innerHTML = books
      .map((book) => {
        const copy = localized(book);
        return `
        <button type="button" class="book-card" data-book="${book.number}">
          <img src="${book.cover}" alt="Cover of ${book.title} by Armando Tosado" width="800" height="800" loading="${book.number <= 2 ? "eager" : "lazy"}" decoding="async" />
          <span class="book-number">${t("bookLabel")} ${book.number}</span>
          <strong>${book.title}</strong>
          <span class="book-theme">${copy.theme}</span>
          <span class="chip-row">${formatChips(book)}</span>
        </button>
      `;
      })
      .join("");
  }

  function renderReadAlongs() {
    els.readalongList.innerHTML = BOOKS.map((book) => {
      const english = book.youtubeId
        ? `<a class="chip chip-live" href="${book.youtubeUrl}" target="_blank" rel="noopener noreferrer">${t("watchNow")}</a>`
        : `<span class="chip">${t("comingSoon")}</span>`;
      const spanish = book.spanishYoutubeId
        ? `<a class="chip chip-live" href="${book.spanishYoutubeUrl}" target="_blank" rel="noopener noreferrer">ES</a>`
        : `<span class="chip chip-soft">${t("spanishSoonVideo")}</span>`;
      return `
      <li class="readalong-item">
        <img src="${book.cover}" alt="" width="72" height="72" loading="lazy" decoding="async" />
        <div>
          <p class="readalong-title"><span>${t("bookLabel")} ${book.number}</span> ${book.title}</p>
          <div class="chip-row">${english}${spanish}</div>
        </div>
      </li>
    `;
    }).join("");
  }

  function fillDrawer(book) {
    const copy = localized(book);
    els.drawerCover.src = book.cover;
    els.drawerCover.alt = `Cover of ${book.title} by Armando Tosado`;
    els.drawerKicker.textContent = `${t("bookLabel")} ${book.number} · ${t("details")}`;
    els.drawerTitle.textContent = book.title;
    els.drawerTheme.textContent = copy.theme;
    els.drawerDescription.textContent = copy.description;

    const actions = [];
    if (book.kindleUrl) {
      actions.push(
        `<a class="btn btn-primary" href="${book.kindleUrl}" target="_blank" rel="noopener noreferrer">${t("openKindle")}</a>`
      );
    }
    if (book.paperbackUrl) {
      actions.push(
        `<a class="btn btn-primary" href="${book.paperbackUrl}" target="_blank" rel="noopener noreferrer">${t("openPaperback")}</a>`
      );
    } else if (book.kindleUrl) {
      actions.push(`<span class="chip">${t("kindleOnly")}</span>`);
    }
    if (!isLive(book)) {
      actions.push(`<span class="chip">${t("comingAmazon")}</span>`);
    }
    if (book.youtubeId && book.youtubeUrl) {
      actions.push(
        `<a class="btn btn-secondary" href="${book.youtubeUrl}" target="_blank" rel="noopener noreferrer">${t("watchNow")}</a>`
      );
    } else {
      actions.push(`<span class="chip">${t("comingSoon")}</span>`);
    }
    if (book.spanishYoutubeId && book.spanishYoutubeUrl) {
      actions.push(
        `<a class="btn btn-secondary" href="${book.spanishYoutubeUrl}" target="_blank" rel="noopener noreferrer">ES · ${t("watchNow")}</a>`
      );
    }
    els.drawerActions.innerHTML = actions.join("");
  }

  function openDrawer(number) {
    const book = BOOKS.find((item) => item.number === Number(number));
    if (!book) return;
    state.openBook = book;
    state.lastFocus = document.activeElement;
    fillDrawer(book);
    els.drawer.hidden = false;
    els.backdrop.hidden = false;
    els.drawer.classList.remove("hidden");
    els.backdrop.classList.remove("hidden");
    document.body.classList.add("drawer-open");
    els.drawerClose.focus();
  }

  function closeDrawer() {
    state.openBook = null;
    els.drawer.hidden = true;
    els.backdrop.hidden = true;
    els.drawer.classList.add("hidden");
    els.backdrop.classList.add("hidden");
    document.body.classList.remove("drawer-open");
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus();
    }
  }

  function setLanguage(lang) {
    state.lang = lang === "es" ? "es" : "en";
    localStorage.setItem("strong-sisters-lang", state.lang);
    applyLanguage();
  }

  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  els.filterRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    renderFilters();
    renderBooks();
  });
  els.bookGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-book]");
    if (card) openDrawer(card.dataset.book);
  });
  els.drawerClose.addEventListener("click", closeDrawer);
  els.backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.openBook) closeDrawer();
  });
  document.querySelectorAll('.hero-actions a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      history.replaceState(null, "", `#${id}`);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  applyLanguage();
})();
