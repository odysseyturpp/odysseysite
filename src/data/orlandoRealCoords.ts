import { OrlandoOriginId, OrlandoZoneId, ParkMapId } from './orlandoMapData';

export type LatLngTuple = [number, number];

/** Real GPS coordinates for Greater Orlando regional hubs (verified WGS84) */
export const ORLANDO_ZONE_COORDS: Record<OrlandoZoneId, LatLngTuple> = {
  'disney-world': [28.3852, -81.5639], // Walt Disney World Resort center
  'disney-springs': [28.3702, -81.5190], // Disney Springs Town Center / Lagoon
  seaworld: [28.4104, -81.4612], // SeaWorld Orlando
  'discovery-cove': [28.4055, -81.4645], // Discovery Cove
  'universal-resort': [28.4743, -81.4678], // Universal Orlando Resort (Studios/IOA/CityWalk)
  'icon-park': [28.4432, -81.4685], // ICON Park / The Wheel
  outlets: [28.4751, -81.4515], // Orlando International Premium Outlets (I-Drive)
  legoland: [27.9892, -81.6899], // LEGOLAND Florida (Winter Haven)
  'mco-airport': [28.4294, -81.3089], // Orlando International Airport (MCO)
};

/** Real GPS coordinates for hotel/arrival origin bases */
export const ORLANDO_ORIGIN_COORDS: Record<OrlandoOriginId, LatLngTuple> = {
  disney: [28.3772, -81.5475], // Lake Buena Vista / Walt Disney World Resort area
  idrive: [28.4432, -81.4685], // Central International Drive
  kissimmee: [28.3303, -81.5356], // Kissimmee / US-192 corridor
  mco: [28.4294, -81.3089], // Orlando International Airport (MCO)
};

export interface ParkRealMapMeta {
  center: LatLngTuple;
  zoom: number;
  officialMapUrl: string;
  officialLabel: string;
  /** Pin coordinates keyed by attraction number inside PARK_ATTRACTION_MAPS */
  attractionCoords: Record<number, LatLngTuple>;
}

