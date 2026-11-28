(() => {
  const sceneTitles = ["Under way", "Corporate charters", "Private charters", "Life on board", "Meet the crew"];
  const sceneClasses = ["scene-cruise", "scene-event", "scene-event", "scene-dining", "scene-crew"];
  const scenes = window.ClarityOfficialGuides.homeGallery.map(({ src: file, alt }, i) => ({
    file, alt, title: sceneTitles[i], className: sceneClasses[i],
  }));

  function render({ state, find, yachtGrid, experiences, faq, E, heroIndex, paused }) {
    const headline = E(state.content.hero).split("\n").map(line => `<span>${line}</span>`).join(" ");
    const collection = ["zoe", "koala", "elegance"].map(find).filter(Boolean);

    const featuredExperiences = [
      ["days", "Private charters", "A day to yourself"],
      ["celebrate", "Celebrations", "An occasion worth taking to sea"],
      ["hospitality", "Corporate", "Hosting with a view"],
    ];
    const commonQuestions = faq.filter(({ question }) => /included|weather|children/i.test(question)).slice(0, 3);

    return `
      <main id="main" class="home-page" tabindex="-1">
        <section class="hero" aria-labelledby="hero-heading">
          <div class="hero-photos">
            ${scenes.map((s, i) => `<img class="scene ${s.className}${i === heroIndex ? " active" : ""}" src="${s.file}" alt="${s.alt}" aria-hidden="${i !== heroIndex}" loading="${i === heroIndex ? "eager" : "lazy"}" fetchpriority="${i === heroIndex ? "high" : "low"}" decoding="async">`).join("")}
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
              ${featuredExperiences.map(([id, label, title]) => experienceFeature(experiences.find((entry) => entry.id === id), label, title, E)).join("")}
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
            ${commonQuestions.map(({ question, answer }) => `<details><summary>${E(question)}</summary><p>${E(answer)}</p></details>`).join("")}
          </div>
        </section>

        <section class="charter-cta" aria-labelledby="charter-heading">
          <h2 id="charter-heading">A day on your terms.</h2>
          <p>Choose a yacht, pick a date and see an indicative day rate.</p>
          <a class="btn light" href="#!/basket">Plan a charter</a>
        </section>
      </main>`;
  }

  function experienceFeature(experience, label, title, E) {
    const image = experience.gallery?.find(({ src }) => src === experience.image) || experience.gallery?.[0];
    return `<a class="experience-feature" href="#!/experience/${experience.id}">
      ${image ? `<img src="${E(image.src)}" alt="${E(image.alt)}" loading="lazy" decoding="async">` : ""}
      <div><span>${label}</span><h3>${title}</h3></div>
    </a>`;
  }

  function footer({ guides, E, origin }) {
    const { brand, contacts, links } = guides;
    return `<footer class="site-footer">
      <div class="site-footer-main">
        <div class="footer-start">
          <a href="#!/" class="wordmark brand-lockup" aria-label="Clarity Yachts home">
            <img src="${E(brand.logo)}" width="190" height="80" alt="${E(brand.alt)}">
          </a>
          <address>
            <a href="${E(contacts.tel)}">${E(contacts.phone)}</a>
            ${contacts.email ? `<a href="mailto:${E(contacts.email)}">${E(contacts.email)}</a>` : ""}
            <p>${E(contacts.name)}<br>${contacts.address.map(E).join(", ")}</p>
          </address>
        </div>
        <nav aria-label="Explore">
          <h3>Explore</h3>
          <a href="#!/catalog">The fleet</a><a href="#!/community">Experiences</a>
          <a href="#!/visit">Destinations</a><a href="#!/food">Food &amp; drink</a><a href="#!/about">About Clarity</a>
        </nav>
        <nav aria-label="Charter">
          <h3>Charter</h3>
          <a href="#!/basket">Plan a charter</a><a href="#!/reservations">Bookings &amp; payments</a>
          <a href="#!/faq">FAQs</a><a href="#!/contact">Contact Clarity</a>
          <a href="${E(links.home || origin)}" target="_blank" rel="noopener noreferrer">Original Clarity site</a>
        </nav>
        <nav aria-label="Sample workspaces">
          <h3>Demo workspaces</h3>
          <a href="#!/account">My charter demo</a><a href="#!/admin">Charter operations demo</a>
          <a href="${E(links.terms)}" target="_blank" rel="noopener noreferrer">Terms &amp; conditions</a>
          <a href="${E(links.privacy)}" target="_blank" rel="noopener noreferrer">Privacy policy</a>
        </nav>
      </div>
      <div class="site-footer-note">
        <p>Independent redesign concept by Nanshure Systems. The Clarity brand is owned by Clarity Charters Ltd. Demo activity stays in this browser. Bookings and payments are handled by Clarity’s official site.</p>
        <span>Company no. ${E(contacts.companyNumber)}</span>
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
