const featureGroups = [
  {
    id: 'essentials', eyebrow: '01 / THE EVERYDAY ESSENTIALS', title: 'The features you will notice every day.',
    intro: 'Start with the roof, climate and driving assistance you expect to use on nearly every trip.',
    image: 'assets/panoramic-roof.webp', imageAlt: 'Illustrative SUV cabin with an opening panoramic roof',
    items: [
      ['Opening panoramic sunroof', 'A large glass roof with a front section that tilts or slides open for fresh air. A fixed panoramic panel gives light but does not open.', 'Open it, tilt it, close it and listen for wind noise on a drive.', 'sun'],
      ['Power-operated sunroof shade', 'An electric interior shade covers the glass without having to pull a manual screen. An opaque shade helps control glare and heat.', 'Close the shade completely and check how much sun it blocks.', 'sun-dim'],
      ['Ventilated front seats', 'Small fans move air through or around the seat surface to reduce the sticky feeling of a hot cabin. They are not necessarily refrigerated.', 'Try every fan level after the car has been parked outside.', 'fan'],
      ['Heated front seats', 'Heating elements warm the seat cushion and usually the backrest, useful on cool mornings or longer drives.', 'Try both front seats and all available heat settings.', 'flame'],
      ['360-degree surround-view camera', 'Multiple exterior cameras create a stitched overhead view to help place the vehicle in tight spaces.', 'Check image clarity, curb visibility and camera access speed.', 'scan-eye'],
      ['Remote engine start with climate control', 'Starts the vehicle before you enter so the cabin can begin heating or cooling. App control or some settings may require a subscription.', 'Confirm how it works from the key and app, plus any fees.', 'power'],
      ['Dual-zone automatic climate control', 'Driver and front passenger can choose different temperature settings while the system adjusts fan speed automatically.', 'Set both sides differently and see how easily controls respond.', 'thermometer'],
      ['Wireless Apple CarPlay and Android Auto', 'Connects a compatible phone to the vehicle display without a USB cable for maps, calls and media.', 'Pair the phone you actually use and check reconnect speed.', 'smartphone'],
      ['Adaptive cruise control with stop-and-go', 'Adjusts speed to maintain a following gap and can slow for traffic, sometimes down to a stop. Restart behavior varies.', 'Ask the dealer to demonstrate stop-and-go behavior safely.', 'gauge'],
      ['Lane-centering assistance', 'Adds steering support to help keep the vehicle near the center of a detected lane. It still needs an attentive driver.', 'Try it on a clearly marked road and learn its alerts and limits.', 'route'],
      ['Side-mirror blind-spot warning', 'A light in the side mirror warns when the system detects a vehicle in the adjacent lane. It may flash or chime when you signal. This is different from a live blind-spot camera view.', 'Locate the indicator in both mirrors and ask how the alert behaves. Keep checking mirrors and over your shoulder.', 'triangle-alert']
    ]
  },
  {
    id: 'comfort', eyebrow: '02 / PREMIUM COMFORT', title: 'The cabin should feel right for years.',
    intro: 'Touch surfaces, adjust the seats and sit in the back. Comfort is easier to judge in person than on a spec sheet.',
    image: 'assets/ventilated-seat.webp', imageAlt: 'Illustrative perforated front seat in a premium SUV cabin',
    items: [
      ['Genuine leather or premium synthetic leather seats', 'Upholstery changes the look, feel and cleaning needs of the cabin. Synthetic materials can be durable, but they are not genuine leather.', 'Confirm the exact material on the window sticker and touch it.', 'sofa'],
      ['Power-adjustable driver and passenger seats', 'Electric controls make it easier to fine-tune seat position, height and recline. The passenger seat may have fewer adjustments.', 'Adjust both front seats through their full range.', 'armchair'],
      ['Driver seat memory', 'Stores preferred driver-seat positions, often linked to a button or key profile, so multiple drivers can switch quickly.', 'Save a position, move the seat, then recall it.', 'bookmark-check'],
      ['Adjustable lumbar support', 'A movable support in the seatback helps fit the curve of your lower back on longer drives.', 'Try the lumbar range and sit for at least ten minutes.', 'accessibility'],
      ['Heated rear seats', 'Adds warmth for second-row passengers; controls and heated areas vary by vehicle.', 'Sit in the rear and locate the controls and heat settings.', 'heater'],
      ['Heated steering wheel', 'Warms the wheel rim for cold mornings without needing to heat the whole cabin first.', 'Feel which parts of the rim warm up and how quickly.', 'circle-gauge'],
      ['Reclining rear seats', 'Lets rear passengers change the seatback angle for comfort. The amount of recline may be limited by cargo or child-seat needs.', 'Check usable angles with a passenger and with your cargo setup.', 'bed-single'],
      ['Acoustic sound-insulating glass', 'Laminated or specially treated glass can reduce some road and wind noise entering the cabin.', 'Drive at highway speed on the same route as other candidates.', 'volume-x'],
      ['Ambient interior lighting', 'Subtle cabin lighting highlights trim and controls at night; color and brightness options vary.', 'Inspect the cabin after dark and adjust brightness.', 'lightbulb']
    ]
  },
  {
    id: 'technology', eyebrow: '03 / ADVANCED TECHNOLOGY', title: 'Useful technology, clearly explained.',
    intro: 'The best screens and connected features make a drive easier. Test their everyday behavior before paying for them.',
    image: 'assets/surround-camera.webp', imageAlt: 'Illustrative dashboard showing a surround-view camera interface',
    items: [
      ['Head-up display (HUD)', 'Projects selected driving information into your forward view so you can glance at speed or guidance with less eye movement.', 'Check legibility with sunglasses and adjust its height.', 'scan'],
      ['Live blind-spot camera', 'Shows a side-camera image when you signal, distinct from a warning light in the mirror. Display location varies.', 'Signal both directions and judge the view in daylight and dark.', 'eye'],
      ['12-inch or larger infotainment display', 'A large central screen can make maps and controls easier to see, though layout and responsiveness matter more than size alone.', 'Use navigation, climate and media while parked.', 'monitor'],
      ['Fully digital instrument cluster', 'Replaces traditional gauges with a screen that can show speed, trip data, driver-assist status and other views.', 'Cycle through layouts and check readability in sunlight.', 'layout-dashboard'],
      ['Premium audio — JBL, Bose or Harman Kardon', 'Upgraded speakers and tuning may improve clarity and bass, but sound quality depends on the vehicle and your preference.', 'Play familiar music at normal volume, front and rear.', 'speaker'],
      ['Wireless phone charging', 'A charging pad powers a compatible phone without a cable. Heat and phone placement can affect charge speed.', 'Place your own phone on the pad and confirm charging stays active.', 'battery-charging'],
      ['Digital smartphone key', 'A compatible phone can act as a vehicle key through an app or supported digital-key system. Setup and sharing vary.', 'Confirm phone compatibility, setup steps and backup access.', 'key-round'],
      ['Digital rearview mirror', 'A camera-fed mirror can show the view behind the vehicle when passengers or cargo block the normal reflection.', 'Switch between optical and camera views and assess eye comfort.', 'rectangle-ellipsis'],
      ['Over-the-air software updates', 'Vehicle software can receive some updates wirelessly. What can update, how often, and whether a visit is needed varies.', 'Ask which systems update remotely and how you are notified.', 'refresh-cw']
    ]
  },
  {
    id: 'convenience', eyebrow: '04 / CONVENIENCE & PARKING', title: 'Small details, easier days.',
    intro: 'These touches matter most in driveways, parking lots and the back seat—the places a brochure rarely shows.',
    image: 'assets/liftgate.webp', imageAlt: 'Illustrative SUV with an open power liftgate in a desert driveway',
    items: [
      ['Hands-free power liftgate', 'Opens the rear hatch with a foot gesture or proximity action when the key is nearby, helpful when your hands are full.', 'Try the gesture and check opening height in your garage.', 'car-front'],
      ['Remote smart parking assist', 'On equipped vehicles, a remote can move the car slowly into or out of a space while you stand outside. Operation is tightly limited.', 'Ask for a supervised demonstration of the exact vehicle.', 'parking-square'],
      ['Front and rear parking sensors', 'Distance sensors provide sound or visual alerts as you approach obstacles at low speed.', 'Approach a safe obstacle slowly and compare front and rear alerts.', 'radar'],
      ['Automatic rain-sensing wipers', 'A sensor can start or adjust the wipers as rain hits the windshield, reducing manual adjustments.', 'Find the sensitivity control and confirm the feature is fitted.', 'cloud-rain'],
      ['Power-folding side mirrors', 'The exterior mirrors fold electrically to reduce width in narrow garages or parking spaces.', 'Fold and unfold both mirrors using the switch or lock setting.', 'fold-horizontal'],
      ['Auto-dimming rearview mirror', 'The mirror darkens when bright headlights appear behind you at night, helping reduce glare.', 'Find the on/off control and confirm it is automatic.', 'sun-moon'],
      ['Rear-seat USB-C charging ports', 'Lets passengers charge compatible devices from the second row without stretching cables to the front.', 'Count the ports and check their location and charging power.', 'usb'],
      ['Rear passenger air vents', 'Directs conditioned air toward second-row occupants, especially valuable during Arizona summers.', 'Sit in back and feel airflow with the A/C running.', 'air-vent'],
      ['Automatic reverse braking', 'On equipped vehicles, the system may apply brakes if it detects an obstacle while backing up. It cannot catch every object.', 'Confirm the exact system name, settings and detection limits.', 'octagon-alert'],
      ['Rear cross-traffic collision avoidance', 'Warns about vehicles crossing behind you when reversing and may brake on some systems. It is separate from a backup camera.', 'Check whether the exact trim warns only or can also brake.', 'scan-line']
    ]
  }
];

