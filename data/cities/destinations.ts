export interface Destination {
  slug: string;
  name: string;
  region: string;
  description: string;
  longDescription: string;
  image: string;
  rating: number;
  priceStart: string;
  attractions: string[];
  features: string[]; // e.g. "Direct Flight", "Visa Free"
}

export const destinations: Destination[] = [
  // Europe
  {
    slug: "paris",
    name: "Paris",
    region: "Europe",
    description: "The City of Light, synonymous with romance, art, and gastronomy.",
    longDescription: "Paris is a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine. Beyond such landmarks as the Eiffel Tower and the 12th-century, Gothic Notre-Dame cathedral, the city is known for its cafe culture and designer boutiques along the Rue du Faubourg Saint-Honoré.",
    image: "/paris.webp", 
    rating: 4.8,
    priceStart: "$1,800",
    attractions: ["Eiffel Tower", "Louvre Museum", "Notre-Dame", "Montmartre"],
    features: ["Romantic Getaway", "Museum Pass Included", "Michelin Dining"],
  },
  {
    slug: "rome",
    name: "Rome",
    region: "Europe",
    description: "The Eternal City, where ancient history meets modern Italian life.",
    longDescription: "Rome is the capital city and a special comune of Italy, as well as the capital of the Lazio region. It has been a major human settlement for almost three millennia. With 2,860,009 residents in 1,285 km², it is also the country's most populated commune.",
    image: "/rome.webp", 
    rating: 4.7,
    priceStart: "$1,600",
    attractions: ["Colosseum", "Vatican City", "Pantheon", "Trevi Fountain"],
    features: ["Historic Tours", "Culinary Workshops", "Skip-the-line Access"],
  },
  {
    slug: "london",
    name: "London",
    region: "Europe",
    description: "A 21st-century city with history stretching back to Roman times.",
    longDescription: "London, the capital of England and the United Kingdom, is a 21st-century city with history stretching back to Roman times. At its center stand the imposing Houses of Parliament, the iconic 'Big Ben' clock tower and Westminster Abbey, site of British monarch coronations.",
    image: "/london.webp", 
    rating: 4.6,
    priceStart: "$1,900",
    attractions: ["British Museum", "Tower of London", "Buckingham Palace", "London Eye"],
    features: ["Royal Palaces", "West End Shows", "River Thames Cruise"],
  },
  {
      slug: "santorini",
      name: "Santorini",
      region: "Europe",
      description: "One of the Cyclades islands in the Aegean Sea.",
      longDescription: "Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera.",
      image: "/santorini.webp",
      rating: 4.9,
      priceStart: "$2,200",
      attractions: ["Oia", "Fira", "Red Beach", "Akrotiri"],
      features: ["Sunset Views", "Wine Tasting", "Volcanic Beaches"],
  },
  
  // Asia
  {
    slug: "tokyo",
    name: "Tokyo",
    region: "Asia",
    description: "Japan's busy capital, mixes the ultramodern and the traditional.",
    longDescription: "Tokyo, Japan's busy capital, mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples. The opulent Meiji Shinto Shrine is known for its towering gate and surrounding woods. The Imperial Palace sits amid large public gardens.",
    image: "/kyoto.webp", 
    rating: 4.9,
    priceStart: "$2,100",
    attractions: ["Senso-ji", "Shibuya Crossing", "Tokyo Tower", "Meiji Shrine"],
    features: ["Tech & Tradition", "Sushi Masterclass", "Private Guides"],
  },
  {
      slug: "bali",
      name: "Bali",
      region: "Asia",
      description: "An Indonesian island known for its iconic rice paddies.",
      longDescription: "Bali is an Indonesian island known for its iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliff-side Uluwatu Temple. To the south, the beachside city of Kuta has lively bars, while Seminyak, Sanur and Nusa Dua are popular resort towns.",
      image: "/bali.webp",
      rating: 4.7,
      priceStart: "$1,200",
      attractions: ["Uluwatu Temple", "Ubud Monkey Forest", "Tegallalang Rice Terrace", "Seminyak"],
      features: ["Tropical Paradise", "Yoga Retreats", "Surfing"],
  },
  {
    slug: "dubai",
    name: "Dubai",
    region: "Asia",
    description: "Known for luxury shopping, ultramodern architecture and nightlife.",
    longDescription: "Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline. At its foot lies Dubai Fountain, with jets and lights choreographed to music.",
    image: "/dubai.webp",
    rating: 4.8,
    priceStart: "$1,500",
    attractions: ["Burj Khalifa", "The Dubai Mall", "Palm Jumeirah", "Desert Safari"],
    features: ["Luxury Shopping", "Desert Glamping", "Skydiving"],
  },

  // Americas
  {
    slug: "new-york",
    name: "New York",
    region: "Americas",
    description: "Comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean.",
    longDescription: "New York City comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean. At its core is Manhattan, a densely populated borough that’s among the world’s major commercial, financial and cultural centers. Its iconic sites include skyscrapers such as the Empire State Building and sprawling Central Park.",
    image: "/new_york.webp",
    rating: 4.7,
    priceStart: "$1,700",
    attractions: ["Central Park", "Statue of Liberty", "Empire State Building", "Times Square"],
    features: ["Broadway Shows", "Helicopter Layout", "Food Tours"],
  },
  {
      slug: "los-angeles",
      name: "Los Angeles",
      region: "Americas",
      description: "A sprawling Southern California city and the center of the nation’s film and television industry.",
      longDescription: "Los Angeles is a sprawling Southern California city and the center of the nation’s film and television industry. Near its iconic Hollywood sign, studios such as Paramount Pictures, Universal and Warner Brothers offer behind-the-scenes tours. On Hollywood Boulevard, TCL Chinese Theatre displays celebrities’ hand- and footprints, the Walk of Fame honors thousands of luminaries and vendors sell maps to stars’ homes.",
      image: "/los_angeles.webp",
      rating: 4.6,
      priceStart: "$1,800",
      attractions: ["Hollywood Sign", "Santa Monica Pier", "Griffith Observatory", "Universal Studios"],
      features: ["Celebrity Tours", "Beach Life", "Theme Parks"],
  },
  {
      slug: "cancun",
      name: "Cancun",
      region: "Americas",
      description: "A Mexican city on the Yucatán Peninsula bordering the Caribbean Sea.",
      longDescription: "Cancún, a Mexican city on the Yucatán Peninsula bordering the Caribbean Sea, is known for its beaches, numerous resorts and nightlife. It’s composed of 2 distinct areas: the more traditional downtown area, El Centro, and Zona Hotelera, a long, beachfront strip of high-rise hotels, nightclubs, shops and restaurants.",
      image: "/cancun.webp",
      rating: 4.8,
      priceStart: "$1,300",
      attractions: ["Chichen Itza", "Isla Mujeres", "Xcaret Park", "Tulum Ruins"],
      features: ["All-Inclusive Resorts", "Mayan Ruins", "Snorkeling"],
  },
  {
      slug: "rio-de-janeiro",
      name: "Rio de Janeiro",
      region: "Americas",
      description: "A huge seaside city in Brazil, famed for its Copacabana and Ipanema beaches.",
      longDescription: "Rio de Janeiro is a huge seaside city in Brazil, famed for its Copacabana and Ipanema beaches, 38m Christ the Redeemer statue atop Mount Corcovado and for Sugarloaf Mountain, a granite peak with cable cars to its summit. The city is also known for its sprawling favelas (shanty towns). Its raucous Carnaval festival, featuring parade floats, flamboyant costumes and samba dancers, is considered the world’s largest.",
      image: "/rio_de_janeiro.webp",
      rating: 4.7,
      priceStart: "$1,600",
      attractions: ["Christ the Redeemer", "Sugarloaf Mountain", "Copacabana Beach", "Tijuca National Park"],
      features: ["Samba Classes", "Favela Tours", "Cable Car Rides"],
  },
  
  // Oceania
  {
      slug: "sydney",
      name: "Sydney",
      region: "Oceania",
      description: "Capital of New South Wales and one of Australia's largest cities.",
      longDescription: "Sydney, capital of New South Wales and one of Australia's largest cities, is best known for its harbourfront Sydney Opera House, with a distinctive sail-like design. Massive Darling Harbour and the smaller Circular Quay port are hubs of waterside life, with the arched Harbour Bridge and esteemed Royal Botanic Garden nearby.",
      image: "/sydney.webp",
      rating: 4.8,
      priceStart: "$2,300",
      attractions: ["Sydney Opera House", "Bondi Beach", "Sydney Harbour Bridge", "Taronga Zoo"],
      features: ["Harbour Cruises", "Coastal Walks", "Surfing Lessons"],
  },
];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug.toLowerCase() === slug.toLowerCase());
}
