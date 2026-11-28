(() => {
  const origin = "https://www.clarityyachts.com";
  const yacht = (id, name, vessel, guests, rate, region, img, status = "Fleet", spec = "", path = "") => ({ id, name, vessel, guests, rate, region, image: id === "koala" ? origin + "/images/yachts/sun-man-55-1-large.jpg" : origin + "/images-2/thumb-" + img + ".jpg", status, spec, source: path ? origin + "/yacht-fleet/" + path : origin + "/yacht-fleet" });
  const fleet = [
    yacht("zoe", "Azimut 42", "Zoe Due", 10, 1450, "Solent", "azimut-42", "Fleet", "13.3 m · 4.12 m beam · 2 crew · sleeps 4 · twin 390 HP diesels · cruise 25–28 knots · 1,200 L fuel. Flybridge, saloon, two staterooms, galley and air conditioning.", "azimut-42"),
    yacht("amaris", "Prestige 500", "Amaris", 10, 1950, "Solent, West Country", "prestige-500", "Fleet", "15.2 m · 4.5 m beam · 2 crew · sleeps 6 · twin 435 CV IPS · cruise 24 knots · 1,300 L fuel. Up to 12 by prior arrangement in the Solent only; flybridge BBQ, galley, three guest cabins.", "prestige-500"),
    yacht("koala", "Sunseeker Manhattan 55", "Koala", 12, 2940, "Solent", "sunseeker-man-55", "Fleet", "18 m · 4.75 m beam · 2 crew · twin Volvo D13 800 HP · cruise 22–25 knots · 2,500 L fuel. 12 guests with lunch ashore, 10 buffet on board, 6 seated. Teak decks, three guest cabins, air conditioning, zoned audio.", "sunseeker-manhattan-55"),
    yacht("brief", "Sunseeker Manhattan 64", "Brief Chance", 12, 3250, "Solent", "sunseeker-manhattan-64", "Fleet", "20.3 m · 5.2 m beam · 3 crew · sleeps 6 · twin CAT 1,000 HP · cruise 25 knots · 4,000 L fuel. Three guest cabins, separate crew cabin, full galley, saloon and exterior dining.", "sunseeker-manhattan-64"),
    yacht("elegance", "Horizon 20M", "Elegance", 12, 3250, "West Country, Solent by arrangement", "horizon-25m", "Fleet", "65 ft · 3 crew · sleeps 6 · three staterooms · four social spaces · 300 mile range. Location varies; the individual page also mentions the Channel Islands. Confirm itinerary.", "horizon-25m"),
    yacht("wando", "Gentleman’s motor yacht", "Wando Lady", 12, 2250, "West Country", "wando-lady", "Agency"),
    yacht("seafin", "Gentleman’s motor yacht", "Sea Fin", 30, 2e3, "Solent", "seafin", "Agency"),
    yacht("rum", "Gentleman’s motor yacht", "Rum Jungle", 40, 5e3, "Solent, West Country / London by arrangement", "rum-jungle", "Agency"),
    yacht("bare", "Oyster 82 sailing yacht", "Bare Necessities", 12, 3750, "Solent", "bare-necessities", "Agency"),
    yacht("nojokin", "Sealine F42/5", "Nojokin", 10, 1450, "West Country, Solent by arrangement", "sealine-f425", "Unavailable"),
    yacht("kandooma", "Fairline Phantom 40", "Kandooma", 10, 1450, "West Country", "fairline-phantom-40", "Unavailable"),
    yacht("palema", "Sunseeker Manhattan 50", "Palema", 12, 2340, "Solent, London by arrangement", "sunseeker-man-50", "Unavailable", "", "sunseeker-manhattan-50"),
    yacht("enigma", "Sunseeker Predator 72", "Enigma", 12, 4200, "Europe", "sunseeker-predator-72", "Unavailable"),
    yacht("hooligan", "Sunseeker Predator 82", "Hooligan", 12, 5952, "Europe", "sunseeker-predator-82", "Unavailable"),
    yacht("energy", "Sunseeker Yacht 88", "High Energy", 12, 6780, "Europe", "sunseeker-yacht-88", "Unavailable")
  ];
  const photos = { sea: origin + "/images/yachts/sun-man-55-1-large.jpg", sunset: "https://images.squarespace-cdn.com/content/v1/5b7aab511137a69307a15d1d/1610383360273-9EQBDT3Y8RU2YWT1DC78/ke17ZwdGBToddI8pDm48kD_oGUSWuRp2jXjuKEQV3nl7gQa3H78H3Y0txjaiv_0fDoOvxcdMmMKkDsyUqMSsMWxHk725yiiHCCLfrh8O1z4YTzHvnKhyp6Da-NYroOW3ZGjoBKy3azqku80C789l0hReLB75oIvKxcDxwlnLXaaGu5C6er8w8BNVEuqqdDHgJcM47wyS8Wc3GmL3INRFrw/DJI-0229.jpg", deck: "https://www.yachtscroatia.com/var/site/storage/images/_aliases/i1920/8/6/9/9/329968-1-eng-GB/fbab4375834e-_NZ60959-ivanisevicivan.com.jpg.webp", coast: origin + "/images2014/galleries/departing-brighton.jpg", hamble: origin + "/images2014/galleries/hamble-at-sunset.jpg" };
  const experiences = [["days", "Days out", "Private", 145, "A relaxed coastal day with family or friends, or an active trip with watersports. Example rate is based on ten guests aboard a 40–45ft yacht.", "/private-charter/days-out", photos.coast], ["celebrate", "Birthdays & celebrations", "Private", 225, "Milestone birthdays, anniversaries, proposals and receptions, with tailored catering and optional celebration cake.", "/private-charter/birthdays-and-celebrations", photos.deck], ["break", "Short breaks & holidays", "Private", 350, "Explore the Solent or plan a longer escape towards Jersey and Guernsey.", "/private-charter/short-breaks", photos.sunset], ["hospitality", "Corporate hospitality", "Corporate", 225, "Client entertaining, dedicated event management and concierge arrangements; catering can be customised.", "/corporate-events/corporate-hospitality", origin + "/images2014/rotator/im4.jpg"], ["team", "Team building", "Corporate", 150, "Marine experiences for colleagues, with activities tailored to the group.", "/corporate-events/team-building", photos.sea], ["spectator", "Spectator events", "Corporate", 245, "Watch iconic events such as Cowes Week and the Round the Island Race from the water.", "/corporate-events/spectator-events", photos.hamble]];
  const included = ["Commercially qualified captain & crew", "40 nautical miles of fuel", "Marina fees & harbour dues", "Soft drinks, tea and coffee", "Applicable VAT"];
  const catering = ["Champagne welcome", "Complimentary bar", "Breakfast and afternoon tea", "Lunch on board or ashore", "Snacks on request"];
  const faq = [["What is included?", "Crewed yacht hire, fuel and VAT, with soft drinks and marina fees. Catered packages vary; additional requirements are confirmed in the quotation."], ["Can I charter without crew?", "No. Clarity requires a commercially qualified captain for its motor yachts."], ["How many guests can come?", "Most core motor yachts accommodate 10–12; agency vessels may carry larger groups. All children count towards capacity."], ["Can I bring children or pets?", "Children are welcome. The operator asks for life-jacket sizing information at least seven days before departure. Pets are not accepted."], ["What happens in bad weather?", "Clarity consults marine forecasts and discusses changes to the date or itinerary if conditions are unsuitable."], ["Can I change dates?", "The published FAQ describes free changes up to ten days before charter, within the same season, subject to availability. Later changes may incur committed costs; agency terms differ."], ["What if I cancel?", "Refund terms depend on when you cancel and whether the vessel is rebooked. Consult the original conditions before reserving."], ["Is a security deposit required?", "Normally not for crewed day charter; overnight or large static events may require £500–£2,000. Confirm with your consultant."], ["Are towels and linen provided?", "Yes. You can also bring your own food and drinks, subject to yacht facilities."], ["Can I select my boat or crew?", "The original site says the booked yacht is the one supplied; exact crew selection is not normally possible."], ["Is privacy protected?", "Clarity states booking information is restricted to the client and team. This concept uses only local sample data."]];
  const campaign = { cruise: "https://image.yachtbuyer.com/w1440/h755/qh/ca/kdb480e4c/cms/photo/1814487.jpg", aerial: "https://images.squarespace-cdn.com/content/v1/5b7aab511137a69307a15d1d/1610383143558-PDEN1Y4BFX36M7DLC4RD/ke17ZwdGBToddI8pDm48kD_oGUSWuRp2jXjuKEQV3nl7gQa3H78H3Y0txjaiv_0fDoOvxcdMmMKkDsyUqMSsMWxHk725yiiHCCLfrh8O1z4YTzHvnKhyp6Da-NYroOW3ZGjoBKy3azqku80C789l0hReLB75oIvKxcDxwlnLXaaGu5C6er8w8BNVEuqqdDHgJcM47wyS8Wc3GmL3INRFrw/DJI-0217.jpg", dining: origin + "/images2014/rotator/im4.jpg" };
  const app = document.querySelector("#app"), overlay = document.querySelector("#overlay"), toastEl = document.querySelector("#toast");
  const headerSelector = "[data-clarity-header], .pb-top, #site-header";
  const galleryImages = {
    zoe: ["/images/yachts/azimut-42-5.jpg", "Zoe Due’s saloon"],
    amaris: ["/images/yachts/prestige-500-5.jpg", "Amaris’s saloon"],
    koala: ["/images/yachts/sun-man-55-2-large.jpg", "Koala’s covered aft deck at the marina"],
    brief: ["/images/yachts/sunseeker-manhattan-64-2.jpg", "Brief Chance’s saloon"],
    elegance: ["/images/yachts/horizon-25m-3.jpg", "Elegance’s saloon"]
  };
  const imageSources = new Map([
    ...fleet.map((y) => [y.image, "assets/" + y.id + ".webp"]),
    [campaign.cruise, "assets/hero-cruise.webp"],
    [campaign.aerial, "assets/hero-aerial.webp"],
    [campaign.dining, "assets/hero-dining.webp"],
    [photos.sunset, "assets/sunset.webp"],
    [photos.coast, "assets/coast.webp"],
    [photos.hamble, "assets/hamble.webp"],
    [photos.deck, "assets/deck.webp"],
    ...Object.entries(galleryImages).map(([id, [url]]) => [origin + url, "assets/" + id + "-detail.webp"])
  ]);
  const E = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const money = (x) => "£" + Number(x || 0).toLocaleString("en-GB");
  const href = (p) => "#!" + p;
  const a = (p, t, cl = "", attrs = "") => `<a class="${cl}" href="${E(href(p))}" ${attrs}>${t}</a>`;
  const btn = (label, act, id = "", cl = "btn", attrs = "") => `<button type="button" class="${cl}" data-act="${act}" data-id="${E(id)}" ${attrs}>${label}</button>`;
  const ext = (p, t) => `<a class="textlink" href="${E(p)}" target="_blank" rel="noopener noreferrer">${t}</a>`;
  const go = (p) => {
    close();
    if (location.hash === href(p)) render({ routeChange: true });
    else location.hash = href(p);
  };
  const icons = { arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>', heart: '<path d="M20.8 5.8a5.5 5.5 0 0 0-8 0l-.8.9-.8-.9a5.5 5.5 0 0 0-8 7.6l8.8 9 8.8-9a5.5 5.5 0 0 0 0-7.6Z"/>', anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v15M5 12h14M3 16c0 4 4 6 9 6s9-2 9-6M3 16l-2 2m2-2 2 2m16-2-2 2m2-2 2 2"/>', calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>', chat: '<path d="M21 11.5a9 9 0 0 1-9 9 9 9 0 0 1-4-.9L3 21l1.9-5.5A9 9 0 1 1 21 11.5Z"/><path d="M8 12h.01m4 0h.01m4 0h.01"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>', image: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 17 6-6 4 4 3-3 5 5"/>', check: '<path d="m4 12 5 5L20 6"/>' };
  const ico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[k] || icons.arrow}</svg>`;
  const defaults = { fleet, bookings: [], saved: [], tasks: [], tickets: [], wa: { customer: "", staff: "" }, content: { hero: "The sea.\nEntirely yours.", sub: "Private yacht charter and exceptional corporate experiences on the British coast." }, activity: [] };
  const state = structuredClone(defaults);
  try {
    const stored = JSON.parse(localStorage.getItem("clarity-v1") || "{}") || {};
    for (const key of ["bookings", "saved", "tasks", "tickets", "activity"]) {
      if (Array.isArray(stored[key])) state[key] = stored[key];
    }
    if (Array.isArray(stored.fleet)) {
      state.fleet = fleet.map((y) => ({ ...y, ...stored.fleet.find((previous) => previous?.id === y.id), image: y.image, source: y.source }));
    }
    if (stored.content && typeof stored.content.hero === "string" && typeof stored.content.sub === "string") state.content = stored.content;
    if (stored.wa && typeof stored.wa === "object") state.wa = { ...state.wa, ...stored.wa };
    if (stored.prefs && typeof stored.prefs === "object") state.prefs = stored.prefs;
  } catch {
    // Browsing and estimates work without saved demo data.
  }
  function save() {
    try {
      localStorage.setItem("clarity-v1", JSON.stringify(state));
    } catch {
      // Keep working state in memory if this browser blocks storage.
    }
  }
  function log(msg) {
    state.activity.unshift({ msg, at: (new Date()).toISOString() });
    save();
  }
  let toastTimer;
  function toast(msg) {
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }
  const find = (id) => state.fleet.find((x) => x.id === id);
  const stages = ["Enquiry", "Quoted", "Confirmed", "Completed", "Cancelled"];
  let heroIndex = 0, paused = false;
  let searchText = "";
  let filter = { q: "", region: "", guests: "", status: "", sort: "featured" };
  const scenePhotos = [campaign.cruise, campaign.aerial, campaign.dining];
  const sceneLabels = ["01 / The water", "02 / The escape", "03 / Life on board"];
  const imageAttrs = (url) => {
    const local = imageSources.get(url);
    return `src="${E(local || url)}"${local ? ` data-image-fallback="${E(url)}"` : ""} referrerpolicy="no-referrer"`;
  };
  const photo = (url, alt, cl = "", loading = "lazy") => `<div class="media ${cl}"><img ${imageAttrs(url)} alt="${E(alt)}" decoding="async" loading="${loading}"><span class="media-fail" aria-hidden="true">${ico("image")}<span>Photograph unavailable</span></span></div>`;
  function footer() {
    return window.ClarityHome.footer(homeContext());
  }
  function card(y) {
    const saved = state.saved.includes(y.id);
    return `<article class="yacht-card">${a("/product/" + y.id, photo(y.image, y.name + " — " + y.vessel), "", `aria-label="View ${E(y.vessel)}"`)}${btn(ico("heart"), "save", y.id, "fav " + (saved ? "selected" : ""), `aria-label="Save ${E(y.vessel)}" aria-pressed="${saved}"`)}<div class="yacht-copy"><div class="eyebrow">${E(y.vessel)} · ${E(y.status)}</div><h3>${a("/product/" + y.id, E(y.name))}</h3><div class="spec-line"><span>${y.guests} guests</span><span>${E(y.region)}</span></div><div class="card-bottom"><span>${y.status === "Unavailable" ? "Historical rate" : "From"} <strong>${money(y.rate)}</strong><small> / day</small></span>${a("/product/" + y.id, ico("arrow"), "circle-link", `aria-label="View ${E(y.vessel)} details"`)}</div></div></article>`;
  }
  const yachtGrid = (ys) => `<div class="yacht-grid">${ys.map(card).join("")}</div>`;
  const head = (tag, title, desc = "", action = "") => `<div class="section-head"><div><div class="eyebrow">${tag}</div><h2>${title}</h2></div>${action || `<p>${desc}</p>`}</div>`;
  const crumb = (last, mid = "") => `<div class="crumb">${a("/", "Home")} <span>›</span> ${mid ? mid + " <span>›</span> " : ""}${E(last)}</div>`;
  const page = (tag, title, body) => `<main id="main" class="wrap page" tabindex="-1">${crumb(title)}<div class="eyebrow">${tag}</div><h1>${title}</h1>${body}</main>`;
  function experienceCard(x) {
    return `<a class="experience-card" href="#!/experience/${x[0]}">${photo(x[6], x[1])}<div><div class="eyebrow">${x[2]} charter</div><h3>${x[1]}</h3><span>Advertised from ${money(x[3])} </span></div></a>`;
  }
  function roles() {
    return `<div class="role-grid"><article><div class="role-icon">${ico("user")}</div><h3>Your private concierge.</h3><p>Manage your charter, quotation, itinerary and requests.</p><div class="buttons">${a("/account", "Enter as client", "btn")}${btn("WhatsApp concierge", "wa", "customer", "btn outline")}</div></article><article><div class="role-icon">${ico("calendar")}</div><h3>Charter operations.</h3><p>Manage enquiries, fleet, quotations, crew tasks and your team.</p><div class="buttons">${a("/admin", "Enter as admin", "btn")}${btn("WhatsApp assistant", "wa", "staff", "btn outline")}</div></article></div>`;
  }
  function homeContext() {
    return { state, find, yachtGrid, experiences, experienceCard, photos, campaign, included, catering, faq, a, btn, E, photo, ico, origin, heroIndex, paused, scenePhotos, sceneLabels, money, imageAttrs };
  }
  function home() {
    return window.ClarityHome.render(homeContext());
  }
  const options = (arr, sel = "") => arr.map(([v, t]) => `<option value="${E(v)}" ${v === sel ? "selected" : ""}>${E(t)}</option>`).join("");
  function field(label, _name, markup) {
    return `<label class="field">${label}${markup}</label>`;
  }
  const input = (n, val = "", type = "text", attr = "") => `<input name="${n}" value="${E(val)}" type="${type}" ${attr}>`;
  const select = (n, arr, val = "") => `<select name="${n}">${options(arr, val)}</select>`;
  function filtered() {
    const query = filter.q.trim().toLowerCase();
    const ys = state.fleet.filter((y) => (!query || `${y.name} ${y.vessel} ${y.region}`.toLowerCase().includes(query)) && (!filter.region || y.region.includes(filter.region)) && (!filter.guests || y.guests >= Number(filter.guests)) && (!filter.status || y.status === filter.status));
    if (filter.sort === "price") ys.sort((a2, b) => a2.rate - b.rate);
    if (filter.sort === "capacity") ys.sort((a2, b) => b.guests - a2.guests);
    return ys;
  }
  function catalog() {
    const ys = filtered();
    return page("THE CHARTER COLLECTION", "The fleet.", `<p class="intro">Discover core charter yachts, agency vessels and historical listings. Every booking is subject to individual confirmation.</p><form id="filters" class="filters">${field("Search", "q", input("q", filter.q, "search", 'placeholder="Yacht or name"'))}${field("Region", "region", select("region", [["", "All regions"], ["Solent", "Solent"], ["West Country", "West Country"], ["London", "London"], ["Europe", "Europe"]], filter.region))}${field("Guests", "guests", select("guests", [["", "Any capacity"], ["10", "10+"], ["12", "12+"], ["30", "30+"]], filter.guests))}${field("Fleet status", "status", select("status", [["", "All vessels"], ["Fleet", "Core fleet"], ["Agency", "Agency"], ["Unavailable", "Historical / unavailable"]], filter.status))}${field("Sort", "sort", select("sort", [["featured", "Featured"], ["price", "Lowest rate"], ["capacity", "Largest capacity"]], filter.sort))}<button class="btn">Apply</button>${btn("Reset", "reset-filter", "", "btn outline")}</form><p class="small">${ys.length} vessels · rates from the official fleet page</p>${ys.length ? yachtGrid(ys) : '<div class="surface">No yachts match your filters.</div>'}`);
  }
  function product(id) {
    const y = find(id);
    if (!y) return page("FLEET", "Yacht not found.", a("/catalog", "Return to fleet", "btn"));
    const images = [[y.image, y.vessel + ", " + y.name]];
    if (galleryImages[y.id]) {
      const [path, alt] = galleryImages[y.id];
      images.push([origin + path, alt]);
    }
    return `<main id="main" class="wrap page">${crumb(y.vessel, a("/catalog", "Fleet"))}<div class="detail"><div><div id="gallery-main">${photo(...images[0], "", "eager")}</div>${images.length > 1 ? `<div class="thumbs" role="group" aria-label="Yacht photographs">${images.map(([url, alt], i) => btn(`<img ${imageAttrs(url)} alt="" decoding="async">`, "gallery", url, "thumb " + (!i ? "active" : ""), `aria-label="Show photograph ${i + 1}" aria-pressed="${!i}" data-gallery-alt="${E(alt)}"`)).join("")}</div>` : ""}</div><div class="detail-text"><div class="eyebrow">M/Y ${E(y.vessel)} · ${E(y.status)}</div><h1>${E(y.name)}</h1><div class="price">${money(y.rate)} <small>/ day from</small></div><div class="detail-metrics"><span><strong>${y.guests}</strong>Guests</span><span><strong>${E(y.status)}</strong>Category</span></div><p>${E(y.region)}</p><p>${E(y.spec || "Additional vessel details and arrangements are available through the charter consultant.")}</p>${y.status === "Unavailable" ? '<p class="notice">Currently listed as unavailable. Please enquire about alternatives.</p>' : `<div class="buttons">${a("/basket?yacht=" + y.id, "Request a quotation " + ico("arrow"), "btn")}${btn(ico("heart") + (state.saved.includes(y.id) ? " Saved" : " Save"), "save", y.id, "btn outline", `aria-pressed="${state.saved.includes(y.id)}"`)}</div>`}<p class="small">Indicative fleet rate only. ${["zoe", "koala", "elegance"].includes(y.id) ? "The original homepage and fleet catalogue publish different starting rates; confirm the current rate with Clarity. " : ""}Confirm availability with Clarity. ${ext(y.source, "Original specification")}</p>${y.id === "rum" ? `<p class="small">Photograph courtesy of ${ext("https://www.rumjungle.co.uk/gallery/", "Rum Jungle")}.</p>` : ""}</div></div><section class="related">${head("More to discover", "Other yachts.")}${yachtGrid(state.fleet.filter((x) => x.id !== id && x.status === "Fleet").slice(0, 3))}</section></main>`;
  }
  function expPage(id) {
    let x = experiences.find((x2) => x2[0] === id);
    if (!x) return page("EXPERIENCES", "At your leisure.", `<p class="intro">Private and corporate experiences on the water.</p><div class="experience-grid">${experiences.map(experienceCard).join("")}</div>`);
    return page(x[2] + " charter", x[1] + ".", `<div class="detail">${photo(x[6], x[1])}<div><p class="intro">${E(x[4])}</p><div class="price">From ${money(x[3])}</div><p class="small">Advertised package rate, subject to group size and final quotation.</p><div class="buttons">${a("/basket?experience=" + x[0], "Design your charter", "btn")}${ext(origin + x[5], "Original package details")}</div><h3>Included</h3>${included.map((t) => `<p class="check">${ico("check")}${t}</p>`).join("")}</div></div>`);
  }
  function todayKey() {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function quote(params) {
    let y = find(params.get("yacht")), ex = params.get("experience") || "days";
    return page("BESPOKE QUOTATION", "Your time on the water.", `<p class="intro">Tell us what you have in mind. Create a sample enquiry and follow it from quotation to charter.</p><div class="quote-layout"><form class="surface gridform" id="quote-form" aria-label="Charter enquiry">${field("Experience", "experience", select("experience", experiences.map((x) => [x[0], x[1]]), ex))}${field("Preferred yacht", "yacht", select("yacht", [["", "Let the concierge recommend"], ...state.fleet.filter((x) => x.status !== "Unavailable").map((x) => [x.id, x.vessel + " · " + x.name])], y?.id || ""))}${field("Charter date", "date", input("date", "", "date", `min="${todayKey()}" required`))}${field("Guests", "guests", input("guests", 2, "number", 'min="1" max="40" required'))}${field("Departure region", "region", select("region", [["Solent", "Solent"], ["West Country", "West Country"], ["Other", "Other / by arrangement"]]))}${field("Duration (days)", "days", input("days", 1, "number", 'min="1" max="14" required'))}${field("Catering", "catering", select("catering", [["To discuss", "To discuss"], ["No catering", "No catering"], ["All day", "All day"], ["Lunch", "Lunch"], ["Dinner", "Dinner"]]))}${field("Contact name (sample)", "name", input("name", "Demo Guest", "text", 'required maxlength="80"'))}<label class="field full">Requirements<textarea name="notes" rows="4" maxlength="1000" placeholder="Special occasion, itinerary, preferences…"></textarea></label><button class="btn full">Create sample enquiry ${ico("arrow")}</button></form><aside class="surface quote-summary"><div class="eyebrow">Charter estimate</div><h2 id="estimate" aria-live="polite">On request</h2><p id="estimate-note">Select a yacht to see its published base rate. No availability or price is guaranteed.</p><hr>${included.map((t) => `<p class="check">${ico("check")}${t}</p>`).join("")}<p class="small">Demo enquiry. Use sample details only.</p>${ext(origin + "/quotations", "Send a real enquiry to Clarity")}</aside></div>`);
  }
  function bookingCards(bs) {
    return bs.length ? bs.map((b) => `<article class="surface booking"><div><div class="eyebrow">${E(b.id)} · ${E(b.status)}</div><h3>${E(find(b.yacht)?.vessel || "Bespoke charter")}</h3><p>${E(b.date)} · ${E(b.guests)} guests · ${E(b.region)} · ${b.days} day(s)</p><p>${E(experiences.find((x) => x[0] === b.experience)?.[1] || "Charter")} · ${E(b.catering)}</p>${b.quote ? `<p class="price">${money(b.quote)} <small>quoted total</small></p>` : ""}${b.itinerary ? `<p>${E(b.itinerary)}</p>` : ""}</div><div class="buttons">${btn("Details", "booking", b.id, "btn outline")}${b.status === "Quoted" ? btn("Accept quote", "accept", b.id) : ""}${!["Completed", "Cancelled"].includes(b.status) ? btn("Request a change", "change", b.id, "btn outline") : ""}</div></article>`).join("") : '<div class="surface"><h3>No charters yet.</h3><p>Start with a sample enquiry to see the full experience.</p>' + a("/basket", "Plan a charter", "btn") + "</div>";
  }
  function account(params) {
    let tab = params.get("tab") || "Bookings";
    const tabs = ["Bookings", "Saved", "Preferences", "Support"];
    if (!tabs.includes(tab)) tab = "Bookings";
    const active = state.bookings.filter((b) => !["Cancelled", "Completed"].includes(b.status)), quoted = active.filter((b) => b.status === "Quoted"), next = active.filter((b) => b.status === "Confirmed").sort((a2, b) => a2.date.localeCompare(b.date))[0];
    let body = tab === "Bookings" ? `<div class="client-overview"><div class="surface"><span>Active enquiries</span><strong>${active.length}</strong></div><div class="surface"><span>Awaiting your decision</span><strong>${quoted.length}</strong></div><div class="surface"><span>Next confirmed charter</span><strong class="date-value">${E(next?.date || "Not arranged")}</strong></div></div><div class="workspace-heading"><h2>Your charters</h2>${a("/basket", "New enquiry", "btn")}</div>${bookingCards(state.bookings)}` : tab === "Saved" ? state.saved.length ? yachtGrid(state.fleet.filter((y) => state.saved.includes(y.id))) : `<div class="surface"><h3>Your shortlist is empty.</h3>${a("/catalog", "Browse yachts", "btn")}</div>` : tab === "Preferences" ? `<form id="preferences" class="surface gridform">${field("Preferred region", "region", select("region", [["Solent", "Solent"], ["West Country", "West Country"], ["Other", "Other"]], state.prefs?.region))}${field("Contact preference", "contact", select("contact", [["Email", "Email"], ["WhatsApp", "WhatsApp"], ["Telephone", "Telephone"]], state.prefs?.contact))}${field("Preferred occasion", "occasion", select("occasion", [["", "No preference"], ...experiences.map((x) => [x[0], x[1]])], state.prefs?.occasion))}${field("Typical group size", "party", input("party", state.prefs?.party || 2, "number", 'min="1" max="40"'))}<label class="field full">Service preferences (sample only)<textarea name="notes" rows="4" maxlength="500">${E(state.prefs?.notes || "")}</textarea></label><button class="btn">Save preferences</button></form>` : `<div class="surface"><div class="workspace-heading"><h3>Concierge desk</h3>${btn("Open private concierge", "chat", "customer")}</div><form id="support-new" class="gridform"><label class="field full">New request (sample)<textarea name="text" required maxlength="500" rows="3"></textarea></label><button class="btn">Send request</button></form></div>${state.tickets.map((t) => `<article class="surface"><div class="eyebrow">${E(t.id)} · ${E(t.status)}</div><p>${E(t.text)}</p>${t.reply ? `<div class="reply"><strong>Concierge response</strong><p>${E(t.reply)}</p></div>` : ""}</article>`).join("")}`;
    return `<main id="main" class="wrap page client-space"><div class="workspace-top"><div><div class="eyebrow">PRIVATE WORKSPACE</div><h1>My charter.</h1><p>Explore the workspace with sample enquiries, quotations and concierge requests.</p></div><div class="buttons">${btn("WhatsApp concierge", "wa", "customer", "btn outline")}${a("/basket", "Plan a charter", "btn")}</div></div><div class="workspace">${workspaceNav(tabs, tab, "account")}<section class="workspace-body">${body}</section></div></main>`;
  }
  function workspaceNav(tabs, tab, route) {
    return `<nav class="side" aria-label="Workspace sections"><div class="side-label">${route === "admin" ? "Management" : "Your experience"}</div>${tabs.map((t) => a("/" + route + "?tab=" + encodeURIComponent(t), `<span>${E(t)}</span>`, t === tab ? "active" : "", t === tab ? 'aria-current="page"' : "")).join("")}</nav><label class="field workspace-select">Workspace section<select data-workspace="${route}">${options(tabs.map((t) => [t, t]), tab)}</select></label>`;
  }
  let adminQuery = "", adminStatus = "", calendarMonth = new Date((new Date()).getFullYear(), (new Date()).getMonth(), 1);
  function calendarView(rows) {
    const yr = calendarMonth.getFullYear(), mo = calendarMonth.getMonth(), days = new Date(yr, mo + 1, 0).getDate(), start = (new Date(yr, mo, 1).getDay() + 6) % 7;
    const dateKey = (n) => `${yr}-${String(mo + 1).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
    const monthRows = rows.filter((b) => b.status !== "Cancelled" && Date.parse(b.date) < Date.parse(new Date(Date.UTC(yr, mo + 1, 1)).toISOString()) && Date.parse(b.date) + Number(b.days) * 864e5 > Date.UTC(yr, mo, 1));
    return `<div class="surface calendar-surface"><div class="workspace-heading"><h3>${E(calendarMonth.toLocaleString("en-GB", { month: "long", year: "numeric" }))}</h3><div class="buttons">${btn("‹", "calendar-step", "-1", "btn outline", 'aria-label="Previous month"')}${btn("Today", "calendar-today", "", "btn outline")}${btn("›", "calendar-step", "1", "btn outline", 'aria-label="Next month"')}</div></div><div class="calendar-grid">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((x) => `<span class="weekday">${x}</span>`).join("")}${Array.from({ length: start }, () => '<div class="calendar-blank"></div>').join("")}${Array.from({ length: days }, (_, i) => {
      const day = dateKey(i + 1), r = monthRows.filter((b) => Date.parse(b.date) <= Date.parse(day) && Date.parse(b.date) + Number(b.days) * 864e5 > Date.parse(day));
      return `<div class="calendar-day"><span>${i + 1}</span>${r.map((b) => `<button type="button" class="calendar-event ${b.status === "Confirmed" ? "confirmed" : ""}" data-act="edit-booking" data-id="${E(b.id)}" title="${E(b.id + " " + b.status)}">${E(find(b.yacht)?.vessel || "Enquiry")}</button>`).join("")}</div>`;
    }).join("")}</div><p class="small">Local schedule. Confirmed reservations block overlapping charters.</p></div><div class="surface"><h3>This month</h3>${monthRows.map((b) => `<div class="row"><span>${E(b.date)} · ${E(find(b.yacht)?.vessel || "Unassigned")} · ${E(b.status)}</span>${btn("Manage", "edit-booking", b.id, "btn outline")}</div>`).join("") || "<p>No charters scheduled.</p>"}</div>`;
  }
  const adminTabs = ["Overview", "Enquiries", "Calendar", "Fleet", "Crew & tasks", "Customers", "Support", "Content", "WhatsApp setup"];
  function admin(params) {
    let t = params.get("tab") || "Overview";
    if (!adminTabs.includes(t)) t = "Overview";
    let rows = state.bookings;
    let body = "";
    if (t === "Overview") body = `<div class="metrics">${[["Open enquiries", rows.filter((b) => b.status === "Enquiry").length], ["Quoted", rows.filter((b) => b.status === "Quoted").length], ["Confirmed charters", rows.filter((b) => b.status === "Confirmed").length], ["Confirmed value", money(rows.filter((b) => b.status === "Confirmed").reduce((s, b) => s + Number(b.quote || 0), 0))]].map(([k, v]) => `<div class="surface"><span>${k}</span><strong>${v}</strong></div>`).join("")}</div><div class="surface"><h3>Latest activity</h3>${state.activity.slice(0, 8).map((x) => `<p>${E(x.msg)}</p>`).join("") || "<p>No activity yet.</p>"}</div>`;
    if (t === "Enquiries") {
      rows = rows.filter((b) => (!adminStatus || b.status === adminStatus) && (!adminQuery || [b.id, b.name, b.region, find(b.yacht)?.vessel].join(" ").toLowerCase().includes(adminQuery.toLowerCase())));
      body = `<form id="admin-filter" class="admin-filter">${field("Search enquiries", "q", input("q", adminQuery, "search", 'placeholder="Reference, guest or yacht"'))}${field("Status", "status", select("status", [["", "All statuses"], ...stages.map((x) => [x, x])], adminStatus))}<button class="btn">Filter</button></form><div class="buttons">${a("/basket", "Create enquiry", "btn")}${btn("Export CSV", "export", "", "btn outline")}</div>${rows.length ? rows.map((b) => `<article class="surface booking"><div><div class="eyebrow">${E(b.id)} · ${E(b.status)}</div><h3>${E(b.name)} / ${E(find(b.yacht)?.vessel || "Unassigned")}</h3><p>${E(b.date)} · ${b.guests} guests · ${E(b.region)} · ${E(b.notes)}</p></div>${btn("Manage", "edit-booking", b.id)}</article>`).join("") : '<div class="surface">No enquiries yet.</div>'}`;
    }
    if (t === "Calendar") body = calendarView(rows);
    if (t === "Fleet") body = `<div class="surface"><h3>Fleet management</h3>${state.fleet.map((y) => `<div class="row"><span><strong>${E(y.vessel)}</strong><br>${E(y.name)} · ${E(y.status)} · ${money(y.rate)}</span>${btn("Edit", "edit-yacht", y.id, "btn outline")}</div>`).join("")}</div>`;
    if (t === "Crew & tasks") body = `<form id="task-form" class="surface gridform">${field("Task", "title", input("title", "", "text", 'required maxlength="120"'))}${field("Assignee (sample)", "assignee", input("assignee", "Duty crew", "text", 'required maxlength="60"'))}${field("Due", "due", input("due", "", "date", "required"))}<button class="btn">Create task</button></form>${state.tasks.map((x) => `<div class="surface row"><span>${E(x.title)} · ${E(x.assignee)} · ${E(x.due)} · ${x.done ? "Done" : "Open"}</span>${btn(x.done ? "Reopen" : "Complete", "task", x.id, "btn outline")}</div>`).join("")}`;
    if (t === "Customers") body = `<div class="surface">${rows.map((b) => `<div class="row"><span>${E(b.name)} · ${E(b.id)} · ${E(b.status)}</span></div>`).join("") || "<p>No sample customers.</p>"}</div>`;
    if (t === "Support") body = `<div class="surface">${state.tickets.map((t2) => `<div class="row"><span>${E(t2.id)} · ${E(t2.text)} · ${E(t2.status)}</span>${btn("Reply", "reply", t2.id, "btn outline")}</div>`).join("") || "<p>No requests.</p>"}</div>`;
    if (t === "Content") body = `<form id="content" class="surface gridform"><label class="field full">Hero headline<textarea name="hero" required maxlength="100">${E(state.content.hero)}</textarea></label><label class="field full">Subtitle<textarea name="sub" required maxlength="220">${E(state.content.sub)}</textarea></label><button class="btn">Save content</button></form>`;
    if (t === "WhatsApp setup") body = `<form id="wa-config" class="surface gridform">${field("Customer number", "customer", input("customer", state.wa.customer, "tel", 'pattern="[1-9][0-9]{7,14}" placeholder="International digits"'))}${field("Staff number", "staff", input("staff", state.wa.staff, "tel", 'pattern="[1-9][0-9]{7,14}"'))}<label class="check full"><input type="checkbox" required> I am authorised to use and have verified these numbers.</label><button class="btn">Save launch links</button><p class="small full">Public launch numbers only. Meta webhook and server authentication are separate.</p></form>`;
    return `<main id="main" class="wrap page admin"><div class="eyebrow">CLARITY / OPERATIONS</div><h1>${t}.</h1><p class="intro">Operations demo. Changes and sample enquiries stay in this browser.</p><div class="buttons">${a("/", "← Storefront", "btn outline")}${btn("Staff assistant", "chat", "staff")}${btn("Open WhatsApp", "wa", "staff", "btn outline")}</div><div class="workspace">${workspaceNav(adminTabs, t, "admin")}<section class="workspace-body">${body}</section></div></main>`;
  }
  function info(k) {
    if (k === "faq") return page("CHARTER INFORMATION", "Frequently asked questions.", `<div class="faq">${faq.map(([q, a2]) => `<details><summary>${q}</summary><p>${a2}</p></details>`).join("")}${ext(origin + "/faq?clientType=home", "Full official FAQ")}</div>`);
    if (k === "food") return page("ON BOARD", "The art of dining.", `<div class="editorial inner">${photo(photos.deck, "Illustrative dining deck")}<div><h2>Made for the occasion.</h2><p>Freshly prepared menus and bespoke catering, with locally sourced ingredients where possible. Availability depends on the vessel and itinerary.</p></div></div><div class="three">${[["All day", "Standard: traditional favourites (2+); Premium: beef and homemade cakes (6+); Gourmet: lobster and canapés (10)."], ["Lunch", "Traditional English, Mediterranean seafood and antipasti, Asian fusion."], ["Dinner", "Asian fusion, tapas or gourmet lobster, scallops and beef; pre-order at least seven days before. Available on selected yachts only."]].map(([h, d]) => `<div class="surface"><h3>${h}</h3><p>${d}</p></div>`).join("")}</div><div class="surface"><h3>Drinks & provisioning</h3><p>Complimentary on-board beverages; guests may bring their own. Special provisioning at cost plus 40%, as published. Breakfast and afternoon tea options are available.</p>${ext(origin + "/food-and-drink", "All menus & details")}</div>`);
    if (k === "visit") return page("DESTINATIONS", "The British coast.", `<p class="intro">Clarity lists seasonal UK charters from Brighton to Falmouth. Routes are tailored to each charter and depend on weather and availability.</p><div class="two"><div class="surface">${photo(photos.hamble, "River Hamble at sunset")}<h3>Solent & South Coast</h3><p>Southampton, River Hamble, Portsmouth, Lymington, Cowes, Yarmouth, Poole and Brighton.</p></div><div class="surface">${photo("assets/west-country.webp", "Dartmouth Harbour near Kingswear")}<h3>West Country & beyond</h3><p>Devon, Dartmouth, Cornwall and Falmouth. Longer trips to Jersey and Guernsey by arrangement.</p><p class="small">Photograph by ${ext("https://commons.wikimedia.org/wiki/File:Dartmouth_Harbour,_near_Kingswear.jpg", "Nilfanion")}, ${ext("https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0")} (resized).</p></div></div>${ext(origin + "/travel-guides", "Official travel guides")}`);
    return page("CONTACT", "Speak to Clarity.", contactContent());
  }
  function contactContent() {
    return `<div class="surface contact"><h3>Charter consultants</h3><a href="tel:+441202232104" class="price">01202 232104</a><p>Clarity Charters Ltd<br>Lytchett House, 13 Freeland Park<br>Poole BH16 6FA</p>${ext(origin + "/contact-details", "Official contact form & email")}<div class="buttons">${ext(origin + "/quotations", "Send a real enquiry to Clarity")}${a("/basket", "Request a quotation", "btn")}${btn("WhatsApp concierge", "wa", "customer", "btn outline")}${btn("Chat on this site", "chat", "customer", "btn outline")}</div></div>`;
  }
  let chatRole = "customer", messages = { customer: [["bot", "Welcome to Clarity. How may I help you plan your charter?"]], staff: [["bot", "Good day. Ask about enquiries, confirmed bookings, crew tasks or support."]] };
  let panelType = "", panelInvoker;
  function open(type, title, body) {
    if (!overlay.open) panelInvoker = document.activeElement;
    if (overlay.open) overlay.close();
    panelType = type;
    overlay.className = type;
    overlay.innerHTML = `<div class="panel-head"><h2 id="panel-title">${title}</h2>${btn("×", "close", "", "close-button", 'aria-label="Close panel"')}</div>${body}`;
    overlay.removeAttribute("aria-label");
    overlay.setAttribute("aria-labelledby", "panel-title");
    document.documentElement.classList.toggle("panel-open", ["mega", "search"].includes(type));
    document.querySelectorAll("[data-header-action]").forEach(trigger => {
      trigger.setAttribute("aria-expanded", String(trigger.dataset.headerAction === type));
    });
    if (["mega", "search"].includes(type)) {
      overlay.show();
      overlay.style.setProperty("--panel-top", Math.round(document.querySelector(headerSelector)?.getBoundingClientRect().bottom || 65) + "px");
    } else overlay.showModal();
    if (type === "search") overlay.querySelector("input")?.focus({ preventScroll: true });
  }
  function close() {
    if (!overlay.open) return;
    overlay.close();
    overlay.innerHTML = "";
    panelType = "";
    document.documentElement.classList.remove("panel-open");
    document.querySelectorAll("[data-header-action]").forEach(trigger => trigger.setAttribute("aria-expanded", "false"));
    panelInvoker?.focus({ preventScroll: true });
    panelInvoker = null;
  }
  function showMega() {
    open("mega", "Explore Clarity", `<div class="mega-grid"><div><h3>Private charters</h3>${experiences.filter((x) => x[2] === "Private").map((x) => a("/experience/" + x[0], x[1])).join("")}</div><div><h3>Corporate events</h3>${experiences.filter((x) => x[2] === "Corporate").map((x) => a("/experience/" + x[0], x[1])).join("")}</div><div><h3>Our fleet</h3>${state.fleet.filter((x) => x.status === "Fleet").map((y) => a("/product/" + y.id, E(y.name))).join("")}${a("/catalog", "View all yachts")}</div><div><h3>Concierge</h3>${a("/visit", "Destinations")}${a("/food", "Food & drink")}${a("/faq", "FAQ")}${a("/basket", "Plan a charter")}${a("/account?tab=Saved", "Saved yachts")}${a("/account", "Manage booking")}</div></div>`);
  }
  function showSearch() {
    open("search", "Find your yacht", `<form id="search-form"><div class="search-box">${ico("search")}<input name="q" type="search" aria-label="Search for a yacht or destination" placeholder="Yacht, destination or name" value="${E(searchText)}" autocomplete="off"><button class="btn">Search</button></div></form><div id="search-results" aria-live="polite"></div>`);
    liveSearch();
  }
  function liveSearch() {
    const el = overlay.querySelector("#search-results");
    if (!el) return;
    const q = searchText.trim().toLowerCase();
    el.innerHTML = q ? state.fleet.filter((y) => `${y.name} ${y.vessel} ${y.region}`.toLowerCase().includes(q)).slice(0, 8).map((y) => a("/product/" + y.id, `<span>${E(y.name)} · ${E(y.vessel)}</span><span>${money(y.rate)}</span>`, "row")).join("") || "<p>No yachts found.</p>" : '<p class="small">Try Sunseeker, Solent or Koala.</p>';
  }
  function showChat(role) {
    chatRole = role;
    open("drawer", role === "staff" ? "Team assistant" : "Private concierge", `<p class="small">Local interactive preview. No external messages; do not enter personal details.</p><div class="messages">${messages[role].map(([who, t]) => `<div class="message ${who === "you" ? "mine" : ""}">${E(t)}</div>`).join("")}</div><div class="buttons quick">${(role === "staff" ? ["Enquiries", "Schedule", "Tasks", "Support"] : ["Fleet", "Prices", "Availability", "Weather", "Human"]).map((t) => btn(t, "ask", t, "btn outline")).join("")}</div><form id="chat-form" class="chat-form"><input name="q" maxlength="250" required aria-label="Message" placeholder="Ask the ${role === "staff" ? "team assistant" : "concierge"}"><button class="btn">Send</button></form>`);
    let m = overlay.querySelector(".messages");
    m.scrollTop = m.scrollHeight;
  }
  function reply(role, q) {
    let t = q.toLowerCase();
    if (role === "staff") {
      if (/task|crew/.test(t)) return `${state.tasks.filter((x) => !x.done).length} open crew tasks. ${state.tasks.filter((x) => !x.done).slice(0, 4).map((x) => x.title + " — " + x.assignee).join("; ")}`;
      if (/support|ticket/.test(t)) return `${state.tickets.filter((x) => x.status === "Open").length} open support requests.`;
      if (/schedule|calendar|confirmed/.test(t)) return `${state.bookings.filter((x) => x.status === "Confirmed").length} confirmed sample charters. ${state.bookings.filter((x) => x.status === "Confirmed").map((b) => b.date + " " + (find(b.yacht)?.vessel || "Bespoke")).join("; ")}`;
      return `${state.bookings.filter((b) => b.status === "Enquiry").length} new enquiries, ${state.bookings.filter((b) => b.status === "Quoted").length} quoted, ${state.bookings.filter((b) => b.status === "Confirmed").length} confirmed. Open the operations workspace for details.`;
    }
    if (/human|person|staff|support/.test(t)) {
      let id = "SUP-" + Date.now().toString(36).toUpperCase();
      state.tickets.push({ id, text: "Concierge handoff requested", status: "Open" });
      log("Support request " + id);
      return `I have created sample request ${id}. A charter consultant can follow up in the workspace.`;
    }
    if (/weather/.test(t)) return faq[4][1];
    if (/availab|book|date/.test(t)) return "We can prepare a bespoke enquiry, but live yacht availability must be confirmed by a consultant. Open Plan your charter to select a date and party size.";
    if (/price|cost|rate/.test(t)) return "Published core fleet rates start at £1,450 per day. Your final price depends on yacht, itinerary and requirements.";
    let match = state.fleet.filter((y) => y.status !== "Unavailable" && `${y.name} ${y.vessel} ${y.region}`.toLowerCase().includes(t));
    if (match.length) return match.slice(0, 4).map((y) => `${y.vessel} — ${y.name}, ${y.guests} guests, from ${money(y.rate)}/day.`).join("\n");
    if (/fleet|yacht|boat/.test(t)) return state.fleet.filter((y) => y.status === "Fleet").map((y) => `${y.vessel}: ${money(y.rate)} / day, ${y.guests} guests`).join("\n");
    if (/food|cater|drink/.test(t)) return "Bespoke catering is available, with breakfast, lunch, dinner and afternoon tea options. Confirm menu and dietary requirements with your consultant.";
    return "I can help with yacht selection, indicative rates, dates, catering or a consultant handoff. Which would you like?";
  }
  function ask(q) {
    q = String(q).trim();
    if (!q) return;
    messages[chatRole].push(["you", q], ["bot", reply(chatRole, q)]);
    messages[chatRole] = messages[chatRole].slice(-40);
    showChat(chatRole);
    overlay.querySelector("#chat-form input")?.focus({ preventScroll: true });
  }
  function wa(role) {
    let n = String(state.wa[role] || "");
    if (/^[1-9]\d{7,14}$/.test(n)) {
      window.open("https://wa.me/" + n + "?text=" + encodeURIComponent(role === "staff" ? "Hello, team assistant." : "Hello, I am interested in a charter."), "_blank", "noopener,noreferrer");
    } else showChat(role);
  }
  function editBooking(id) {
    const b = state.bookings.find((b2) => b2.id === id);
    if (!b) return;
    open("drawer", "Manage " + E(b.id), `<form id="edit-booking" class="gridform"><input type="hidden" name="id" value="${E(b.id)}">${field("Yacht", "yacht", select("yacht", [["", "Unassigned"], ...state.fleet.filter((y) => y.status !== "Unavailable").map((y) => [y.id, y.vessel])], b.yacht))}${field("Date", "date", input("date", b.date, "date", "required"))}${field("Guests", "guests", input("guests", b.guests, "number", 'min="1" max="40" required'))}${field("Duration (days)", "days", input("days", b.days, "number", 'min="1" max="14" required'))}${field("Status", "status", select("status", stages.map((x) => [x, x]), b.status))}${field("Quoted total (£)", "quote", input("quote", b.quote || 0, "number", 'min="0" required'))}<label class="field full">Itinerary<textarea name="itinerary" rows="4">${E(b.itinerary || "")}</textarea></label><button class="btn full">Save booking</button></form>`);
  }
  function editYacht(id) {
    const y = find(id);
    if (!y) return;
    open("drawer", "Edit " + E(y.vessel), `<form id="edit-yacht" class="gridform"><input type="hidden" name="id" value="${E(id)}">${field("Model", "name", input("name", y.name, "text", "required"))}${field("Vessel", "vessel", input("vessel", y.vessel, "text", "required"))}${field("Daily rate", "rate", input("rate", y.rate, "number", 'min="0" required'))}${field("Capacity", "guests", input("guests", y.guests, "number", 'min="1" max="100" required'))}${field("Region", "region", input("region", y.region, "text", "required"))}${field("Status", "status", select("status", ["Fleet", "Agency", "Unavailable"].map((x) => [x, x]), y.status))}<label class="field full">Specification<textarea name="spec">${E(y.spec)}</textarea></label><button class="btn full">Save yacht</button></form>`);
  }
  function overlap(b) {
    if (!b.yacht || b.status !== "Confirmed") return false;
    let from = Date.parse(b.date), end = from + b.days * 864e5;
    return state.bookings.some((x) => x.id !== b.id && x.yacht === b.yacht && x.status === "Confirmed" && Date.parse(x.date) < end && Date.parse(x.date) + x.days * 864e5 > from);
  }
  function validate(b) {
    if (!Number.isInteger(Number(b.guests)) || Number(b.guests) < 1 || Number(b.guests) > 40 || !Number.isInteger(Number(b.days)) || Number(b.days) < 1 || Number(b.days) > 14 || !Number.isFinite(Date.parse(b.date))) return "Enter a valid date, guest count and duration.";
    const y = find(b.yacht);
    if (b.yacht && (!y || y.status === "Unavailable" || b.guests > y.guests)) return "Select a vessel with sufficient guest capacity.";
    if (b.status === "Confirmed" && (!y || !Number.isFinite(b.quote) || b.quote <= 0)) return "Confirm a yacht and a positive quotation first.";
    if (b.status === "Quoted" && (!Number.isFinite(b.quote) || b.quote <= 0)) return "A quotation must have a positive total.";
    if (overlap(b)) return "This yacht already has a confirmed overlapping charter.";
    return "";
  }
  const pageTitles = { catalog: "The fleet", community: "Experiences", visit: "Destinations", food: "On-board dining", faq: "FAQs", contact: "Contact", basket: "Plan a charter", checkout: "Plan a charter", wishlist: "Saved yachts", account: "My charter", admin: "Operations demo" };
  function render({ routeChange = false } = {}) {
    const raw = /^#!\//.test(location.hash) ? location.hash.slice(2) : "/";
    const [path, query = ""] = raw.split("?");
    const [, key, id] = path.split("/");
    const params = new URLSearchParams(query);
    let body = key === "catalog" ? catalog() : key === "product" ? product(id) : key === "community" ? expPage("") : key === "experience" ? expPage(id) : key === "basket" || key === "checkout" ? quote(params) : key === "wishlist" ? page("YOUR SHORTLIST", "Saved yachts.", state.saved.length ? yachtGrid(state.fleet.filter((y) => state.saved.includes(y.id))) : a("/catalog", "Discover the fleet", "btn")) : key === "account" ? account(params) : key === "admin" ? admin(params) : ["visit", "food", "faq", "contact"].includes(key) ? info(key) : home();
    app.innerHTML = body + footer();
    const pageTitle = key === "product" ? find(id)?.vessel : key === "experience" ? experiences.find((x) => x[0] === id)?.[1] : pageTitles[key];
    document.title = pageTitle ? pageTitle + " | Clarity Yacht Charter" : "Clarity Yachts | The sea. Entirely yours.";
    document.documentElement.classList.toggle("home", !key);
    window.dispatchEvent(new CustomEvent("mw-basket", { detail: state.bookings.filter((b) => ["Enquiry", "Quoted"].includes(b.status)).length }));
    const main = app.querySelector("#main");
    main?.setAttribute("tabindex", "-1");
    window.dispatchEvent(new CustomEvent("clarity:route", { detail: { key, id, path } }));
    if (routeChange) {
      window.scrollTo({top:0, behavior:"instant"});
      main?.focus({ preventScroll: true });
    }
    if (key === "basket" || key === "checkout") estimate();
  }
  function estimate() {
    const form = document.querySelector("#quote-form");
    if (!form) return;
    const data = new FormData(form);
    const yacht = find(data.get("yacht"));
    const days = Number(data.get("days"));
    const validDays = Number.isInteger(days) && days >= 1 && days <= 14;
    const estimate = document.querySelector("#estimate");
    const note = document.querySelector("#estimate-note");
    if (!yacht || !validDays) {
      estimate.textContent = "On request";
      note.textContent = yacht ? "Enter a duration from 1 to 14 days." : "Select a yacht to see its published base rate.";
      return;
    }
    estimate.textContent = money(yacht.rate * days);
    note.textContent = `${money(yacht.rate)} × ${days} ${days === 1 ? "day" : "days"}. Confirm catering, itinerary and availability with Clarity.`;
  }
  function formError(form, message) {
    let alert = form.querySelector(".form-error");
    if (!alert) {
      alert = document.createElement("p");
      alert.className = "form-error full";
      alert.setAttribute("role", "alert");
      form.querySelector('button:not([type]), button[type="submit"]')?.before(alert);
    }
    alert.textContent = message;
    alert.hidden = !message;
  }
  function setScene(i) {
    heroIndex = (Number(i) + scenePhotos.length) % scenePhotos.length;
    document.querySelectorAll(".scene").forEach((scene, index) => {
      const active = index === heroIndex;
      scene.classList.toggle("active", active);
      scene.setAttribute("aria-hidden", String(!active));
    });
    document.querySelectorAll(".scene-button").forEach((n, j) => {
      const active = j === heroIndex;
      n.classList.toggle("active", active);
      n.setAttribute("aria-pressed", String(active));
    });
    let l = document.querySelector("#scene-label");
    if (l) l.textContent = window.ClarityHome.scenes?.[heroIndex]?.title || sceneLabels[heroIndex];
  }
  window.addEventListener("mw-action", (e) => {
    let k = e.detail;
    if (["mega", "search"].includes(k) && panelType === k) {
      close();
      return;
    }
    if (k === "mega") showMega();
    if (k === "search") showSearch();
    if (k === "contact") open("drawer", "Your concierge", contactContent());
    if (k === "cart") go("/basket");
    if (k === "account") open("drawer", "Choose your experience", roles());
  });
  window.addEventListener("mw-shell-ready", () => window.dispatchEvent(new CustomEvent("mw-basket", { detail: state.bookings.filter((b) => ["Enquiry", "Quoted"].includes(b.status)).length })));
  window.addEventListener("hashchange", () => {
    if (location.hash && !location.hash.startsWith("#!/")) return;
    close();
    render({ routeChange: true });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.open) {
      e.preventDefault();
      close();
    }
  });
  overlay.addEventListener("click", event => {
    if (event.target !== overlay || panelType !== "drawer") return;
    const { left, top, right, bottom } = overlay.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) close();
  });
  overlay.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });
  document.addEventListener("click", (e) => {
    const routeLink = e.target.closest('a[href^="#!/"]');
    if (!e.defaultPrevented && routeLink?.hash === location.hash && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      close();
      render({ routeChange: true });
      return;
    }
    if (overlay.open && ["mega", "search"].includes(panelType) && !overlay.contains(e.target) && !e.target.closest(headerSelector)) close();
    let link = e.target.closest('a[href^="#!"]');
    if (link && overlay.contains(link)) close();
    let b = e.target.closest("[data-act]");
    if (!b) return;
    let k = b.dataset.act, id = b.dataset.id;
    if (k === "close") close();
    if (k === "scroll") {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }
    if (k === "scene") setScene(id);
    if (k === "pause") {
      paused = !paused;
      b.setAttribute("aria-pressed", String(paused));
      b.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      const label = b.querySelector("[data-pause-label]");
      if (label) label.textContent = paused ? "Play" : "Pause";
      else b.textContent = paused ? "▶" : "Ⅱ";
    }
    if (k === "save") {
      state.saved = state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id];
      save();
      const y = scrollY;
      render();
      app.querySelector('[data-act="save"][data-id="' + CSS.escape(id) + '"]')?.focus({ preventScroll: true });
      window.scrollTo({top:y, behavior:"instant"});
      toast(state.saved.includes(id) ? "Yacht saved" : "Yacht removed");
    }
    if (k === "gallery") {
      const main = document.querySelector("#gallery-main");
      const alt = b.dataset.galleryAlt || "Selected yacht photograph";
      main.innerHTML = photo(id, alt, "", "eager");
      document.querySelectorAll(".thumb").forEach((n) => {
        const active = n === b;
        n.classList.toggle("active", active);
        n.setAttribute("aria-pressed", String(active));
      });
    }
    if (k === "reset-filter") {
      filter = { q: "", region: "", guests: "", status: "", sort: "featured" };
      render();
    }
    if (k === "chat") showChat(id === "staff" ? "staff" : "customer");
    if (k === "wa") wa(id === "staff" ? "staff" : "customer");
    if (k === "ask") ask(id);
    if (k === "calendar-step") {
      calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + Number(id), 1);
      render();
    }
    if (k === "calendar-today") {
      calendarMonth = new Date((new Date()).getFullYear(), (new Date()).getMonth(), 1);
      render();
    }
    if (k === "edit-booking") editBooking(id);
    if (k === "edit-yacht") editYacht(id);
    if (k === "booking") {
      let b2 = state.bookings.find((x) => x.id === id);
      if (b2) open("drawer", "Charter " + E(id), `<p>${E(b2.status)} · ${E(b2.date)} · ${E(b2.region)} · ${b2.guests} guests</p><p>${E(b2.itinerary || "Itinerary to be arranged.")}</p><p>${E(b2.notes || "")}</p><p>${b2.quote ? money(b2.quote) : "Quote pending"}</p><p class="small">No real payment is processed. ${ext(origin + "/payments", "Official payment portal")}</p>`);
    }
    if (k === "accept") {
      let b2 = state.bookings.find((x) => x.id === id);
      if (b2) {
        let proposed = { ...b2, status: "Confirmed" };
        let err = validate(proposed);
        if (err) {
          toast(err);
          return;
        }
        Object.assign(b2, proposed);
        log("Sample quotation accepted: " + id);
        render();
        toast("Sample charter confirmed");
      }
    }
    if (k === "change") {
      open("drawer", "Request a change", `<form id="change-form"><input type="hidden" name="id" value="${E(id)}"><label class="field">Requested change<textarea required name="text" maxlength="500"></textarea></label><button class="btn">Send request</button></form>`);
    }
    if (k === "reply") {
      open("drawer", "Support response", `<form id="reply-form"><input type="hidden" name="id" value="${E(id)}"><label class="field">Reply<textarea required name="text" maxlength="500"></textarea></label><button class="btn">Save response</button></form>`);
    }
    if (k === "task") {
      let t = state.tasks.find((x) => x.id === id);
      if (t) {
        t.done = !t.done;
        log("Task updated: " + t.title);
        render();
      }
    }
    if (k === "export") {
      const csvCell = (value) => {
        const text = String(value);
        const safe = /^[=+@\-\t\r]/.test(text) ? "'" + text : text;
        return '"' + safe.replace(/"/g, '""') + '"';
      };
      let lines = [["Reference", "Yacht", "Date", "Guests", "Status", "Quote"], ...state.bookings.map((b2) => [b2.id, find(b2.yacht)?.vessel || "", b2.date, b2.guests, b2.status, b2.quote || 0])].map((r) => r.map(csvCell).join(",")).join("\n");
      let u = URL.createObjectURL(new Blob([lines], { type: "text/csv" })), l = document.createElement("a");
      l.href = u;
      l.download = "clarity-enquiries.csv";
      l.click();
      setTimeout(() => URL.revokeObjectURL(u), 1e3);
    }
  });
  document.addEventListener("input", (e) => {
    const error = e.target.form?.querySelector(".form-error");
    if (error) error.hidden = true;
    if (e.target.closest("#quote-form")) estimate();
    if (e.target.closest("#search-form")) {
      searchText = e.target.value;
      liveSearch();
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.closest("#quote-form")) estimate();
    if (e.target.dataset.workspace) go("/" + e.target.dataset.workspace + "?tab=" + encodeURIComponent(e.target.value));
  });
  document.addEventListener("submit", (e) => {
    let f = e.target, formId = f.getAttribute("id");
    if (!formId) return;
    e.preventDefault();
    let d = Object.fromEntries(new FormData(f));
    if (formId === "admin-filter") {
      adminQuery = d.q;
      adminStatus = d.status;
      render();
      return;
    }
    if (formId === "support-new") {
      state.tickets.push({ id: "SUP-" + Date.now().toString(36).toUpperCase(), text: d.text, status: "Open" });
      log("New concierge request");
      render();
      toast("Request saved locally");
      return;
    }
    if (formId === "filters") {
      filter = d;
      render();
      return;
    }
    if (formId === "search-form") {
      filter = { q: d.q, region: "", guests: "", status: "", sort: "featured" };
      go("/catalog");
      return;
    }
    if (formId === "quote-form") {
      let b = { ...d, id: "CY-" + Date.now().toString(36).toUpperCase(), guests: Number(d.guests), days: Number(d.days), status: "Enquiry", quote: 0, itinerary: "" };
      if (b.date < todayKey()) {
        formError(f, "Choose today or a later date.");
        return;
      }
      let err = validate(b);
      if (err) {
        formError(f, err);
        return;
      }
      state.bookings.unshift(b);
      log("New enquiry " + b.id);
      go("/account");
      toast("Sample enquiry created");
      return;
    }
    if (formId === "edit-booking") {
      const b = state.bookings.find((x) => x.id === d.id);
      if (!b) return;
      const proposed = { ...b, ...d, guests: Number(d.guests), days: Number(d.days), quote: Number(d.quote) };
      let err = validate(proposed);
      if (err) {
        formError(f, err);
        return;
      }
      Object.assign(b, proposed);
      log("Booking updated " + b.id);
    }
    if (formId === "edit-yacht") {
      const y = find(d.id);
      if (!y) return;
      const guests = Number(d.guests);
      const conflict = state.bookings.find(booking => booking.yacht === y.id && booking.status === "Confirmed" && (d.status === "Unavailable" || booking.guests > guests));
      if (conflict) {
        formError(f, `Update confirmed charter ${conflict.id} before changing this yacht’s capacity or status.`);
        return;
      }
      Object.assign(y, d, { rate: Number(d.rate), guests });
      log("Fleet record updated " + y.vessel);
    }
    if (formId === "task-form") {
      state.tasks.push({ ...d, id: "TASK-" + Date.now(), done: false });
      log("New crew task " + d.title);
    }
    if (formId === "content") {
      state.content = d;
      log("Storefront content updated");
    }
    if (formId === "preferences") {
      state.prefs = d;
      save();
    }
    if (formId === "wa-config") {
      state.wa = { customer: d.customer, staff: d.staff };
      save();
    }
    if (formId === "chat-form") {
      ask(d.q);
      return;
    }
    if (formId === "change-form") {
      state.tickets.push({ id: "SUP-" + Date.now().toString(36).toUpperCase(), text: d.id + ": " + d.text, status: "Open" });
      log("Charter change requested " + d.id);
    }
    if (formId === "reply-form") {
      let t = state.tickets.find((x) => x.id === d.id);
      if (t) {
        t.reply = d.text;
        t.status = "Answered";
        log("Support request answered " + d.id);
      }
    }
    close();
    render();
    toast("Saved locally");
  });
  document.addEventListener("error", (e) => {
    if (e.target.tagName === "IMG") {
      const fallback = e.target.dataset.imageFallback;
      if (fallback) {
        delete e.target.dataset.imageFallback;
        e.target.src = fallback;
        return;
      }
      e.target.classList.add("failed");
      e.target.closest(".media")?.classList.add("failed-media");
      if (e.target.classList.contains("scene") && e.target.classList.contains("active")) {
        const scenes = [...document.querySelectorAll(".scene")];
        const next = scenes.findIndex((n) => n.naturalWidth > 0);
        if (next >= 0) setScene(next);
      }
    }
  }, true);
  document.addEventListener("load", (e) => {
    if (e.target.tagName === "IMG") {
      e.target.classList.remove("failed");
      e.target.closest(".media")?.classList.remove("failed-media");
    }
  }, true);
  setInterval(() => {
    if (!paused && !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let imgs = [...document.querySelectorAll(".scene")];
      for (let n = 1; n <= imgs.length; n++) {
        let i = (heroIndex + n) % imgs.length;
        if (imgs[i]?.naturalWidth) {
          setScene(i);
          break;
        }
      }
    }
  }, 8500);
  render();
})();
