// ============================================
// COSMOS — SPACE DATA
// ============================================

const PLANETS = [
  {
    id: 'mercury', name: 'MERCURY', type: 'Terrestrial',
    category: 'terrestrial',
    color1: '#8c7853', color2: '#b5a088', color3: '#6b5c45',
    size: 0.38, distanceFromSun: 0.39,
    description: 'The smallest planet and closest to the Sun. Mercury has extreme temperature variations, from -180°C to 430°C. Its heavily cratered surface resembles the Moon.',
    diameter: '4,879 km',
    mass: '3.30 × 10²³ kg',
    gravity: '3.7 m/s²',
    dayLength: '58.6 Earth days',
    yearLength: '88 Earth days',
    distanceAU: '0.39 AU',
    avgTemp: '167°C',
    moons: [],
    atmosphere: ['No significant atmosphere', 'Thin exosphere with O₂, Na, H₂, He'],
    funFact: 'A year on Mercury is shorter than a day on Mercury!',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/mercury/overview/'
  },
  {
    id: 'venus', name: 'VENUS', type: 'Terrestrial',
    category: 'terrestrial',
    color1: '#e8c97c', color2: '#d4a843', color3: '#c9924a',
    size: 0.95, distanceFromSun: 0.72,
    description: 'Venus is the hottest planet with a thick toxic atmosphere of CO₂ and sulfuric acid clouds. Often called Earth\'s twin, it spins backwards relative to most planets.',
    diameter: '12,104 km',
    mass: '4.87 × 10²⁴ kg',
    gravity: '8.87 m/s²',
    dayLength: '243 Earth days',
    yearLength: '225 Earth days',
    distanceAU: '0.72 AU',
    avgTemp: '464°C',
    moons: [],
    atmosphere: ['CO₂ (96.5%)', 'Nitrogen (3.5%)', 'Sulfuric acid clouds'],
    funFact: 'A day on Venus is longer than its year.',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/venus/overview/'
  },
  {
    id: 'earth', name: 'EARTH', type: 'Terrestrial',
    category: 'terrestrial',
    color1: '#1a6b3c', color2: '#1e90ff', color3: '#2d9b4e',
    size: 1, distanceFromSun: 1,
    description: 'Our home world — the only known planet harboring life. Earth\'s liquid water, protective atmosphere, and magnetic field create conditions perfect for biodiversity.',
    diameter: '12,756 km',
    mass: '5.97 × 10²⁴ kg',
    gravity: '9.81 m/s²',
    dayLength: '24 hours',
    yearLength: '365.25 days',
    distanceAU: '1 AU',
    avgTemp: '15°C',
    moons: ['Luna'],
    atmosphere: ['Nitrogen (78%)', 'Oxygen (21%)', 'Argon (0.93%)'],
    funFact: 'Earth is the densest planet in the Solar System.',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/earth/overview/'
  },
  {
    id: 'mars', name: 'MARS', type: 'Terrestrial',
    category: 'terrestrial',
    color1: '#c1440e', color2: '#e07040', color3: '#9b3510',
    size: 0.53, distanceFromSun: 1.52,
    description: 'The Red Planet hosts Olympus Mons — the largest volcano in the solar system. NASA\'s rovers have found evidence of ancient liquid water and potential signs of past life.',
    diameter: '6,779 km',
    mass: '6.39 × 10²³ kg',
    gravity: '3.72 m/s²',
    dayLength: '24h 37min',
    yearLength: '687 Earth days',
    distanceAU: '1.52 AU',
    avgTemp: '-65°C',
    moons: ['Phobos', 'Deimos'],
    atmosphere: ['CO₂ (95.3%)', 'Nitrogen (2.7%)', 'Argon (1.6%)'],
    funFact: 'Mars has the tallest volcano in the solar system — Olympus Mons at 21km high.',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/mars/overview/'
  },
  {
    id: 'jupiter', name: 'JUPITER', type: 'Gas Giant',
    category: 'gas',
    color1: '#c88b3a', color2: '#e8d5b0', color3: '#a67240',
    size: 2.5, distanceFromSun: 5.2,
    description: 'The king of planets — so massive it could contain 1,300 Earths. Jupiter\'s Great Red Spot is a storm that has raged for hundreds of years.',
    diameter: '139,820 km',
    mass: '1.90 × 10²⁷ kg',
    gravity: '24.79 m/s²',
    dayLength: '9.9 hours',
    yearLength: '11.9 Earth years',
    distanceAU: '5.2 AU',
    avgTemp: '-110°C',
    moons: ['Io', 'Europa', 'Ganymede', 'Callisto', 'Amalthea', '+ 91 more'],
    atmosphere: ['Hydrogen (90%)', 'Helium (10%)', 'Traces of ammonia'],
    funFact: 'Jupiter\'s moon Europa may harbor a liquid ocean beneath its ice crust.',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/jupiter/overview/'
  },
  {
    id: 'saturn', name: 'SATURN', type: 'Gas Giant',
    category: 'gas',
    color1: '#e4d191', color2: '#c4a85a', color3: '#b8965c',
    size: 2.1, distanceFromSun: 9.5,
    hasRings: true,
    description: 'The jewel of the solar system, Saturn\'s spectacular rings are made of ice and rock. Despite being the second largest planet, it\'s less dense than water.',
    diameter: '116,460 km',
    mass: '5.68 × 10²⁶ kg',
    gravity: '10.44 m/s²',
    dayLength: '10.7 hours',
    yearLength: '29.5 Earth years',
    distanceAU: '9.5 AU',
    avgTemp: '-140°C',
    moons: ['Titan', 'Enceladus', 'Mimas', 'Tethys', 'Dione', 'Rhea', '+ 140 more'],
    atmosphere: ['Hydrogen (96%)', 'Helium (3%)', 'Methane traces'],
    funFact: 'Saturn would float in water — it\'s the least dense planet.',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/saturn/overview/'
  },
  {
    id: 'uranus', name: 'URANUS', type: 'Ice Giant',
    category: 'ice',
    color1: '#72d8e8', color2: '#9be8f0', color3: '#5ac8d8',
    size: 1.6, distanceFromSun: 19.2,
    description: 'The tilted giant — Uranus rotates on its side with an axial tilt of 97.8°. It\'s an ice giant with a frigid methane atmosphere giving it its cyan color.',
    diameter: '50,724 km',
    mass: '8.68 × 10²⁵ kg',
    gravity: '8.87 m/s²',
    dayLength: '17.2 hours',
    yearLength: '84 Earth years',
    distanceAU: '19.2 AU',
    avgTemp: '-195°C',
    moons: ['Miranda', 'Ariel', 'Umbriel', 'Titania', 'Oberon', '+ 27 more'],
    atmosphere: ['Hydrogen (83%)', 'Helium (15%)', 'Methane (2.3%)'],
    funFact: 'Uranus orbits the Sun on its side — possibly knocked by a massive collision.',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/uranus/overview/'
  },
  {
    id: 'neptune', name: 'NEPTUNE', type: 'Ice Giant',
    category: 'ice',
    color1: '#2b50c4', color2: '#4d7fe8', color3: '#1a3db0',
    size: 1.55, distanceFromSun: 30.1,
    description: 'The windiest planet — Neptune has the strongest winds in the solar system, reaching 2,100 km/h. Its Great Dark Spot is a storm the size of Earth.',
    diameter: '49,244 km',
    mass: '1.02 × 10²⁶ kg',
    gravity: '11.15 m/s²',
    dayLength: '16.1 hours',
    yearLength: '165 Earth years',
    distanceAU: '30.1 AU',
    avgTemp: '-200°C',
    moons: ['Triton', 'Nereid', 'Proteus', '+ 14 more'],
    atmosphere: ['Hydrogen (80%)', 'Helium (19%)', 'Methane (1.5%)'],
    funFact: 'Neptune was predicted mathematically before it was observed visually.',
    nasaUrl: 'https://solarsystem.nasa.gov/planets/neptune/overview/'
  }
];