/** Real GPS coordinates + official public park map links for all 11 Orlando parks */
export const PARK_REAL_MAP_META: Record<ParkMapId, ParkRealMapMeta> = {
  'magic-kingdom': {
    center: [28.4192, -81.5812],
    zoom: 16,
    officialMapUrl: 'https://disneyworld.disney.go.com/destinations/magic-kingdom/',
    officialLabel: 'Página oficial Magic Kingdom',
    attractionCoords: {
      1: [28.42083, -81.57944], // Seven Dwarfs Mine Train
      2: [28.42050, -81.57670], // TRON Lightcycle / Run
      3: [28.41917, -81.57722], // Space Mountain
      4: [28.41990, -81.58313], // Haunted Mansion
      5: [28.42025, -81.58440], // Tiana's Bayou / Big Thunder
      6: [28.41810, -81.58330], // Pirates of the Caribbean
      7: [28.41945, -81.58120], // Cinderella Castle (Fogos)
    },
  },
  epcot: {
    center: [28.3712, -81.5494],
    zoom: 16,
    officialMapUrl: 'https://disneyworld.disney.go.com/destinations/epcot/',
    officialLabel: 'Página oficial EPCOT',
    attractionCoords: {
      1: [28.37460, -81.54788], // Guardians: Cosmic Rewind
      2: [28.37328, -81.54766], // Test Track
      3: [28.37268, -81.55262], // Soarin' Around the World
      4: [28.37083, -81.54639], // Frozen Ever After (Norway)
      5: [28.36880, -81.55270], // Remy's Ratatouille (France)
      6: [28.36795, -81.54945], // World Showcase (American Adventure / countries)
      7: [28.37010, -81.54940], // Lagoa Central (Luminous)
    },
  },
  'hollywood-studios': {
    center: [28.3574, -81.5604],
    zoom: 16,
    officialMapUrl: 'https://disneyworld.disney.go.com/destinations/hollywood-studios/',
    officialLabel: 'Página oficial Hollywood Studios',
    attractionCoords: {
      1: [28.35470, -81.56090], // Star Wars: Rise of the Resistance
      2: [28.35630, -81.56290], // Slinky Dog Dash (Toy Story Land)
      3: [28.36006, -81.55983], // Tower of Terror (Sunset Blvd)
      4: [28.35960, -81.56150], // Rock 'n' Roller Coaster
      5: [28.35620, -81.56050], // Mickey & Minnie's Runaway Railway
      6: [28.35955, -81.55825], // Fantasmic! Amphitheater
    },
  },
  'animal-kingdom': {
    center: [28.3580, -81.5906],
    zoom: 16,
    officialMapUrl: 'https://disneyworld.disney.go.com/destinations/animal-kingdom/',
    officialLabel: 'Página oficial Animal Kingdom',
    attractionCoords: {
      1: [28.35540, -81.59210], // Avatar Flight of Passage
      2: [28.36080, -81.59360], // Kilimanjaro Safaris
      3: [28.35820, -81.58630], // Expedition Everest
      4: [28.35890, -81.59285], // Festival of the Lion King
      5: [28.35540, -81.59150], // Na'vi River Journey
      6: [28.35595, -81.59180], // Satu'li Canteen
    },
  },
  'islands-of-adventure': {
    center: [28.4718, -81.4715],
    zoom: 16,
    officialMapUrl: 'https://www.universalorlando.com/web/en/us/theme-parks/islands-of-adventure',
    officialLabel: 'Mapa oficial Islands of Adventure',
    attractionCoords: {
      1: [28.47300, -81.47300], // Hagrid's Motorbike Adventure
      2: [28.47127, -81.47199], // VelociCoaster
      3: [28.47117, -81.46842], // Incredible Hulk Coaster
      4: [28.47260, -81.47350], // Forbidden Journey (Hogwarts)
      5: [28.46990, -81.46960], // Spider-Man
      6: [28.47380, -81.47240], // Hogwarts Express Station
    },
  },
  'universal-studios': {
    center: [28.4774, -81.4692],
    zoom: 16,
    officialMapUrl: 'https://www.universalorlando.com/web/en/us/theme-parks/universal-studios-florida',
    officialLabel: 'Mapa oficial Universal Studios',
    attractionCoords: {
      1: [28.48028, -81.47000], // Escape from Gringotts (Diagon Alley)
      2: [28.47686, -81.46999], // Revenge of the Mummy
      3: [28.47545, -81.46755], // The Bourne Stuntacular
      4: [28.47640, -81.46840], // Transformers 3D
      5: [28.47875, -81.46735], // Men in Black / Simpsons
      6: [28.47965, -81.46985], // Florean Fortescue (Diagon Alley)
    },
  },
  seaworld: {
    center: [28.4106, -81.4614],
    zoom: 16,
    officialMapUrl: 'https://seaworld.com/orlando/park-info/theme-park-map/',
    officialLabel: 'Mapa oficial SeaWorld Orlando',
    attractionCoords: {
      1: [28.40950, -81.46120], // Mako
      2: [28.41180, -81.46190], // Manta
      3: [28.41090, -81.46390], // Pipeline: The Surf Coaster
      4: [28.41080, -81.46250], // Orca Encounter
      5: [28.41190, -81.45990], // Penguin Trek / Antártica
      6: [28.40930, -81.46080], // Sesame Street Land
    },
  },
  'discovery-cove': {
    center: [28.4055, -81.4645],
    zoom: 17,
    officialMapUrl: 'https://discoverycove.com/orlando/park-info/map/',
    officialLabel: 'Mapa oficial Discovery Cove',
    attractionCoords: {
      1: [28.40575, -81.46510], // Dolphin Lagoon
      2: [28.40515, -81.46380], // Grand Reef
      3: [28.40605, -81.46435], // Wind-Away River
      4: [28.40590, -81.46345], // Explorer's Aviary
      5: [28.40490, -81.46470], // Restaurante All-Inclusive
    },
  },
  legoland: {
    center: [27.9892, -81.6899],
    zoom: 16,
    officialMapUrl: 'https://www.legoland.com/florida/map-explore/park-map/',
    officialLabel: 'Mapa oficial LEGOLAND Florida',
    attractionCoords: {
      1: [27.99120, -81.69150], // The Dragon Coaster
      2: [27.98930, -81.68960], // Miniland USA
      3: [27.98850, -81.68840], // Masters of Flight
      4: [27.98795, -81.69120], // Pirate's Cove
    },
  },
  'disney-springs': {
    center: [28.3705, -81.5190],
    zoom: 16,
    officialMapUrl: 'https://www.disneysprings.com/',
    officialLabel: 'Guia oficial Disney Springs',
    attractionCoords: {
      1: [28.37279, -81.51680], // World of Disney
      2: [28.36751, -81.52079], // Aerophile Balloon
      3: [28.37024, -81.51792], // The Boathouse / Town Center
      4: [28.36940, -81.52180], // Drawn to Life (Cirque du Soleil)
    },
  },
  'icon-park': {
    center: [28.4432, -81.4685],
    zoom: 17,
    officialMapUrl: 'https://iconparkorlando.com/map/',
    officialLabel: 'Mapa oficial ICON Park',
    attractionCoords: {
      1: [28.44290, -81.46820], // The Wheel
      2: [28.44365, -81.46875], // SEA LIFE Aquarium
      3: [28.44340, -81.46895], // Madame Tussauds
      4: [28.44295, -81.46910], // Jantar no Calçadão
    },
  },
};

export const PUBLIC_TILE_LAYERS = {
  street: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
    maxZoom: 19,
  },
} as const;

export type MapBaseLayer = keyof typeof PUBLIC_TILE_LAYERS;
