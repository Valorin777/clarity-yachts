(() => {
  const { destinations, departurePorts, about, story, travel, contacts, links, resources, brand, archive } = window.ClarityOfficialGuides;
  const { dining, faq, tariffs } = window.ClarityOfficialCharters;
  function buckets(items, field) {
    const groups = new Map();
    for (const item of items) {
      const label = item[field];
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(item);
    }
    return [...groups];
  }

  window.ClarityOfficialPages = ({ E, a, ext, page, gallery, photo, money }) => {
    function sections(items = []) {
      return items.map(({ title, paragraphs = [], items: bullets = [] }) => `
        <section class="content-prose">
          <h2>${E(title)}</h2>
          ${paragraphs.map((paragraph) => `<p>${E(paragraph)}</p>`).join("")}
          ${bullets.length ? `<ul>${bullets.map((bullet) => `<li>${E(bullet)}</li>`).join("")}</ul>` : ""}
        </section>`).join("");
    }

    function contactContent() {
      return `<div class="contact-layout">
        <section class="surface contact">
          <h2>Charter consultants</h2>
          <a class="price" href="${E(contacts.tel)}">${E(contacts.phone)}</a>
          <p class="small">From outside the UK ${E(contacts.internationalPhone)}</p>
          ${contacts.email ? `<a class="textlink" href="mailto:${E(contacts.email)}">${E(contacts.email)}</a>` : ""}
          <p class="contact-note">${E(contacts.contactResponse)} ${E(contacts.suppliers)}</p>
          <div class="buttons">
            ${ext(links.quote, "Request an official quotation")}
            ${ext(links.contact, "Official contact form")}
          </div>
        </section>
        <section class="surface contact">
          <h2>Head office</h2>
          <address><strong>${E(contacts.name)}</strong><br>${contacts.address.map(E).join("<br>")}</address>
          <p class="small">Registered in England · Company no. ${E(contacts.companyNumber)}</p>
          ${contacts.map ? ext(contacts.map, "View head office map") : ""}
          ${contacts.registry ? ext(contacts.registry, "Companies House record") : ""}
        </section>
      </div>`;
    }

    function visit(id) {
      const destination = destinations.find((entry) => entry.id === id);
      if (destination) return page("Destinations", E(destination.title), `
        <div class="detail content-detail">
          ${gallery(destination.gallery, "Destination photographs")}
          <div class="content-summary">
            <p class="intro">${E(destination.summary)}</p>
            ${destination.locations?.length ? `<ul class="port-list">${destination.locations.map((port) => `<li>${E(typeof port === "string" ? port : port.name)}</li>`).join("")}</ul>` : ""}
            <div class="buttons">${a("/basket", "Plan a charter", "btn")}${ext(destination.source, "Original destination information")}</div>
          </div>
        </div>
        <div class="content-reading">${sections(destination.sections)}</div>`);
      return page("Travel guides", "The British coast.", `
        <p class="intro">Explore published charter areas and departure ports, from the Solent to Cornwall and onward to the Channel Islands.</p>
        <div class="destination-grid">
          ${destinations.map(({ id: destinationId, title, summary, gallery: images }) => `
            <article class="destination-card">
              ${images?.[0] ? a("/visit/" + destinationId, photo(images[0].src, images[0].alt), "", `aria-label="View ${E(title)}"`) : ""}
              <h2>${a("/visit/" + destinationId, E(title))}</h2>
              <p>${E(summary)}</p>
              ${a("/visit/" + destinationId, "Explore " + E(title), "textlink")}
            </article>`).join("")}
        </div>
        <section class="content-reading">
          <h2>Departure ports</h2>
          <div class="port-groups">${buckets(departurePorts, "region").map(([region, ports]) => `
            <section><h3>${E(region)}</h3><ul class="port-list">${ports.map(({ name }) => `<li>${E(name)}</li>`).join("")}</ul></section>`).join("")}</div>
          <p>${E(travel.summary)}</p>
          <div class="buttons">${ext(links.travel, "Official travel guides")}${links.video ? ext(links.video, "Watch Clarity’s sample video") : ""}</div>
        </section>`);
    }

    function menuCard(menu) {
      const meta = [menu.level, menu.guests ? `${menu.guests} guests` : ""].filter(Boolean).map(E).join(" · ");
      const image = menu.gallery?.[0];
      return `<details class="menu-card">
        <summary><span>${E(menu.title)}${meta ? `<small>${meta}</small>` : ""}</span></summary>
        <div class="menu-card-body">
          ${menu.summary ? `<p>${E(menu.summary)}</p>` : ""}
          ${image ? photo(image.src, image.alt) : ""}
          ${menu.items?.length ? `<ul>${menu.items.map((item) => `<li>${E(item)}</li>`).join("")}</ul>` : ""}
          ${menu.source ? ext(menu.source, "Original menu") : ""}
        </div>
      </details>`;
    }

    function food() {
      return page("On-board dining", "Food & drink.", `
        <div class="detail content-detail">
          ${gallery(dining.gallery, "Clarity catering photographs")}
          <div class="content-summary"><p class="intro">${E(dining.summary)}</p>${ext(dining.source, "Original catering guide")}</div>
        </div>
        <div class="content-reading">${sections(dining.sections)}</div>
        ${dining.menus?.length ? `<section class="official-section">
          <h2>On-board menus</h2>
          <div class="menu-groups">${buckets(dining.menus, "category").map(([group, menus]) => `<section><h3>${E(group)}</h3>${menus.map(menuCard).join("")}</section>`).join("")}</div>
        </section>` : ""}
        ${dining.links?.length ? `<div class="buttons">${dining.links.map(({ href, label }) => ext(href, E(label))).join("")}</div>` : ""}`);
    }

    function frequentlyAsked() {
      return page("Charter information", "Frequently asked questions.", `
        <p class="intro">What to expect on board and how Clarity handles your charter arrangements.</p>
        <div class="faq official-faq">
          ${buckets(faq, "category").map(([category, questions]) => `<section><h2>${E(category)}</h2>${questions.map(({ question, answer, source }) => `
            <details><summary>${E(question)}</summary><p>${E(answer)}</p>${source ? ext(source, "Official answer") : ""}</details>`).join("")}</section>`).join("")}
        </div>`);
    }

    function reservations() {
      return page("Reservations", "Manage your charter.", `
        <p class="intro">Use Clarity’s booking portal to manage an existing reservation or make a payment.</p>
        <div class="three">
          <section class="surface"><h2>Request a quote</h2><p>${E(contacts.quoteResponse)}</p>${ext(links.quote, "Get a quotation")}</section>
          <section class="surface"><h2>Manage booking</h2><p>Open your booking with the operator.</p>${ext(links.booking, "Open booking portal")}</section>
          <section class="surface"><h2>Make a payment</h2><p>Use the official payment page for your reservation.</p>${ext(links.payment, "Go to Clarity’s payment page")}<img class="payment-marks" src="${E(brand.paymentMarks)}" alt="Payment marks listed by Clarity" loading="lazy"></section>
        </div>
        <section class="official-section"><h2>Booking information</h2><div class="buttons">
          ${ext(links.terms, "Clarity terms & conditions")}
          ${ext(links.privacy, "Clarity privacy policy")}
          ${a("/faq", "Frequently asked questions", "textlink")}
          ${a("/contact", "Contact the operator", "textlink")}
          ${a("/rates", "Archived package rates", "textlink")}
        </div></section>`);
    }

    function aboutClarity() {
      return page("About Clarity", E(about.title), `
        <div class="detail content-detail">${gallery(about.gallery, "Clarity photographs")}<div class="content-summary"><p class="intro">${E(about.summary)}</p>${ext(about.source, "Original company profile")}</div></div>
        <div class="content-reading">${sections(about.sections)}</div>
        <section class="official-section">
          <h2>${E(story.title)}</h2><p class="intro">${E(story.summary)}</p>
          <div class="detail content-detail">${gallery(story.gallery, "ITV feature photographs")}<div class="content-reading">${sections(story.sections)}${ext(story.source, "Original ITV feature")}</div></div>
        </section>
        <details class="archive-pricing official-section"><summary>Historical contact material</summary><p>${E(archive.policyNote)}</p>${gallery(archive.gallery, "Archived contact photography")}</details>
        ${resources?.length ? `<section class="official-section"><h2>Clarity resources</h2><ul class="source-list">${resources.map(({ title, url }) => `<li>${ext(url, E(title))}</li>`).join("")}</ul></section>` : ""}`);
    }

    function historicalRates() {
      return page("Charter reference", E(tariffs.title), `
        <p class="intro">${E(tariffs.note)}</p>
        <div class="port-groups">${tariffs.seasons.map(({ title, dates }) => `<section><h2>${E(title)}</h2><p>${E(dates)}</p></section>`).join("")}</div>
        ${tariffs.tiers.map(({ title, note, rows }) => `<details class="archive-pricing official-section">
          <summary>${E(title)}</summary><p>${E(note)}</p>
          <div class="tariff-overflow" role="region" aria-label="${E(title)} historical rates" tabindex="0"><table>
            <thead><tr><th scope="col">Vessel</th><th scope="col">Guests</th>${tariffs.seasons.map(({ title: season }) => `<th scope="col">${E(season)}</th>`).join("")}</tr></thead>
            <tbody>${rows.map(({ vessel, region, guests, rates }) => `<tr><th scope="row">${E(vessel)}<small>${E(region)}</small></th><td>${E(guests)}</td>${rates.map(({ half, full }) => `<td>${Number.isFinite(full) ? `${money(full)} full day` : "—"}${Number.isFinite(half) ? `<small>${money(half)} half day</small>` : ""}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </details>`).join("")}
        <div class="buttons">${ext(tariffs.source, "Original rate card")}${ext(links.quote, "Request a current quotation")}</div>`);
    }

    function render(key, id) {
      switch (key) {
        case "visit": return visit(id);
        case "food": return food();
        case "faq": return frequentlyAsked();
        case "reservations": return reservations();
        case "rates": return historicalRates();
        case "about": return aboutClarity();
        default: return page("Contact", "Speak to Clarity.", contactContent());
      }
    }

    return { sections, render, contactContent };
  };
})();