const MISSIONS = [
  {
    id: 'sputnik', name: 'SPUTNIK 1', agency: 'USSR', year: 1957, era: 'early',
    status: 'past', target: 'Earth Orbit',
    description: 'The first artificial satellite, launching the Space Age. Its radio beeps were heard worldwide.',
    achievement: 'First satellite in orbit'
  },
  {
    id: 'vostok1', name: 'VOSTOK 1', agency: 'USSR', year: 1961, era: 'early',
    status: 'past', target: 'Earth Orbit',
    description: 'Yuri Gagarin became the first human in space, completing one orbit around Earth.',
    achievement: 'First human spaceflight'
  },
  {
    id: 'apollo11', name: 'APOLLO 11', agency: 'NASA', year: 1969, era: 'early',
    status: 'past', target: 'Moon',
    description: 'Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon. "One giant leap for mankind."',
    achievement: 'First Moon landing'
  },
  {
    id: 'voyager1', name: 'VOYAGER 1', agency: 'NASA', year: 1977, era: 'early',
    status: 'active', target: 'Interstellar Space',
    description: 'Launched in 1977, Voyager 1 is the most distant human-made object, now in interstellar space.',
    achievement: 'Farthest human-made object',
    progress: 99
  },
  {
    id: 'hubble', name: 'HUBBLE SPACE TELESCOPE', agency: 'NASA/ESA', year: 1990, era: 'modern',
    status: 'active', target: 'Earth Orbit',
    description: 'Three decades of discoveries from the Hubble Space Telescope have revolutionized astronomy.',
    achievement: 'Space-based observatory',
    progress: 85
  },
  {
    id: 'cassini', name: 'CASSINI-HUYGENS', agency: 'NASA/ESA', year: 1997, era: 'modern',
    status: 'past', target: 'Saturn',
    description: 'The most comprehensive study of Saturn, its rings, and moons ever conducted.',
    achievement: 'Saturn orbital mission'
  },
  {
    id: 'marsrovers', name: 'MARS EXPLORATION ROVERS', agency: 'NASA', year: 2003, era: 'modern',
    status: 'past', target: 'Mars',
    description: 'Spirit and Opportunity rovers exceeded all expectations, with Opportunity lasting 15 years.',
    achievement: 'Mars surface exploration'
  },
  {
    id: 'newHorizons', name: 'NEW HORIZONS', agency: 'NASA', year: 2006, era: 'modern',
    status: 'active', target: 'Kuiper Belt',
    description: 'First mission to Pluto and now exploring the Kuiper Belt — the final frontier of our solar system.',
    achievement: 'First Pluto flyby',
    progress: 78
  },
  {
    id: 'curiosity', name: 'CURIOSITY ROVER', agency: 'NASA', year: 2011, era: 'future',
    status: 'active', target: 'Mars',
    description: 'Curiosity has been exploring Gale Crater since 2012, analyzing rocks for signs of ancient habitability.',
    achievement: 'Mars habitability research',
    progress: 70
  },
  {
    id: 'jwst', name: 'JAMES WEBB SPACE TELESCOPE', agency: 'NASA/ESA/CSA', year: 2021, era: 'future',
    status: 'active', target: 'L2 Lagrange Point',
    description: 'JWST peers into the earliest universe, reveals exoplanet atmospheres, and transforms our cosmic understanding.',
    achievement: 'Most powerful space telescope',
    progress: 65
  },
  {
    id: 'artemis', name: 'ARTEMIS PROGRAM', agency: 'NASA', year: 2022, era: 'future',
    status: 'active', target: 'Moon',
    description: 'NASA\'s return to the Moon — with the first woman and first person of color to walk on the lunar surface.',
    achievement: 'Return to the Moon',
    progress: 30
  },
  {
    id: 'perseverance', name: 'PERSEVERANCE ROVER', agency: 'NASA', year: 2020, era: 'future',
    status: 'active', target: 'Mars',
    description: 'Collecting Mars rock samples for future return to Earth. Ingenuity helicopter has proved powered flight on Mars.',
    achievement: 'Mars sample collection',
    progress: 55
  }
];

