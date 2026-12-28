(() => {
  const serviceTitles = new Map([
    ['itinerary-planning', 'Itinerary Planning'],
    ['offbeat-location', 'Offbeat Location'],
    ['route-planning', 'Route Planning'],
    ['hotel-recommendation', 'Hotel Recommendation'],
    ['budget-discussion', 'Budget Discussion'],
    ['rentals', 'Rentals'],
    ['dji-action-4', 'DJI Action 4'],
    ['dji-action-5', 'DJI Action 5'],
    ['insta-360-x3', 'Insta 360 X3'],
    ['dji-mini-mic', 'DJI Mini Mic']
  ]);
  const service = new URLSearchParams(window.location.search).get('service');
  const title = serviceTitles.get(service);
  const content = document.querySelector('#service-content');
  const error = document.querySelector('#service-error');

  if (!title) {
    content.hidden = true;
    error.hidden = false;
    document.title = 'Service not found — Two Dumb Men';
    return;
  }

  document.querySelector('#service-title').textContent = title;
  document.title = `${title} — Our Services | Two Dumb Men`;
})();
