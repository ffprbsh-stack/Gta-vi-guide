// All game content lives here. Replace the TODO entries with verified
// information from actual play — never guess counts or locations.

// The six regions Rockstar has officially named. x/y place each pin on the
// stylised map (percent of the map's width/height).
export const regions = [
  { id: 'vice-city', name: 'Vice City', tagline: 'Art deco hotels, white beaches and the busy port', x: 70, y: 66, featured: true },
  { id: 'leonida-keys', name: 'Leonida Keys', tagline: 'A chain of islands off the southern tip', x: 46, y: 84 },
  { id: 'grassrivers', name: 'Grassrivers', tagline: 'Wetlands, airboats and alligators', x: 36, y: 50 },
  { id: 'port-gellhorn', name: 'Port Gellhorn', tagline: 'A faded port town in the north-west', x: 16, y: 22 },
  { id: 'ambrosia', name: 'Ambrosia', tagline: 'Industrial heartland', x: 52, y: 24 },
  { id: 'mount-kalaga', name: 'Mount Kalaga', tagline: 'National park backcountry', x: 48, y: 38 }
];

// Chapter 1 mission names as published in launch walkthroughs.
// summary: spoiler text shown only when spoilers are on (or the mission is done).
export const chapters = [
  {
    name: 'Chapter 1',
    missions: [
      { id: 'prologue', name: 'Prologue', summary: 'TODO: add verified summary' },
      { id: 'gear-up', name: 'Gear Up', summary: 'TODO: add verified summary' },
      { id: 'just-a-scratch', name: 'Just A Scratch', summary: 'TODO: add verified summary' },
      { id: 'lab-fees', name: 'Lab Fees', summary: 'TODO: add verified summary' },
      { id: 'unwanted-attention', name: 'Unwanted Attention', summary: 'TODO: add verified summary' },
      { id: 'pipework', name: 'Pipework', summary: 'TODO: add verified summary' }
    ]
  }
];

// Collectibles: add one entry per verified location.
// { id, name, type, region (region id), hint }
export const collectibles = [
  { id: 'sample-1', name: 'Sample location 1', type: 'TODO type', region: 'vice-city', hint: 'TODO: where exactly it is' },
  { id: 'sample-2', name: 'Sample location 2', type: 'TODO type', region: 'leonida-keys', hint: 'TODO: where exactly it is' },
  { id: 'sample-3', name: 'Sample location 3', type: 'TODO type', region: 'grassrivers', hint: 'TODO: where exactly it is' }
];
