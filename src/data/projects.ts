/* ─────────── TYPES ─────────── */
export interface ProjectFact {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  sector: string;
  location: string;
  year: string;
  status: 'Completed' | 'In progress';
  tagline: string;
  description: string;
  overview: string[];
  role: string;
  highlight: string;
  facts: ProjectFact[];
  services: string[];
  client?: string;
}

/* ─────────── DATA ─────────── */
export const projects: Project[] = [
  {
    id: 'sydney-opera',
    title: 'Sydney Opera House',
    sector: 'Buildings',
    location: 'Sydney, Australia',
    year: '1973',
    status: 'Completed',
    tagline: 'A roof nobody thought could be built.',
    description: 'A shell-roof structure nobody thought could be engineered, now a UNESCO World Heritage site.',
    overview: [
      `When Jørn Utzon won the competition to design the Sydney Opera House in 1957, he handed the world a set of sketches no engineer knew how to build. The shells — swooping, thin, seemingly weightless — defied the structural assumptions of the day.`,
      `Arup's engineers spent years on the problem before landing on the "spherical solution": every shell would be cut from the same imagined sphere, which meant the complex geometry could be rationalised into repeatable precast components. It's still the reason the building looks the way it does.`,
      `The Opera House opened in 1973, sixteen years after work began. In 2007 it was inscribed as a UNESCO World Heritage site — one of the few buildings of the modern era to receive that recognition.`
    ],
    role: 'Structural and civil engineering',
    highlight: 'World-first structural analysis',
    facts: [
      { label: 'Roof shells', value: '2,194 precast ribs' },
      { label: 'Largest span', value: '75 m' },
      { label: 'Construction', value: '1959–1973' },
      { label: 'Heritage listing', value: 'UNESCO, 2007' }
    ],
    services: ['Structural engineering', 'Civil engineering', 'Marine engineering', 'Acoustic design'],
    client: 'New South Wales Government'
  },
  {
    id: 'birds-nest',
    title: "Bird's Nest Stadium",
    sector: 'Buildings',
    location: 'Beijing, China',
    year: '2008',
    status: 'Completed',
    tagline: 'A 42,000-tonne steel lattice that looks weightless.',
    description: 'A 42,000-tonne steel lattice woven into a stadium that looks weightless.',
    overview: [
      `The National Stadium in Beijing was designed as a woven nest — an irregular lattice of steel beams that appears to interlock around a bowl of seating. Making it stand up was a puzzle that took years to solve.`,
      `Arup's structural engineers worked on how to distribute loads across an apparently random pattern of members, balancing 42,000 tonnes of steel against seismic requirements and a fixed construction schedule.`,
      `Completed for the Beijing 2008 Olympic Games, the stadium has since become one of the most recognisable pieces of contemporary architecture — proof that structural logic and symbolic form don't have to fight.`
    ],
    role: 'Structural engineering, fire engineering, façade design',
    highlight: '42,000 tonnes of steel',
    facts: [
      { label: 'Steel', value: '42,000 tonnes' },
      { label: 'Seating', value: '91,000' },
      { label: 'Roof span', value: '333 m' },
      { label: 'Event', value: 'Beijing 2008 Olympics' }
    ],
    services: ['Structural engineering', 'Fire engineering', 'Façade engineering']
  },
  {
    id: 'elizabeth-line',
    title: 'Elizabeth Line',
    sector: 'Transport',
    location: 'London, UK',
    year: '2022',
    status: 'Completed',
    tagline: '118 km of new rail tunnelled under one of the world’s densest cities.',
    description: 'A 118 km rail line tunnelled beneath one of the densest cities in the world.',
    overview: [
      `The Elizabeth Line runs east-west beneath central London — a new railway threading through existing tunnels, utilities, archaeological deposits, and some of the most congested ground in Europe.`,
      `Arup provided tunnel engineering, geotechnical analysis, and systems integration across the central section. Every station box was dug out from beneath the surrounding city while keeping above-ground life intact.`,
      `The line opened in phases from 2022. It's the largest single addition to London's transport network in decades, and it took a generation of engineering to deliver.`
    ],
    role: 'Tunnel engineering, geotechnical engineering, systems integration, acoustics',
    highlight: '118 km of new rail',
    facts: [
      { label: 'Route length', value: '118 km' },
      { label: 'New tunnels', value: '42 km' },
      { label: 'Stations served', value: '41' },
      { label: 'Central stations', value: '10 new' }
    ],
    services: ['Tunnel engineering', 'Geotechnical engineering', 'Systems integration', 'Acoustic design']
  },
  {
    id: 'north-sea-wind',
    title: 'North Sea Wind Cluster',
    sector: 'Energy',
    location: 'North Sea',
    year: '2024',
    status: 'In progress',
    tagline: 'Grid-scale offshore wind built for 25 years in open sea.',
    description: 'Grid-scale offshore wind engineering designed for 25-year service life in harsh conditions.',
    overview: [
      `A cluster of offshore wind turbines installed in the North Sea, designed to deliver over a gigawatt of power into the European grid and withstand decades of open-sea loading.`,
      `Arup's marine and structural engineers developed the foundation designs, modelled the loads from wind, wave, and current, and coordinated grid connection and array cabling.`,
      `The project is part of a wider programme to make offshore wind bankable at the gigawatt scale — one of the critical pieces of the low-carbon transition.`
    ],
    role: 'Foundation design, marine engineering, grid connection',
    highlight: '1.2 GW capacity',
    facts: [
      { label: 'Capacity', value: '1.2 GW' },
      { label: 'Turbines', value: '84' },
      { label: 'Homes powered', value: '~850,000' },
      { label: 'Design life', value: '25 years' }
    ],
    services: ['Foundation design', 'Marine engineering', 'Electrical engineering', 'Grid connection']
  },
  {
    id: 'thames-flood',
    title: 'Thames Flood Resilience',
    sector: 'Water',
    location: 'London, UK',
    year: '2030',
    status: 'In progress',
    tagline: 'A next-generation flood defence strategy for 1.4 million people.',
    description: 'A next-generation flood defence strategy protecting 1.4 million people.',
    overview: [
      `Sea levels are rising, and the Thames Barrier was designed for a climate that no longer exists. This programme sets out a strategic response for London's tidal flood risk through the end of the century.`,
      `Arup's hydraulic modellers and resilience planners modelled storm surge scenarios, asset vulnerability, and the cost of inaction. The strategy proposes a phased set of interventions — upgraded defences, new flood gates, and adaptive planning triggers.`,
      `If delivered, it will protect 1.4 million people and hundreds of billions of pounds of infrastructure from tidal flooding over the next 75 years.`
    ],
    role: 'Hydraulic modelling, flood risk assessment, resilience planning, digital twins',
    highlight: '1.4 million people protected',
    facts: [
      { label: 'People protected', value: '1.4 million' },
      { label: 'Assets protected', value: '£275bn' },
      { label: 'Tidal range', value: '7 m' },
      { label: 'Strategy horizon', value: '2100' }
    ],
    services: ['Hydraulic modelling', 'Flood risk assessment', 'Resilience planning', 'Digital twins']
  },
  {
    id: 'eco-district',
    title: 'Harbour Eco-District',
    sector: 'Cities',
    location: 'Singapore',
    year: '2026',
    status: 'In progress',
    tagline: 'A district that cools itself, harvests rain, and restores habitat.',
    description: 'A master-planned district that cools itself, harvests rainwater, and restores coastal habitat.',
    overview: [
      `A master plan for a new mixed-use district built around the site's natural systems rather than against them — its waterways, its sea breezes, its coastal ecology.`,
      `Arup's planners, ecologists, and microclimate specialists worked from the first sketch to shape building heights, orientation, and public space around the flows of air and water. The result is a district designed to be cooler than its surroundings, harvest most of its own water, and give back more habitat than it takes.`,
      `Targets include net-zero operational carbon and a measurable gain in coastal biodiversity across the site's boundary.`
    ],
    role: 'Master planning, microclimate analysis, sustainability strategy, marine ecology',
    highlight: 'Net-zero master plan',
    facts: [
      { label: 'Site area', value: '42 hectares' },
      { label: 'Homes', value: '8,500' },
      { label: 'Carbon target', value: 'Net zero' },
      { label: 'Habitat restored', value: '6 ha of mangroves' }
    ],
    services: ['Master planning', 'Microclimate analysis', 'Sustainability strategy', 'Marine ecology']
  }
];

export const sectors: string[] = ['All', ...new Set(projects.map((p) => p.sector))];
