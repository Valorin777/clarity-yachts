(() => {
  const scenes = [
    { file: "assets/hero-cruise.webp", title: "Under way", alt: "Motor yacht cruising on open water", className: "scene-cruise" },
    { file: "assets/hero-aerial.webp", title: "Out on the water", alt: "Aerial view of a yacht and its wake", className: "scene-aerial" },
    { file: "assets/hero-dining.webp", title: "Life on board", alt: "An al fresco dining table aboard a yacht", className: "scene-dining" },
  ];

  function render({ state, find, yachtGrid, E, heroIndex, paused }) {
    const headline = E(state.content.hero).split("\n").map(line => `<span>${line}</span>`).join(" ");
    const collection = ["zoe", "koala", "elegance"].map(find).filter(Boolean);

    return `
      <main id="main" class="home-page" tabindex="-1">
        <section class="hero" aria-labelledby="hero-heading">
          <div class="hero-photos">
            ${scenes.map((s, i) => `<picture>${i === 0 ? '<source srcset="assets/hero-cruise-mobile.webp" media="(max-width: 590px)">' : ""}<img class="scene ${s.className}${i === heroIndex ? " active" : ""}" src="${s.file}" alt="${s.alt}" aria-hidden="${i !== heroIndex}" loading="${i === heroIndex ? "eager" : "lazy"}" fetchpriority="${i === heroIndex ? "high" : "low"}" decoding="async"></picture>`).join("")}
          </div>
          <div class="hero-shade"></div>
          <div class="hero-content">
            <p class="hero-kicker"><span></span>Private yacht charter · South coast, UK</p>
            <h1 id="hero-heading">${headline}</h1>
            <p class="hero-description">${E(state.content.sub)}</p>
            <div class="buttons hero-buttons">
              <a href="#!/catalog" class="btn light">Explore the fleet</a>
              <a href="#!/basket" class="btn hero-outline">Plan a charter</a>
            </div>
          </div>
          <div class="hero-base">
            <a href="#featured" class="hero-scroll" data-act="scroll" data-id="featured">
              <span class="scroll-symbol" aria-hidden="true"></span>
              Discover Clarity
            </a>
            <div class="hero-scenes" role="group" aria-label="Campaign photographs">
              <span id="scene-label">${scenes[heroIndex]?.title || scenes[0].title}</span>
              <div class="hero-controls">
                ${scenes.map((s, i) => `<button type="button" class="scene-button${i === heroIndex ? " active" : ""}" data-act="scene" data-id="${i}" aria-label="${s.title}" aria-pressed="${i === heroIndex}"><i></i></button>`).join("")}
                <button type="button" class="pause" data-act="pause" aria-label="${paused ? "Play slideshow" : "Pause slideshow"}">${paused ? "▶" : "Ⅱ"}</button>
              </div>
            </div>
          </div>
        </section>

        <div class="charter-strip">
          <div class="charter-strip-inner">
            <p><strong>Your own crew</strong><span>Captain and crew included</span></p>
            <p><strong>The south coast</strong><span>Brighton to Falmouth</span></p>
            <p><strong>Your kind of day</strong><span>Private and corporate charters</span></p>
          </div>
        </div>

        <section class="wrap home-fleet" id="featured" aria-labelledby="fleet-heading">
          <div class="section-head home-section-head">
            <div><p class="section-label">The charter fleet</p><h2 id="fleet-heading">Find your yacht.</h2></div>
            <p>From a day in the Solent to an escape on the Cornish coast. Find the right yacht for your group.</p>
          </div>
          ${yachtGrid(collection)}
          <div class="home-fleet-end">
            <p>Guide rates per day. Confirm your itinerary and availability with a charter consultant.</p>
            <a class="btn outline" href="#!/catalog">View the entire fleet</a>
          </div>
        </section>

        <section class="home-experiences" aria-labelledby="experience-heading">
          <div class="wrap">
            <div class="section-head home-section-head">
              <div><p class="section-label">On the water</p><h2 id="experience-heading">Make a day of it.</h2></div>
              <p>A birthday with the family. A weekend away. A table for your clients with the coast drifting by.</p>
            </div>
            <div class="home-experience-grid">
              ${experienceFeature("days", "coast", "A yacht cruising off Brighton", "Private charters", "A day to yourself")}
              ${experienceFeature("celebrate", "deck", "The deck of a motor yacht dressed for guests", "Celebrations", "An occasion worth taking to sea")}
              ${experienceFeature("hospitality", "hero-dining", "Lunch laid out on a yacht deck", "Corporate", "Hosting with a view")}
            </div>
            <a class="btn light" href="#!/community">Explore all experiences</a>
          </div>
        </section>

        <section class="coast-feature" aria-labelledby="coast-heading">
          <div class="coast-photo"><img src="assets/hamble.webp" alt="The River Hamble at sunset" loading="lazy" decoding="async"></div>
          <div class="coast-copy">
            <p class="section-label">Destinations</p>
            <h2 id="coast-heading">Follow the coast.</h2>
            <p>Watch the Solent open out beyond the Hamble, find a table ashore on the Isle of Wight, or take the long way west to Falmouth.</p>
            <a class="btn outline" href="#!/visit">Explore the destinations</a>
          </div>
        </section>

        <section class="wrap home-faq" aria-labelledby="faq-heading">
          <div>
            <p class="section-label">Before you come aboard</p>
            <h2 id="faq-heading">Good to know.</h2>
            <a class="textlink" href="#!/faq">All charter questions</a>
          </div>
          <div class="faq">
            ${[
              ["What is included?", "A qualified captain and crew, 40 nautical miles of fuel, marina fees, harbour dues, soft drinks and applicable VAT. Catering varies by package."],
              ["How many guests can I bring?", "Most yachts in the core fleet take 10 to 12 guests. Larger groups can select an agency vessel and confirm the arrangements with a consultant."],
              ["Can we choose our route and catering?", "Yes. Discuss your departure point, itinerary and catering with a consultant. Your captain will confirm the plan around the conditions on the day."],
            ].map(([q, answer]) => `<details><summary>${q}</summary><p>${answer}</p></details>`).join("")}
          </div>
        </section>

        <section class="charter-cta" aria-labelledby="charter-heading">
          <h2 id="charter-heading">A day on your terms.</h2>
          <p>Choose a yacht, pick a date and see an indicative day rate.</p>
          <a class="btn light" href="#!/basket">Plan a charter</a>
        </section>
      </main>`;
  }

  function experienceFeature(id, image, alt, category, title) {
    return `<a class="experience-feature" href="#!/experience/${id}">
      <img src="assets/${image}.webp" alt="${alt}" loading="lazy" decoding="async">
      <div><span>${category}</span><h3>${title}</h3></div>
    </a>`;
  }

  function footer({ origin }) {
    return `<footer class="site-footer">
      <div class="site-footer-main">
        <div class="footer-start">
          <a href="#!/" class="wordmark" aria-label="Clarity Yachts home">
            <span class="wordmark-type">Clarity<small>Yacht Charter</small></span>
          </a>
          <p>Private yacht charter on the south coast of England.</p>
        </div>
        <nav aria-label="Explore">
          <h3>Explore</h3>
          <a href="#!/catalog">The fleet</a><a href="#!/community">Experiences</a>
          <a href="#!/visit">Destinations</a><a href="#!/food">Food &amp; drink</a>
        </nav>
        <nav aria-label="Charter">
          <h3>Charter</h3>
          <a href="#!/basket">Plan a charter</a><a href="#!/faq">FAQs</a>
          <a href="#!/contact">Contact</a><a href="${origin}/" target="_blank" rel="noopener noreferrer">Original Clarity site</a>
        </nav>
        <nav aria-label="Demo workspaces">
          <h3>Demo workspaces</h3>
          <a href="#!/account">My charter</a><a href="#!/admin">Charter operations</a>
        </nav>
      </div>
      <div class="site-footer-note">
        <p>Independent design concept by Nanshure Systems. Enquiries, accounts and operations data stay in this browser. Campaign photographs are illustrative.</p>
        <span>South coast, England</span>
      </div>
    </footer>`;
  }

  window.ClarityHome = { render, footer, scenes };

  document.addEventListener("click", event => {
    const action = event.target.closest("[data-header-action]")?.dataset.headerAction;
    if (action) window.dispatchEvent(new CustomEvent("mw-action", { detail: action }));

    if (event.target.closest(".skip")) {
      const main = document.getElementById("main");
      if (!main) return;
      event.preventDefault();
      main.setAttribute("tabindex", "-1");
      main.focus();
      main.scrollIntoView({ block: "start" });
    }
  });

  window.addEventListener("clarity:route", event => {
    const { key } = event.detail;
    const group = { product: "catalog", experience: "community" }[key] || key;
    const home = !key;
    document.body.classList.toggle("is-home", home);
    document.querySelectorAll("[data-route]").forEach(link => {
      if (link.dataset.route === group) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  });

  window.addEventListener("scroll", () => {
    document.body.classList.toggle("is-scrolled", window.scrollY > 18);
  }, { passive: true });
})();