const SPACE_FACTS = [
  'The Sun accounts for 99.86% of all mass in the Solar System.',
  'Light from the Sun takes 8 minutes and 20 seconds to reach Earth.',
  'There are more stars in the universe than grains of sand on Earth.',
  'A neutron star can spin at 600 rotations per second.',
  'The Milky Way galaxy is approximately 100,000 light-years in diameter.',
  'Olympus Mons on Mars is nearly 3 times the height of Mount Everest.',
  'One million Earths could fit inside the Sun.',
  'The footprints left by Apollo astronauts will last millions of years.',
  'Saturn\'s rings are only about 10 meters thick in some places.',
  'The center of the Milky Way smells of raspberries, according to scientists.',
  'A day on Venus is longer than a year on Venus.',
  'Black holes can have the mass of billions of suns.',
  'The universe is approximately 13.8 billion years old.',
  'Sound cannot travel through the vacuum of space.',
  'Jupiter\'s Great Red Spot is a storm larger than Earth that has lasted 350+ years.'
];

const GALLERY_CATEGORIES = {
  planets: ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'],
  nebula: ['orion', 'crab', 'eagle', 'helix'],
  galaxies: ['milky-way', 'andromeda', 'triangulum'],
  missions: ['apollo', 'hubble', 'jwst', 'curiosity']
};

// NASA DEMO API KEY - for production replace with real key
const NASA_API_KEY = 'DEMO_KEY';
const NASA_APOD_URL = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`;
