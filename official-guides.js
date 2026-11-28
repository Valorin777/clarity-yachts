(() => {
  const origin = "https://www.clarityyachts.com";
  const local = "assets/official-guides/";
  const paths = {
    home: "/",
    contact: "/contact-details",
    quote: "/quotations",
    booking: "/payments",
    payment: "/payments?clientType=general&clickType=pay",
    terms: "/popups/terms-and-conditions.php",
    privacy: "/popups/privacy-policy-1.php",
    sitemap: "/popups/sitemap.php",
    travel: "/travel-guides",
    about: "/about-clarity?clientType=general",
    story: "/all-at-sea-itv.php",
    faq: "/faq?clientType=home",
    newsletter: "/#newsSignup",
    fleet: "/yacht-fleet",
    food: "/food-and-drink",
    private: "/private-charter",
    corporate: "/corporate-events",
  };
  const links = {
    ...Object.fromEntries(Object.entries(paths).map(([key, value]) => [key, origin + value])),
    privacyParts: [1, 2, 3].map((part) => origin + "/popups/privacy-policy-" + part + ".php"),
    video: "https://www.youtube.com/watch?v=YyO_i7umQFo",
    companyRegistry: "https://find-and-update.company-information.service.gov.uk/company/05248087",
  };
  const photo = (src, alt, path) => ({ src, alt, source: origin + path });
  const image = (name, alt, path) => photo(local + name, alt, path);
  const brighton = photo("assets/coast.webp", "The wake of a yacht departing Brighton", "/images2014/galleries/departing-brighton.jpg");
  const hamble = photo("assets/hamble.webp", "Sunset over boats moored on the River Hamble", "/images2014/galleries/hamble-at-sunset.jpg");
  const aboutPhoto = image("about-clarity.webp", "Clarity Motor Yacht Charter branding on a crew jacket", "/images-2/about-us.jpg");
  const charter = (path) => origin + "/private-charter/" + path;
  const departurePorts = [
    ["Brighton", "Sussex"],
    ["Chichester", "Sussex"],
    ["Portsmouth", "Solent"],
    ["Southampton", "Solent"],
    ["Poole", "Dorset"],
    ["Torquay", "West Country"],
    ["Dartmouth", "West Country"],
    ["Cowes", "Solent"],
    ["Plymouth", "West Country"],
    ["Eastbourne", "Sussex"],
    ["Lymington", "Solent"],
    ["Yarmouth", "Solent"],
    ["Weymouth", "Dorset"],
    ["Falmouth", "West Country"],
    ["Littlehampton", "Sussex"],
    ["Fowey", "West Country"],
    ["Salcombe", "West Country"],
  ].map(([name, region]) => ({ name, region }));
  const locations = (region) => departurePorts.filter((port) => port.region === region).map((port) => port.name);

  const destinations = [
    {
      id: "solent",
      title: "The Solent & Isle of Wight",
      summary: "Choose a departure on either shore of the Solent and plan a day on the water around Cowes, or stay overnight in one of the harbours.",
      locations: locations("Solent"),
      sections: [
        { title: "Along the Solent", paragraphs: ["Clarity lists Southampton, Portsmouth, Lymington, Cowes and Yarmouth among its preferred departure points. Cowes is also suggested as a stop on a private day charter."] },
        { title: "Overnight stays", paragraphs: ["Clarity lists Cowes, Portsmouth and Southampton as example overnight stops for smaller motor yachts. Discuss overnight berth and crew arrangements with the charter team."] },
      ],
      gallery: [hamble],
      source: charter("short-breaks"),
    },
    {
      id: "sussex",
      title: "The Sussex coast",
      summary: "Plan a departure from one of four Sussex ports, including Brighton, where Clarity photographed one of its charters getting under way.",
      locations: locations("Sussex"),
      sections: [
        { title: "Departure options", paragraphs: ["The quotation form lists Brighton, Chichester, Eastbourne and Littlehampton. The crew can help choose a point of embarkation for the vessel and route you want."] },
      ],
      gallery: [brighton],
      source: links.quote,
    },
    {
      id: "dorset",
      title: "The Dorset coast",
      summary: "Poole and Weymouth are listed as both preferred departure points and possible overnight stops for smaller motor yachts.",
      locations: locations("Dorset"),
      sections: [
        { title: "Overnight in harbour", paragraphs: ["Clarity gives Poole and Weymouth as examples when describing coastal short breaks, with crew accommodation ashore for yachts without dedicated crew berths."] },
      ],
      gallery: [],
      source: charter("short-breaks"),
    },
    {
      id: "west-country",
      title: "Devon & Cornwall",
      summary: "Choose from six Devon and Cornwall departure ports, including Dartmouth for a day charter and Torquay as a possible overnight stop.",
      locations: locations("West Country"),
      sections: [
        { title: "Devon", paragraphs: ["Torquay, Dartmouth, Salcombe and Plymouth are listed on the quotation form. Clarity suggests Dartmouth as a port of call for a private day out and Torquay as an overnight option."] },
        { title: "Cornwall", paragraphs: ["The quote form includes Fowey and Falmouth. Clarity describes its south coast charter season as running from April to October."] },
      ],
      gallery: [],
      source: charter("days-out"),
    },
    {
      id: "channel",
      title: "The Channel Islands & northern France",
      summary: "Clarity suggests longer itineraries to Jersey, Guernsey and the north coast of France on larger motor yachts.",
      locations: ["Jersey", "Guernsey", "Northern France"],
      sections: [
        { title: "Cross-Channel charters", paragraphs: ["The published short-break guide describes yachts of 50 ft and above for longer crossings, with crew accommodation on many of those vessels. Ask the charter team about routing and conditions for a proposed trip."] },
      ],
      gallery: [],
      source: charter("short-breaks"),
    },
    {
      id: "farther-afield",
      title: "The Mediterranean & Caribbean",
      summary: "The Clarity yacht agency describes finding boats for longer charter holidays in the Mediterranean and Caribbean.",
      locations: ["Mediterranean", "Caribbean"],
      sections: [
        { title: "Extended charters", paragraphs: ["Agency charters are individually arranged. The published short-break guide lists fuel, marina charges, catering and drinks as items that may be charged separately on extended trips."] },
      ],
      gallery: [],
      source: charter("short-breaks"),
    },
  ];

  const homeGallery = [
    photo("assets/hero-clarity.webp", "A Clarity motor yacht under way", "/images2014/rotator/im1.jpg"),
    image("corporate-charter.webp", "A group preparing to board a yacht at a Clarity event", "/images2014/rotator/im2.jpg"),
    image("private-charter.webp", "Guests on the aft deck during a private charter", "/images2014/rotator/im3.jpg"),
    photo("assets/hero-dining.webp", "A buffet laid out on board a Clarity yacht", "/images2014/rotator/im4.jpg"),
    image("crew.webp", "Two people in crew uniform alongside High Energy", "/images2014/rotator/im5.jpg"),
  ];

  window.ClarityOfficialGuides = {
    brand: {
      logo: local + "clarity-header-logo.png",
      lightLogo: local + "clarity-header-logo.png",
      footerLogo: local + "clarity-footer-logo.jpg",
      wordmark: local + "clarity-wordmark.jpg",
      paymentMarks: local + "clarity-payment-marks.png",
      width: 190,
      height: 80,
      alt: "Clarity Motor Yacht Charter",
      source: origin + "/images2014/header-logo.png",
      lightSource: origin + "/images2014/header-logo.png",
      footerSource: origin + "/images2014/clarity-motor-yacht-charter-logo.jpg",
      wordmarkSource: origin + "/images/logo_just_clarity_black-2.jpg",
      paymentSource: origin + "/images2014/credit-card-icons.png",
    },
    contacts: {
      name: "Clarity Charters Ltd",
      companyNumber: "05248087",
      phone: "01202 232104",
      internationalPhone: "+44 1202 232104",
      tel: "tel:+441202232104",
      email: "info@clarityyachts.com",
      address: ["Lytchett House", "13 Freeland Park", "Lytchett Matravers", "Poole", "BH16 6FA", "England"],
      coordinates: { lat: 50.733774, lng: -2.065544 },
      map: "https://www.google.com/maps/search/?api=1&query=50.733774,-2.065544",
      quoteResponse: "Clarity aims to reply to quotation requests within an hour during its normal office hours.",
      contactResponse: "Clarity’s published FAQ gives a response time of within 24 hours for general enquiries.",
      suppliers: "For suppliers and service providers, Clarity requests contact by email.",
      source: links.contact,
      registry: links.companyRegistry,
    },
    links,
    about: {
      title: "About Clarity",
      summary: "A family-owned charter business founded around a sailing yacht in Southampton in 1996. The team now specialises in motor yacht charters and events.",
      sections: [
        { title: "From sail to motor yacht", paragraphs: ["Clarity began chartering in Southampton in 1996. In 2004 the business sold its sailing operation and shifted its focus to motor yachts and events. Clarity Charters Limited was incorporated on 1 October 2004."] },
        { title: "Private trips and corporate events", paragraphs: ["The fleet serves private parties and corporate groups. Clarity describes operating from ports along the south coast of England and arranging some longer itineraries through its agency."] },
      ],
      gallery: [aboutPhoto],
      source: links.about,
    },
    story: {
      title: "Clarity on ITV’s All at Sea",
      summary: "Clarity documented three of its yachts in the ITV series and the routes they sailed during filming.",
      sections: [
        { title: "Palema", paragraphs: ["The Sunseeker Manhattan 50 appeared in episode three, travelling from Brighton to central London. The article gives her then-home berth as Universal Marina on the River Hamble."] },
        { title: "Bare Necessities", paragraphs: ["The Oyster 82 sailed from Weymouth to Portsmouth in episode two. The article lists Lymington as her home berth at the time."] },
        { title: "Wando Lady", paragraphs: ["The American-built 1965 yacht appeared in episode one. The article records a base in Falmouth, with the Channel Islands, Brittany and the Isles of Scilly within her cruising range at the time."] },
        { title: "Historical rates from the article", paragraphs: ["These prices refer to the 2011 charter season."], items: ["Palema: £2,250–£2,950 per day including VAT, with catering quoted at £25–£125 per person.", "Bare Necessities: £4,500 for 12 guests or £6,500 for 18 guests, plus VAT. The article included catering and drinks in its published package.", "Wando Lady: £2,250 per day for 12 guests plus VAT, with catering quoted at £25–£75 per person."] },
      ],
      gallery: [
        image("itv-all-at-sea.webp", "Boats and crew during filming for ITV’s All at Sea", "/images-2/all-at-sea-itv.jpg"),
        photo("assets/official-fleet/palema-01.webp", "Palema from Clarity’s Sunseeker Manhattan 50 photo gallery", "/images/yachts/sun-man-50-1-large.jpg"),
        image("itv-bare-necessities.webp", "Bare Necessities under sail in the All at Sea feature", "/images-2/bare-neccessities-yacht.jpg"),
        image("itv-wando-lady.webp", "Wando Lady on the water at dusk", "/images-2/wando-lady.jpg"),
      ],
      source: links.story,
    },
    travel: {
      title: "Travel guides",
      summary: "Clarity’s travel guide page currently offers a sample video while its guide section is being prepared. Departure points are listed in the official quotation form.",
      video: links.video,
      source: links.travel,
    },
    destinations,
    departurePorts,
    homeGallery,
    resources: [
      { title: "Official contact form", url: links.contact },
      { title: "Bespoke quotations", url: links.quote },
      { title: "Manage an existing booking", url: links.booking },
      { title: "Make a payment with Clarity", url: links.payment },
      { title: "Official FAQs", url: links.faq },
      { title: "Clarity newsletter signup", url: links.newsletter },
      { title: "Original site map", url: links.sitemap },
      { title: "Website terms and conditions", url: links.terms },
      ...links.privacyParts.map((url, index) => ({ title: "Clarity privacy policy · " + (index + 1), url })),
      { title: "Companies House registration", url: links.companyRegistry },
    ],
    archive: {
      gallery: [
        image("legacy-contact.webp", "Clarity’s former contact-page photograph of Solent Business Park", "/images-2/contact-us.jpg"),
      ],
      policyNote: "Clarity’s older policy pages show a Fareham address. Its contact page and Companies House give the Poole address shown here.",
    },
  };
})();
