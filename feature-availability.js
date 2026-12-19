// 2026 U.S. regular-hybrid models only. Text is intentionally specific about
// packages and about features that are merely related rather than identical.
// Manufacturer sources are linked in the page legend and every vehicle row.
const featureSources = {
  toyota: 'https://www.toyota.com/content/dam/toyota/brochures/pdf/2026/2026_rav4_brochure_20260612_142557.pdf',
  hyundai: 'https://www.hyundaiusa.com/us/en/vehicles/tucson-hybrid/compare-specs',
  kia: 'https://www.kiamedia.com/us/en/models/sportage-hev/2026/features'
};
const availability = (kind, text) => ({ kind, text });
const yes = text => availability('yes', text);
const pkg = text => availability('package', text);
const verify = text => availability('verify', text);
const different = text => availability('different', text);
const unlisted = text => availability('unlisted', text);

// Array order: Toyota RAV4 Hybrid, Hyundai Tucson Hybrid, Kia Sportage Hybrid.
const featureAvailability = {
  'sun': [pkg('Limited standard; XLE Premium or XSE with Panoramic Moonroof Package.'), yes('Limited and Night: panoramic sunroof. Confirm opening action on the vehicle.'), pkg('X-Line and SX Prestige standard; EX with Panoramic Sunroof Package.')],
  'sun-dim': [verify('Power shade not specified in the 2026 RAV4 brochure; test the exact roof.'), verify('Power shade not specified in Hyundai’s 2026 trim table; test the exact roof.'), pkg('X-Line and SX Prestige; EX with Panoramic Sunroof Package. Kia lists a power sunshade.')],
  'fan': [yes('XSE and Limited: ventilated front seats.'), yes('Limited and Night: ventilated front seats.'), yes('SX Prestige AWD: ventilated front seats.')],
  'flame': [yes('SE, XLE Premium, Woodland, XSE and Limited: heated front seats.'), yes('SEL, SEL Convenience, Limited and Night: heated front seats.'), yes('S AWD, EX AWD, X-Line AWD and SX Prestige AWD: heated front seats.')],
  'scan-eye': [yes('Woodland, XSE and Limited: Panoramic View Monitor with 360° view.'), yes('Limited and Night: Surround View Monitor.'), yes('SX Prestige AWD: Surround View Monitor with 3D view.')],
  'power': [verify('All trims list Remote Connect. Confirm remote climate settings and subscription for the VIN.'), yes('All trims list Bluelink+; Hyundai describes remote start with climate control. Confirm account eligibility.'), verify('All trims have remote start; confirm Kia Connect climate control and account terms.')],
  'thermometer': [yes('All RAV4 trims: dual-zone automatic climate control.'), yes('All Tucson Hybrid trims: dual automatic temperature control.'), yes('All Sportage Hybrid trims: dual-zone automatic climate control.')],
  'smartphone': [yes('All RAV4 trims: wireless Apple CarPlay and Android Auto.'), yes('All Tucson Hybrid trims: wireless Apple CarPlay and Android Auto.'), yes('All Sportage Hybrid trims: wireless Apple CarPlay and Android Auto.')],
  'gauge': [yes('All trims: Full-Speed Range Dynamic Radar Cruise Control.'), yes('All trims: Smart Cruise Control with Stop & Go.'), yes('All trims: Smart Cruise Control with Stop & Go.')],
  'route': [yes('All trims: Lane Tracing Assist as part of Toyota Safety Sense 4.0.'), yes('All trims: Lane Following Assist.'), yes('All trims: Lane Following Assist.')],
  'triangle-alert': [yes('All trims: Blind Spot Monitor with mirror warning indicator.'), yes('All trims: Blind-Spot Collision Warning.'), yes('S AWD, EX AWD, X-Line AWD and SX Prestige AWD: Blind-Spot Collision Warning.')],

  'sofa': [yes('XLE Premium, Woodland, XSE and Limited: SofTex synthetic trim; no genuine leather listed.'), yes('SEL Convenience: H-Tex synthetic; Limited and Night: leather-trimmed seats.'), yes('EX AWD, X-Line AWD and SX Prestige AWD: SynTex synthetic trim.')],
  'armchair': [yes('XSE and Limited: power-adjustable driver and front-passenger seats.'), yes('Limited and Night: power-adjustable driver and front-passenger seats.'), yes('SX Prestige AWD: power-adjustable driver and front-passenger seats.')],
  'bookmark-check': [yes('XSE and Limited: driver-seat memory.'), yes('Limited and Night: Integrated Memory System for driver seat and mirrors.'), yes('SX Prestige AWD: two-position driver-seat and mirror memory.')],
  'accessibility': [yes('SE, XLE Premium, Woodland, XSE and Limited: driver lumbar support.'), yes('SEL, SEL Convenience, Limited and Night: power driver lumbar support.'), yes('S AWD, EX AWD, X-Line AWD and SX Prestige AWD: power driver lumbar support.')],
  'heater': [yes('Limited: heated rear outboard seats.'), yes('Limited and Night: heated rear seats.'), yes('SX Prestige AWD: heated rear seats.')],
  'circle-gauge': [pkg('Woodland and Limited standard; SE, XLE Premium and XSE with cold-weather equipment.'), yes('Limited and Night: heated steering wheel.'), yes('SX Prestige AWD: heated steering wheel.')],
  'bed-single': [yes('All trims: reclining 60/40 split rear seat.'), yes('All trims: reclining 60/40 split rear seatback.'), yes('All trims: rear 60/40 seats with recline function.')],
  'volume-x': [unlisted('Acoustic-laminated glass is not identified in Toyota’s 2026 RAV4 feature matrix.'), yes('All trims: acoustic-laminated windshield; Limited and Night add front side glass.'), yes('All Sportage Hybrid trims: acoustic-laminated windshield.')],
  'lightbulb': [yes('Woodland, XSE and Limited: white ambient footwell and cupholder illumination.'), yes('SEL Convenience, Limited and Night: ambient interior lighting.'), different('X-Line AWD and SX Prestige AWD list LED interior lighting; ambient mood lighting is not confirmed.')],

  'scan': [pkg('Limited with optional 10-inch color Head-Up Display.'), yes('Limited and Night: 12-inch Head-up Display.'), yes('SX Prestige AWD: Head-Up Display.')],
  'eye': [unlisted('No live blind-spot camera view is listed; the mirror Blind Spot Monitor is separate.'), yes('Limited and Night: Blind-Spot View Monitor.'), yes('SX Prestige AWD: Blind-Spot View Monitor.')],
  'monitor': [yes('XSE and Limited: 12.9-inch touchscreen. Other trims use 10.5 inches.'), yes('All Tucson Hybrid trims: 12.3-inch touchscreen.'), yes('All Sportage Hybrid trims: 12.3-inch touchscreen.')],
  'layout-dashboard': [yes('All RAV4 trims: 12.3-inch digital gauge cluster.'), yes('SEL Convenience, Limited and Night: 12.3-inch digital instrument cluster.'), yes('SX Prestige AWD: 12.3-inch digital instrument cluster.')],
  'speaker': [pkg('Limited: JBL standard; XSE with JBL Premium Audio Package.'), yes('Limited and Night: Bose Premium Audio.'), yes('SX Prestige AWD: Harman Kardon premium audio.')],
  'battery-charging': [yes('XLE Premium, Woodland and XSE: one Qi pad; Limited: two Qi pads.'), yes('SEL Convenience, Limited and Night: wireless phone charger.'), yes('EX AWD, X-Line AWD and SX Prestige AWD: wireless phone charger.')],
  'key-round': [yes('XLE Premium, Woodland, XSE and Limited: Digital Key capability; Remote Connect subscription required.'), yes('Limited and Night: Hyundai Digital Key 2 Premium.'), yes('SX Prestige AWD: Digital Key 2.0 Premium.')],
  'rectangle-ellipsis': [pkg('Limited standard; XLE Premium and XSE available with specified packages.'), unlisted('Digital rearview mirror is not listed in Hyundai’s 2026 Tucson Hybrid table.'), unlisted('Digital rearview mirror is not listed in Kia’s 2026 Sportage Hybrid trim list.')],
  'refresh-cw': [verify('2026 RAV4’s multimedia platform supports over-the-air updates; confirm update scope for the VIN.'), yes('All trims: controller/multimedia OTA updates; Limited and Night also list map OTA updates.'), verify('Kia describes over-the-air capability for the 2026 Sportage Hybrid, but the trim table does not specify coverage. Confirm exact trim and systems.')],

  'car-front': [yes('XSE and Limited: hands-free power liftgate.'), yes('SEL, SEL Convenience, Limited and Night: hands-free smart liftgate.'), yes('EX AWD, X-Line AWD and SX Prestige AWD: Smart Power Liftgate with auto-open.')],
  'parking-square': [different('Limited has Advanced Park; Toyota’s brochure does not confirm outside-the-car remote control.'), yes('Limited and Night: Remote Smart Parking Assist.'), yes('SX Prestige AWD: Remote Smart Parking Assist.')],
  'radar': [yes('SE, XLE Premium, Woodland, XSE and Limited: front/rear Parking Assist with Automatic Braking.'), yes('Limited and Night: forward, side and reverse Parking Distance Warning.'), yes('All trims: front and rear Park Distance Warning; SX Prestige adds side coverage.')],
  'cloud-rain': [pkg('Woodland and Limited standard; SE, XLE Premium and XSE available with weather equipment.'), yes('Limited and Night: rain-sensing wipers.'), unlisted('Kia lists intermittent wipers on every 2026 Sportage Hybrid trim, but does not list rain sensing.')],
  'fold-horizontal': [unlisted('Power-folding side mirrors are not listed in Toyota’s 2026 RAV4 feature matrix.'), unlisted('Power-folding side mirrors are not listed in Hyundai’s 2026 Tucson Hybrid table.'), yes('SX Prestige AWD: power-folding side mirrors.')],
  'sun-moon': [different('XSE has an auto-dimming mirror; Limited has a digital rearview mirror.'), yes('SEL Convenience: auto-dimming mirror; Limited and Night add HomeLink.'), unlisted('Kia’s 2026 trim matrix lists a day/night mirror, but does not confirm an auto-dimming mirror.')],
  'usb': [yes('SE, XLE Premium, Woodland, XSE and Limited: rear USB-C charging ports.'), verify('All trims list second-row USB charging ports; Hyundai’s trim table does not specify connector type. Check for USB-C.'), yes('All Sportage Hybrid trims: two rear USB-C chargers; placement varies by trim.')],
  'air-vent': [yes('All trims: rear-seat air vents.'), yes('All trims: floor-console rear A/C vents.'), yes('All trims: rear passenger vents.')],
  'octagon-alert': [yes('SE, XLE Premium, Woodland, XSE and Limited: front/rear Parking Assist with Automatic Braking.'), yes('Limited and Night: Parking Collision-Avoidance Assist — Reverse.'), yes('SX Prestige AWD: Parking Collision-Avoidance Assist — Reverse.')],
  'scan-line': [different('All trims have Rear Cross-Traffic Alert; rear cross-traffic braking is not listed.'), yes('All trims: Rear Cross-Traffic Collision-Avoidance Assist.'), yes('S AWD, EX AWD, X-Line AWD and SX Prestige AWD: Rear Cross-Traffic Collision-Avoidance Assist.')]
};
