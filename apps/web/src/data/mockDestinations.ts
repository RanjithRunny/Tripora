export type Continent = 'Asia' | 'Europe' | 'North America' | 'Oceania';

export type MockCity = {
  slug: string;
  name: string;
  summary: string;
  image: string;
};

export type MockDish = {
  slug: string;
  name: string;
  country: string;
  description: string;
  image: string;
};

export type MockCountry = {
  slug: string;
  name: string;
  continent: Continent;
  tagline: string;
  image: string;
  accent: string;
  cities: MockCity[];
};

export const mockCountries: MockCountry[] = [
  {
    slug: 'india',
    name: 'India',
    continent: 'Asia',
    tagline: 'Colour, ceremony and centuries of flavour',
    image:
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85',
    accent: 'Amber',
    cities: [
      {
        slug: 'jaipur',
        name: 'Jaipur',
        summary: 'Palaces, bazaars and pink-stone heritage.',
        image:
          'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'varanasi',
        name: 'Varanasi',
        summary: 'A profound meeting of river, ritual and history.',
        image:
          'https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'china',
    name: 'China',
    continent: 'Asia',
    tagline: 'Ancient dynasties and dazzling modern cities',
    image:
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=85',
    accent: 'Red',
    cities: [
      {
        slug: 'beijing',
        name: 'Beijing',
        summary: 'Imperial landmarks and bold neighbourhood food.',
        image:
          'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'shanghai',
        name: 'Shanghai',
        summary: 'Art Deco avenues and a futuristic skyline.',
        image:
          'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    continent: 'Europe',
    tagline: 'Storied landscapes, cities and coastlines',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85',
    accent: 'Indigo',
    cities: [
      {
        slug: 'london',
        name: 'London',
        summary: 'World museums, parks and creative districts.',
        image:
          'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'edinburgh',
        name: 'Edinburgh',
        summary: 'A dramatic old town beneath castle rock.',
        image:
          'https://images.unsplash.com/photo-1506377585622-bedcbb5a1b8c?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'japan',
    name: 'Japan',
    continent: 'Asia',
    tagline: 'Quiet rituals meet future-facing design',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85',
    accent: 'Crimson',
    cities: [
      {
        slug: 'kyoto',
        name: 'Kyoto',
        summary: 'Temple gardens, craft and seasonal cuisine.',
        image:
          'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'tokyo',
        name: 'Tokyo',
        summary: 'Neighbourhood energy and precise modern culture.',
        image:
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'italy',
    name: 'Italy',
    continent: 'Europe',
    tagline: 'Art, appetite and the art of living',
    image:
      'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1200&q=85',
    accent: 'Terracotta',
    cities: [
      {
        slug: 'rome',
        name: 'Rome',
        summary: 'Ancient streets and a layered modern life.',
        image:
          'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'florence',
        name: 'Florence',
        summary: 'Renaissance art, hill towns and Tuscan flavour.',
        image:
          'https://images.unsplash.com/photo-1543429776-2782fc5869a9?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'united-states',
    name: 'United States',
    continent: 'North America',
    tagline: 'From iconic skylines to open horizons',
    image:
      'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200&q=85',
    accent: 'Ocean',
    cities: [
      {
        slug: 'new-york',
        name: 'New York',
        summary: 'Culture, neighbourhoods and relentless motion.',
        image:
          'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'san-francisco',
        name: 'San Francisco',
        summary: 'Pacific light, hills and inventive food.',
        image:
          'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'switzerland',
    name: 'Switzerland',
    continent: 'Europe',
    tagline: 'Alpine calm, village warmth and precision',
    image:
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1200&q=85',
    accent: 'Alpine',
    cities: [
      {
        slug: 'zurich',
        name: 'Zürich',
        summary: 'Lake light, galleries and refined neighbourhoods.',
        image:
          'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'lucerne',
        name: 'Lucerne',
        summary: 'Waterfront charm framed by the Alps.',
        image:
          'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    continent: 'Asia',
    tagline: 'Rainforest, islands and rich crossroads cuisine',
    image:
      'https://images.unsplash.com/photo-1596422846543-75c6fc197f?auto=format&fit=crop&w=1200&q=85',
    accent: 'Emerald',
    cities: [
      {
        slug: 'kuala-lumpur',
        name: 'Kuala Lumpur',
        summary: 'Towering modernity and vibrant street markets.',
        image:
          'https://images.unsplash.com/photo-1596422846543-75c6fc197f?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'george-town',
        name: 'George Town',
        summary: 'Heritage streets and a celebrated food culture.',
        image:
          'https://images.unsplash.com/photo-1542640244-7e672d6cef?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'united-arab-emirates',
    name: 'United Arab Emirates',
    continent: 'Asia',
    tagline: 'Desert horizons and ambitious city stories',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    accent: 'Gold',
    cities: [
      {
        slug: 'dubai',
        name: 'Dubai',
        summary: 'Coastal design, souks and desert escapes.',
        image:
          'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'abu-dhabi',
        name: 'Abu Dhabi',
        summary: 'Island culture and ambitious contemporary landmarks.',
        image:
          'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'australia',
    name: 'Australia',
    continent: 'Oceania',
    tagline: 'Sunlit cities, wild nature and ocean edges',
    image:
      'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=85',
    accent: 'Coral',
    cities: [
      {
        slug: 'sydney',
        name: 'Sydney',
        summary: 'Harbour days and dynamic coastal culture.',
        image:
          'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'melbourne',
        name: 'Melbourne',
        summary: 'Laneways, sport, coffee and creative energy.',
        image:
          'https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    continent: 'Oceania',
    tagline: 'Wild landscapes and warm welcome',
    image:
      'https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1200&q=85',
    accent: 'Fern',
    cities: [
      {
        slug: 'auckland',
        name: 'Auckland',
        summary: 'Harbourside neighbourhoods and volcanic islands.',
        image:
          'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=900&q=85',
      },
      {
        slug: 'queenstown',
        name: 'Queenstown',
        summary: 'Alpine drama and adventures beside Lake Wakatipu.',
        image:
          'https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
];

export const mockDishes: MockDish[] = [
  {
    slug: 'masala-dosa',
    name: 'Masala Dosa',
    country: 'India',
    description: 'A crisp fermented crepe with warmly spiced potato filling.',
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'xiaolongbao',
    name: 'Xiaolongbao',
    country: 'China',
    description: 'Delicate soup dumplings folded with care.',
    image:
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'ramen',
    name: 'Ramen',
    country: 'Japan',
    description: 'A deeply regional bowl of broth, noodles and craft.',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'pasta-fresca',
    name: 'Fresh Pasta',
    country: 'Italy',
    description: 'Simple regional pasta shaped for seasonal sauces.',
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85',
  },
];

export function getCountry(slug: string) {
  return mockCountries.find((country) => country.slug === slug);
}

export function getCity(countrySlug: string, citySlug: string) {
  return getCountry(countrySlug)?.cities.find((city) => city.slug === citySlug);
}
