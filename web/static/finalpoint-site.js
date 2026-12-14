(() => {
  const scriptUrl = document.currentScript.src;
  const siteRoot = new URL("../", scriptUrl);
  const page = window.location.pathname.split("/").pop().toLowerCase();
  const url = (path) => new URL(path, siteRoot).href;
  const currentPage = page.startsWith("ranking")
    ? "ranking"
    : page.startsWith("galeria") || page.startsWith("fotos")
      ? "galeria"
      : page.startsWith("contact")
        ? "contacto"
        : page === "index.html"
          ? "inicio"
          : "";

  const shell = document.createElement("div");
  shell.className = "fp-site-header";
  shell.innerHTML = `
    <div class="ticker" aria-label="Avisos de Final Point">
      <div class="ticker-track">
        <div class="ticker-group">
          <a href="${url("ronda1.html")}">5ª Lliga Social Mixta · Temporada 2026/27</a><i></i>
          <a class="ticker-highlight" href="${url("contacto.html")}">Inscripciones e información</a><i></i>
          <a href="${url("ranking.html")}">Ranking actualizado cada 2 meses</a><i></i>
          <a href="${url("galeria.html")}">Revive los mejores momentos</a><i></i>
        </div>
        <div class="ticker-group" aria-hidden="true">
          <a href="${url("ronda1.html")}" tabindex="-1">5ª Lliga Social Mixta · Temporada 2026/27</a><i></i>
          <a class="ticker-highlight" href="${url("contacto.html")}" tabindex="-1">Inscripciones e información</a><i></i>
          <a href="${url("ranking.html")}" tabindex="-1">Ranking actualizado cada 2 meses</a><i></i>
          <a href="${url("galeria.html")}" tabindex="-1">Revive los mejores momentos</a><i></i>
        </div>
      </div>
    </div>
    <header class="main-navbar">
      <a class="brand" href="${url("index.html#inicio")}" aria-label="Final Point, inicio">FINAL<span>POINT</span></a>
      <nav class="main-menu" aria-label="Navegación principal">
        <a href="${url("index.html#inicio")}" ${currentPage === "inicio" ? 'aria-current="page"' : ""}>Home</a>
        <a href="${url("index.html#torneos")}">Torneos</a>
        <a href="${url("ranking.html")}" ${currentPage === "ranking" ? 'aria-current="page"' : ""}>Ranking</a>
        <a href="${url("galeria.html")}" ${currentPage === "galeria" ? 'aria-current="page"' : ""}>Galería</a>
        <a href="${url("contacto.html")}" ${currentPage === "contacto" ? 'aria-current="page"' : ""}>Contacto</a>
      </nav>
      <a class="join-button" href="${url("contacto.html")}">Inscribirme</a>
    </header>`;

  document.querySelectorAll(".main-navbar").forEach((nav) => nav.remove());
  const pageRoot = document.querySelector("#final-point-experiment, #fp-clubs-layout") || document.body;
  pageRoot.prepend(shell);

  document.querySelectorAll(".hero-banner").forEach((banner) => {
    banner.classList.add("fp-brand-banner");
  });
  document.querySelectorAll(".header-image").forEach((banner) => {
    banner.classList.add("fp-photo-banner");
  });

  const tournamentHeader = document.querySelector(".header-content");
  const tournamentBanner = tournamentHeader?.querySelector(".header-image");
  if (tournamentHeader && tournamentBanner) {
    const headings = [];
    let sibling = tournamentHeader.previousElementSibling;
    while (sibling?.matches("h1.text-center, h2.text-center")) {
      headings.unshift(sibling);
      sibling = sibling.previousElementSibling;
    }

    if (headings.length) {
      const title = document.createElement("div");
      title.className = "fp-tournament-heading";
      headings.forEach((heading) => title.append(heading));
      tournamentBanner.append(title);
    }
  }

  const clubCrest = document.querySelector(
    'img[alt="Escudo del Club Tennis Cervelló"]',
  );
  if (clubCrest) {
    const identity = clubCrest.parentElement;
    identity.classList.add("fp-club-identity");
    clubCrest.classList.add("fp-club-crest");

    const name = document.createElement("span");
    name.className = "fp-club-name";
    name.textContent = "Club Tennis Cervelló";

    const photo = document.createElement("img");
    photo.className = "fp-club-photo";
    photo.src = url("hero2.png");
    photo.alt = "";
    photo.setAttribute("aria-hidden", "true");

    identity.append(name, photo);
  }
})();
