(() => {
  const destinations = {
    leh: {
      name: 'Leh',
      tagline: 'High roads & wide skies',
      image: 'media/destination-leh.webp',
      imageAlt: 'A river winding through the mountain landscape around Leh',
      location: 'Ladakh, northern India',
      knownFor: 'High-altitude desert, monasteries, mountain passes, and stark Himalayan landscapes.',
      description: 'Leh is a high-altitude base for exploring Ladakh, where old town lanes and monasteries sit between vast, rugged mountain ranges. Give yourself time to adjust to the altitude before planning long drives or strenuous outings.',
      access: [
        { mode: 'By road', summary: 'Reach Leh by the Srinagar–Kargil or Manali–Leh highway. Both are long mountain drives; opening dates and conditions vary each year.' },
        { mode: 'By air', summary: 'Kushok Bakula Rimpochee Airport serves Leh. Flights are weather-sensitive, so leave room in your itinerary for delays.' },
        { mode: 'By train', summary: 'There is no rail service to Leh. Jammu Tawi or Chandigarh are common railheads, followed by a lengthy onward road journey.' }
      ],
      route: 'The two main approaches are Srinagar → Kargil → Leh and Manali → Leh. Local trips to Nubra Valley and Pangong Tso use high mountain roads and can require permits. Check road openings, permits, and fuel stops before departure.',
      connectivity: 'Leh is the main road hub for Ladakh. Srinagar and Manali connect to the region by seasonal highways; local taxis and shared vehicles serve popular valleys, but services are limited outside town.',
      hubs: ['Srinagar and Kargil', 'Manali and Keylong', 'Nubra Valley and Pangong Tso'],
      season: 'June to September is generally the easiest window for road travel and milder daytime weather. Shoulder-season conditions can bring cold, snow, or road closures; confirm access before travelling.',
      budgetBasis: 'Indicative on-ground estimate for 6–7 days, including basic stay, meals, and local transport; excludes flights and travel to Leh.',
      soloBudget: '₹35,000–₹60,000',
      coupleBudget: '₹60,000–₹1,00,000 for two',
      budgetNote: 'Private taxis and flights can raise the total considerably; shared transport and guesthouses help keep costs down.',
      precautions: [
        'Leh is at high altitude. Plan a quiet first day or two to acclimatize, avoid rushing to higher passes, and discuss altitude risks with a clinician before travel.',
        'Carry any personal medicines and a small first-aid kit. Seek medical help promptly if you feel seriously unwell; do not try to push through worsening symptoms.',
        'Fuel, ATMs, and mobile coverage are limited on remote routes. Carry some cash, download offline maps, and keep a buffer day for weather or road delays.'
      ]
    },
    pangi: {
      name: 'Pangi',
      tagline: 'Winding roads, quiet valleys',
      image: 'media/destination-pangi.webp',
      imageAlt: 'Snowy peaks above a green mountain valley in Pangi',
      location: 'Chamba district, Himachal Pradesh',
      knownFor: 'Remote Himalayan villages, dramatic gorges, and challenging high-mountain roads.',
      description: 'Pangi Valley is a remote corner of Himachal Pradesh centred around Killar. The journey is part of the experience: roads are rugged, services are sparse, and plans need to stay flexible.',
      access: [
        { mode: 'By road', summary: 'The route from Chamba over Sach Pass is seasonal. Another approach runs via Keylong, Tandi, and Udaipur; check the exact road status before setting out.' },
        { mode: 'By air', summary: 'There is no airport in the valley. Kangra or Pathankot can be used as approach points, with a long onward journey by road.' },
        { mode: 'By train', summary: 'Pathankot is a practical major railhead. Continue by road toward Chamba or take a longer route via the Lahaul side.' }
      ],
      route: 'Common approaches are Chamba → Sach Pass → Killar in the open season, or Keylong → Tandi → Udaipur → Killar. These are remote mountain routes, not quick transfers; closures and travel times can change without much notice.',
      connectivity: 'Killar is linked by mountain roads to Chamba and, via Udaipur, to the Lahaul side. Public transport is limited and mobile coverage can be patchy, especially between settlements.',
      hubs: ['Chamba and Pathankot', 'Keylong and Udaipur', 'Killar and nearby Pangi villages'],
      season: 'Late June to September is usually the most practical period, subject to pass and road openings. Sach Pass may be closed by snow outside the summer window, and monsoon weather can trigger landslides.',
      budgetBasis: 'Indicative on-ground estimate for 5–7 days, including basic stay, meals, and local transport; excludes travel to Chamba or Keylong.',
      soloBudget: '₹25,000–₹50,000',
      coupleBudget: '₹45,000–₹85,000 for two',
      budgetNote: 'The cost of a dedicated vehicle can be significant; shared transport availability and accommodation choices vary by season.',
      precautions: [
        'Carry drinking water, packed snacks or meals, and essential medicines. Shops, fuel, and reliable meal stops are few on remote stretches.',
        'Download offline maps, carry cash, and tell someone your route. Do not rely on mobile coverage or a same-day onward connection.',
        'Check road and weather updates with local authorities or hosts before every major drive. Avoid night driving and keep spare time for closures or landslides.'
      ]
    },
    'bir-billing': {
      name: 'Bir Billing',
      tagline: 'Mountain days & open skies',
      image: 'media/destination-bir-billing.webp',
      imageAlt: 'A tent overlooking the cloud-covered mountains at Bir Billing',
      location: 'Kangra district, Himachal Pradesh',
      knownFor: 'Paragliding at Billing, Tibetan culture, cafés, and views across the Dhauladhar range.',
      description: 'Bir is a relaxed foothill village and a popular base for paragliding from Billing. The area is easy to explore at a slower pace, with cafés, monasteries, and mountain walks close by.',
      access: [
        { mode: 'By road', summary: 'Buses and taxis connect Bir with Palampur, Baijnath, and Dharamshala. From larger North Indian cities, travel via Kangra or Pathankot.' },
        { mode: 'By air', summary: 'Kangra Airport (Gaggal) is the nearest airport, followed by a road transfer. Flight schedules can be limited, so check availability before planning around it.' },
        { mode: 'By train', summary: 'Pathankot is the main broad-gauge railhead. The Kangra Valley narrow-gauge line also serves the area; check current train schedules and onward connections.' }
      ],
      route: 'Bir is reached by road via Baijnath and Palampur, with onward connections to Dharamshala and Kangra. Billing take-off site is higher up the mountain; tandem operators generally arrange transport from Bir.',
      connectivity: 'Bir has road links to Baijnath, Palampur, Dharamshala, and Kangra. Local taxis and buses are available, though timings can be less frequent outside the main travel season.',
      hubs: ['Baijnath and Palampur', 'Dharamshala and Kangra', 'Pathankot railhead'],
      season: 'March to May and September to November are popular for clearer weather and paragliding. Flights depend on wind and weather, and the monsoon can disrupt plans.',
      budgetBasis: 'Indicative on-ground estimate for 3–4 days, including basic stay and meals; excludes travel to Bir and paragliding.',
      soloBudget: '₹12,000–₹22,000',
      coupleBudget: '₹20,000–₹35,000 for two',
      budgetNote: 'Tandem paragliding, equipment, and private transfers may cost extra; confirm inclusions with your operator.',
      precautions: [
        'For paragliding, choose a licensed, reputable operator and fly only when conditions are cleared by the pilot. Never pressure a pilot to take off in unsuitable weather.',
        'Carry a warm layer for Billing even when Bir feels warm, and keep a rain layer handy in shoulder and monsoon seasons.',
        'Road transfers to the take-off point are winding. If you are prone to motion sickness, plan ahead and allow time to rest.'
      ]
    },
    'adi-kailash': {
      name: 'Adi Kailash',
      tagline: 'A journey beyond the familiar',
      image: 'media/destination-adi-kailash.webp',
      imageAlt: 'A sacred lake and snow-capped mountains on the Adi Kailash route',
      location: 'Pithoragarh district, Uttarakhand',
      knownFor: 'Sacred Himalayan landscapes, remote border villages, and the Om Parvat region.',
      description: 'Adi Kailash is a remote pilgrimage journey through the Kumaon Himalaya. The route reaches high, isolated areas near the border, so local guidance, permits, and careful preparation are part of the plan.',
      access: [
        { mode: 'By road', summary: 'Travel first to Dharchula via Pithoragarh, then continue on mountain roads through Tawaghat and Gunji toward Jolingkong. Road conditions can change quickly.' },
        { mode: 'By air', summary: 'Pantnagar is a regional airport option; Pithoragarh has limited air services. Either way, a long onward road journey is required.' },
        { mode: 'By train', summary: 'Tanakpur is a useful railhead for the Kumaon approach. Continue by road through Pithoragarh to Dharchula and onward.' }
      ],
      route: 'The usual approach is Tanakpur or another Kumaon gateway → Pithoragarh → Dharchula → Tawaghat → Gunji → Jolingkong. Access and road conditions vary; arrange the current route and required permits with local authorities or a registered operator.',
      connectivity: 'Pithoragarh and Dharchula are the main road hubs. Beyond Dharchula the route is remote, with limited services and intermittent or absent mobile connectivity.',
      hubs: ['Tanakpur railhead', 'Pithoragarh and Dharchula', 'Tawaghat, Gunji, and Jolingkong'],
      season: 'May to June and September to October are commonly preferred, subject to permits and local conditions. Heavy monsoon rain can bring landslides, while winter snow may restrict access.',
      budgetBasis: 'Indicative on-ground estimate for a 6–8 day journey, including basic stay, meals, and local transport; excludes travel to Dharchula.',
      soloBudget: '₹35,000–₹65,000',
      coupleBudget: '₹65,000–₹1,10,000 for two',
      budgetNote: 'Permits, local transport, guides, and package inclusions can change the total substantially. Get a written, current cost breakdown before booking.',
      precautions: [
        'Check current entry requirements and permits well in advance. This is a sensitive border region; follow official instructions and carry valid identification.',
        'The route is remote and reaches high altitude. Prepare for basic facilities, carry essential medicines and warm, waterproof layers, and discuss altitude-related risks with a clinician.',
        'Keep packed food, water, cash, and offline maps for remote stretches. Follow local guidance, and do not assume fuel, phone signal, or medical help will be available nearby.'
      ]
    }
  };

  const place = new URLSearchParams(window.location.search).get('place');
  const destination = Object.prototype.hasOwnProperty.call(destinations, place) ? destinations[place] : null;
  const page = document.querySelector('.destination-page');
  const error = document.querySelector('#destination-error');

  if (!destination) {
    page.classList.add('destination-not-found');
    error.hidden = false;
    return;
  }

  document.title = `${destination.name} Travel Guide — Two Dumb Men`;
  document.querySelector('#destination-title').textContent = destination.name;
  document.querySelector('#destination-tagline').textContent = destination.tagline;
  document.querySelector('#destination-image').src = destination.image;
  document.querySelector('#destination-image').alt = destination.imageAlt;
  document.querySelector('#about-place').textContent = destination.name;
  document.querySelector('#destination-description').textContent = destination.description;
  document.querySelector('#destination-location').textContent = destination.location;
  document.querySelector('#destination-known-for').textContent = destination.knownFor;
  document.querySelector('#destination-route').textContent = destination.route;
  document.querySelector('#destination-connectivity-summary').textContent = destination.connectivity;
  document.querySelector('#destination-season').textContent = destination.season;
  document.querySelector('#destination-budget-basis').textContent = destination.budgetBasis;
  document.querySelector('#destination-budget-note').textContent = destination.budgetNote;

  const accessCards = document.querySelector('#destination-access');
  destination.access.forEach(({ mode, summary }) => {
    const card = document.createElement('article');
    card.className = 'destination-access-card';
    const heading = document.createElement('h3');
    heading.textContent = mode;
    const description = document.createElement('p');
    description.textContent = summary;
    card.append(heading, description);
    accessCards.append(card);
  });

  const hubs = document.querySelector('#destination-hubs');
  destination.hubs.forEach(hub => {
    const item = document.createElement('li');
    item.textContent = hub;
    hubs.append(item);
  });

  const budgets = document.querySelector('#destination-budget');
  [
    { label: 'Solo traveller', amount: destination.soloBudget },
    { label: 'Couple travellers', amount: destination.coupleBudget }
  ].forEach(({ label, amount }) => {
    const card = document.createElement('article');
    card.className = 'destination-budget-card';
    const title = document.createElement('h3');
    title.textContent = label;
    const estimate = document.createElement('p');
    estimate.textContent = amount;
    card.append(title, estimate);
    budgets.append(card);
  });

  const precautions = document.querySelector('#destination-precautions');
  destination.precautions.forEach(note => {
    const item = document.createElement('li');
    item.textContent = note;
    precautions.append(item);
  });
})();