const sections = document.getElementById('feature-sections');
const totalFeatures = featureGroups.reduce((sum, group) => sum + group.items.length, 0);
const featureVehicles = [
  { name: 'Toyota RAV4 Hybrid', source: featureSources.toyota },
  { name: 'Hyundai Tucson Hybrid', source: featureSources.hyundai },
  { name: 'Kia Sportage Hybrid', source: featureSources.kia }
];
const availabilityLabels = { yes: 'Included', package: 'Package', verify: 'Check VIN', different: 'Related', unlisted: 'Not listed' };
function renderAvailability(icon) {
  return `<div class="feature-availability"><h4>2026 U.S. hybrid trim availability</h4><div class="availability-list">${featureAvailability[icon].map((item, index) => `
    <div class="availability-row"><div class="availability-row-head"><a href="${featureVehicles[index].source}" target="_blank" rel="noopener noreferrer" aria-label="${featureVehicles[index].name} manufacturer specifications (opens in new tab)">${featureVehicles[index].name}<span aria-hidden="true"> ↗</span></a><span class="availability-badge availability-${item.kind}">${availabilityLabels[item.kind]}</span></div><p>${item.text}</p></div>`).join('')}</div></div>`;
}
sections.innerHTML = featureGroups.map(group => `
  <section class="feature-category" id="${group.id}" data-category="${group.id}">
    <div class="category-banner">
      <img src="${group.image}" alt="${group.imageAlt}" loading="lazy">
      <div class="category-banner-shade"></div>
      <div class="category-banner-copy"><span class="eyebrow light">${group.eyebrow}</span><h2>${group.title}</h2><p>${group.intro}</p></div>
    </div>
    <div class="feature-card-grid">${group.items.map(([title, description, check, icon]) => `
      <article class="detail-card" data-search="${[title, description, check, group.title, ...featureAvailability[icon].map(item => item.text)].join(' ').toLowerCase()}">
        <div class="feature-diagram"><img src="assets/diagrams/${icon}.svg" alt="Diagram explaining ${title.toLowerCase()}" loading="lazy"></div>
        <div class="detail-content"><div class="detail-icon"><img src="assets/icons/${icon}.svg" alt="" loading="lazy"></div>
        <div class="detail-copy"><h3>${title}</h3><p>${description}</p><div class="detail-check"><strong>At the dealer</strong><span>${check}</span></div>${renderAvailability(icon)}</div></div>
      </article>`).join('')}</div>
  </section>`).join('');

const search = document.getElementById('feature-search');
const count = document.getElementById('result-count');
const cards = [...document.querySelectorAll('.detail-card')];
function filterFeatures() {
  const query = search.value.trim().toLowerCase();
  let visibleCount = 0;
  document.querySelectorAll('.feature-category').forEach(section => {
    let sectionCount = 0;
    section.querySelectorAll('.detail-card').forEach(card => {
      const visible = card.dataset.search.includes(query);
      card.hidden = !visible;
      if (visible) sectionCount++;
    });
    section.hidden = sectionCount === 0;
    visibleCount += sectionCount;
  });
  count.textContent = `${visibleCount} ${visibleCount === 1 ? 'feature' : 'features'}`;
  document.getElementById('no-results').hidden = visibleCount !== 0;
  document.querySelector('.category-nav').hidden = query.length > 0;
}
search.addEventListener('input', filterFeatures);
count.textContent = `${totalFeatures} features`;

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  mobileNav.hidden = open;
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}));
