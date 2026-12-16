import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = {
  [_ in K]?: never;
};
export type Incremental<T> =
  T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
};

export type Attraction = {
  __typename?: 'Attraction';
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  rank: Scalars['Int']['output'];
  source?: Maybe<Source>;
  verificationStatus: VerificationStatus;
};

export type BestVisitMonth = {
  __typename?: 'BestVisitMonth';
  id: Scalars['ID']['output'];
  month: Scalars['Int']['output'];
  rank: Scalars['Int']['output'];
  reason?: Maybe<Scalars['String']['output']>;
  source?: Maybe<Source>;
  verificationStatus: VerificationStatus;
};

export type City = {
  __typename?: 'City';
  attractions: Array<Attraction>;
  bestVisitMonths: Array<BestVisitMonth>;
  budgets: Array<DailyBudget>;
  climates: Array<MonthlyClimate>;
  country: Country;
  dishes: Array<CityDish>;
  id: Scalars['ID']['output'];
  images: Array<MediaAsset>;
  insights: Array<TravelInsight>;
  latitude?: Maybe<Scalars['Float']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  point?: Maybe<MapPoint>;
  slug: Scalars['String']['output'];
  source?: Maybe<Source>;
  summary: Scalars['String']['output'];
  timezone?: Maybe<Scalars['String']['output']>;
  verificationStatus: VerificationStatus;
};

export type CityDish = {
  __typename?: 'CityDish';
  dish: Dish;
  isFeatured: Scalars['Boolean']['output'];
  rank: Scalars['Int']['output'];
};

export type CityWeather = {
  __typename?: 'CityWeather';
  condition: Scalars['String']['output'];
  days: Array<WeatherDay>;
  feelsLike: Scalars['Float']['output'];
  fetchedAt: Scalars['String']['output'];
  humidity: Scalars['Int']['output'];
  observedAt: Scalars['String']['output'];
  source: Scalars['String']['output'];
  stale: Scalars['Boolean']['output'];
  temperature: Scalars['Float']['output'];
  timezone: Scalars['String']['output'];
  windSpeed: Scalars['Float']['output'];
};

export type ClimateAverage = {
  __typename?: 'ClimateAverage';
  high: Scalars['Float']['output'];
  low: Scalars['Float']['output'];
  month: Scalars['Int']['output'];
  rainfall: Scalars['Float']['output'];
};

export type ClimateHistory = {
  __typename?: 'ClimateHistory';
  fetchedAt: Scalars['String']['output'];
  months: Array<ClimateAverage>;
  period: Scalars['String']['output'];
  source: Scalars['String']['output'];
};

export type Country = {
  __typename?: 'Country';
  cities: Array<City>;
  continent: Scalars['String']['output'];
  currencyCode: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  images: Array<MediaAsset>;
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  source?: Maybe<Source>;
  tagline?: Maybe<Scalars['String']['output']>;
  verificationStatus: VerificationStatus;
};

export type CuisineProfile = {
  __typename?: 'CuisineProfile';
  allergens?: Maybe<ReviewedNote>;
  dietary?: Maybe<Scalars['String']['output']>;
  ingredients: Array<Scalars['String']['output']>;
  localName?: Maybe<Scalars['String']['output']>;
  origin?: Maybe<Scalars['String']['output']>;
  price?: Maybe<LocalPrice>;
  significance?: Maybe<Scalars['String']['output']>;
  verificationStatus: VerificationStatus;
};

export type DailyBudget = {
  __typename?: 'DailyBudget';
  accommodationMaxMinor: Scalars['Int']['output'];
  accommodationMinMinor: Scalars['Int']['output'];
  currencyCode: Scalars['String']['output'];
  effectiveFrom?: Maybe<Scalars['String']['output']>;
  foodMaxMinor: Scalars['Int']['output'];
  foodMinMinor: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  methodology?: Maybe<Scalars['String']['output']>;
  source?: Maybe<Source>;
  validUntil?: Maybe<Scalars['String']['output']>;
  verificationStatus: VerificationStatus;
  verifiedAt?: Maybe<Scalars['String']['output']>;
};

export type Diet = 'HALAL' | 'VEGAN' | 'VEGETARIAN';

export type DiscoveryInput = {
  continent?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  diet?: InputMaybe<Diet>;
  kind?: InputMaybe<SearchKind>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  maximum?: InputMaybe<Scalars['Float']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  saved?: InputMaybe<Array<Scalars['String']['input']>>;
  sort?: InputMaybe<DiscoverySort>;
  style?: InputMaybe<TravelStyle>;
};

export type DiscoveryItem = {
  __typename?: 'DiscoveryItem';
  currency?: Maybe<Scalars['String']['output']>;
  daily?: Maybe<Scalars['Float']['output']>;
  kind: SearchKind;
  location?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  path: Scalars['String']['output'];
  verificationStatus: VerificationStatus;
};

export type DiscoveryPage = {
  __typename?: 'DiscoveryPage';
  items: Array<DiscoveryItem>;
  points: Array<MapPoint>;
  total: Scalars['Int']['output'];
};

export type DiscoverySort = 'BUDGET' | 'EDITORIAL' | 'NAME';

export type Dish = {
  __typename?: 'Dish';
  cities: Array<City>;
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  images: Array<MediaAsset>;
  name: Scalars['String']['output'];
  profile?: Maybe<CuisineProfile>;
  slug: Scalars['String']['output'];
  source?: Maybe<Source>;
  verificationStatus: VerificationStatus;
};

export type ExchangeRate = {
  __typename?: 'ExchangeRate';
  date: Scalars['String']['output'];
  quote: Scalars['String']['output'];
  rate: Scalars['Float']['output'];
};

export type ExchangeSnapshot = {
  __typename?: 'ExchangeSnapshot';
  fetchedAt: Scalars['String']['output'];
  provider: Scalars['String']['output'];
  rates: Array<ExchangeRate>;
  stale: Scalars['Boolean']['output'];
};

export type LicenceStatus = 'RIGHTS_CLEARED' | 'UNKNOWN' | 'UNLICENSED';

export type LocalPrice = {
  __typename?: 'LocalPrice';
  amountMinor: Scalars['Int']['output'];
  citySlug: Scalars['String']['output'];
  currencyCode: Scalars['String']['output'];
  reviewedAt: Scalars['String']['output'];
  sourceUrl: Scalars['String']['output'];
};

export type MapPoint = {
  __typename?: 'MapPoint';
  country: Scalars['Boolean']['output'];
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  path: Scalars['String']['output'];
};

export type MediaAsset = {
  __typename?: 'MediaAsset';
  altText: Scalars['String']['output'];
  attribution: Scalars['String']['output'];
  caption?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  licenceName?: Maybe<Scalars['String']['output']>;
  licenceStatus: LicenceStatus;
  licenceUrl?: Maybe<Scalars['String']['output']>;
  photographer?: Maybe<Scalars['String']['output']>;
  source?: Maybe<Source>;
  thumbnailUrl?: Maybe<Scalars['String']['output']>;
  url: Scalars['String']['output'];
  verificationStatus: VerificationStatus;
};

export type MonthlyClimate = {
  __typename?: 'MonthlyClimate';
  averageHighCelsiusTenths?: Maybe<Scalars['Int']['output']>;
  averageLowCelsiusTenths?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  month: Scalars['Int']['output'];
  rainfallMillimetres?: Maybe<Scalars['Int']['output']>;
  source?: Maybe<Source>;
  verificationStatus: VerificationStatus;
};

export type Query = {
  __typename?: 'Query';
  budgetCities: Array<City>;
  cities: Array<City>;
  city?: Maybe<City>;
  cityBudget: Array<DailyBudget>;
  cityClimate: Array<MonthlyClimate>;
  cityWeather?: Maybe<CityWeather>;
  climateHistory?: Maybe<ClimateHistory>;
  countries: Array<Country>;
  country?: Maybe<Country>;
  discovery: DiscoveryPage;
  dish?: Maybe<Dish>;
  dishes: Array<Dish>;
  exchangeRates?: Maybe<ExchangeSnapshot>;
  search: Array<SearchResult>;
};

export type QueryCitiesArgs = {
  countrySlug?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Sort>;
};

export type QueryCityArgs = {
  citySlug: Scalars['String']['input'];
  countrySlug: Scalars['String']['input'];
};

export type QueryCityBudgetArgs = {
  citySlug: Scalars['String']['input'];
  countrySlug: Scalars['String']['input'];
  currencyCode?: InputMaybe<Scalars['String']['input']>;
};

export type QueryCityClimateArgs = {
  citySlug: Scalars['String']['input'];
  countrySlug: Scalars['String']['input'];
};

export type QueryCityWeatherArgs = {
  citySlug: Scalars['String']['input'];
  countrySlug: Scalars['String']['input'];
};

export type QueryClimateHistoryArgs = {
  citySlug: Scalars['String']['input'];
  countrySlug: Scalars['String']['input'];
};

export type QueryCountriesArgs = {
  continent?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Sort>;
};

export type QueryCountryArgs = {
  slug: Scalars['String']['input'];
};

export type QueryDiscoveryArgs = {
  input: DiscoveryInput;
};

export type QueryDishArgs = {
  slug: Scalars['String']['input'];
};

export type QueryDishesArgs = {
  citySlug?: InputMaybe<Scalars['String']['input']>;
  countrySlug?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Sort>;
};

export type QuerySearchArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
  sort?: InputMaybe<Sort>;
};

export type ReviewedNote = {
  __typename?: 'ReviewedNote';
  reviewedAt: Scalars['String']['output'];
  sourceUrl: Scalars['String']['output'];
  text: Scalars['String']['output'];
};

export type SearchKind = 'ATTRACTION' | 'CITY' | 'COUNTRY' | 'DISH';

export type SearchResult = {
  __typename?: 'SearchResult';
  countrySlug?: Maybe<Scalars['String']['output']>;
  kind: SearchKind;
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  source?: Maybe<Source>;
  verificationStatus: VerificationStatus;
};

export type Sort = 'ASC' | 'DESC';

export type Source = {
  __typename?: 'Source';
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  url: Scalars['String']['output'];
  verificationStatus: VerificationStatus;
};

export type TravelInsight = {
  __typename?: 'TravelInsight';
  advantage: Scalars['Boolean']['output'];
  body: Scalars['String']['output'];
  category: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  rank: Scalars['Int']['output'];
  source?: Maybe<Source>;
  title: Scalars['String']['output'];
  verificationStatus: VerificationStatus;
};

export type TravelStyle = 'Budget' | 'Comfortable' | 'Luxury';

export type VerificationStatus = 'DEMONSTRATION' | 'ESTIMATED' | 'VERIFIED';

export type WeatherDay = {
  __typename?: 'WeatherDay';
  condition: Scalars['String']['output'];
  date: Scalars['String']['output'];
  high: Scalars['Float']['output'];
  low: Scalars['Float']['output'];
  sunrise: Scalars['String']['output'];
  sunset: Scalars['String']['output'];
};

export type CoverFragment = {
  __typename?: 'MediaAsset';
  id: string;
  url: string;
  licenceStatus: LicenceStatus;
  attribution: string;
};

export type PlaceFragment = {
  __typename?: 'Country';
  id: string;
  name: string;
  slug: string;
  continent: string;
  verificationStatus: VerificationStatus;
  images: Array<{
    __typename?: 'MediaAsset';
    id: string;
    url: string;
    licenceStatus: LicenceStatus;
    attribution: string;
  }>;
};

export type FoodFragment = {
  __typename?: 'Dish';
  id: string;
  slug: string;
  name: string;
  description: string;
  verificationStatus: VerificationStatus;
  images: Array<{
    __typename?: 'MediaAsset';
    id: string;
    url: string;
    licenceStatus: LicenceStatus;
    attribution: string;
  }>;
};

export type HomeQueryVariables = Exact<{ [key: string]: never }>;

export type HomeQuery = {
  __typename?: 'Query';
  countries: Array<{
    __typename?: 'Country';
    id: string;
    name: string;
    slug: string;
    continent: string;
    verificationStatus: VerificationStatus;
    images: Array<{
      __typename?: 'MediaAsset';
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  }>;
  cities: Array<{
    __typename?: 'City';
    id: string;
    slug: string;
    name: string;
    verificationStatus: VerificationStatus;
    country: { __typename?: 'Country'; id: string; name: string; slug: string };
    images: Array<{
      __typename?: 'MediaAsset';
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  }>;
  dishes: Array<{
    __typename?: 'Dish';
    id: string;
    slug: string;
    name: string;
    description: string;
    verificationStatus: VerificationStatus;
    images: Array<{
      __typename?: 'MediaAsset';
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  }>;
};

export type CatalogueQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
}>;

export type CatalogueQuery = {
  __typename?: 'Query';
  countries: Array<{
    __typename?: 'Country';
    id: string;
    name: string;
    slug: string;
    continent: string;
    verificationStatus: VerificationStatus;
    images: Array<{
      __typename?: 'MediaAsset';
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  }>;
};

export type PhotoFragment = {
  __typename?: 'MediaAsset';
  altText: string;
  caption?: string | null;
  verificationStatus: VerificationStatus;
  id: string;
  url: string;
  licenceStatus: LicenceStatus;
  attribution: string;
};

export type DestinationCityFragment = {
  __typename?: 'City';
  id: string;
  name: string;
  slug: string;
  verificationStatus: VerificationStatus;
  summary: string;
  images: Array<{
    __typename?: 'MediaAsset';
    altText: string;
    caption?: string | null;
    verificationStatus: VerificationStatus;
    id: string;
    url: string;
    licenceStatus: LicenceStatus;
    attribution: string;
  }>;
};

export type CountryDetailQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;

export type CountryDetailQuery = {
  __typename?: 'Query';
  countries: Array<{
    __typename?: 'Country';
    id: string;
    name: string;
    slug: string;
    continent: string;
    verificationStatus: VerificationStatus;
  }>;
  dishes: Array<{
    __typename?: 'Dish';
    id: string;
    slug: string;
    name: string;
    verificationStatus: VerificationStatus;
  }>;
  country?: {
    __typename?: 'Country';
    tagline?: string | null;
    currencyCode: string;
    id: string;
    name: string;
    slug: string;
    continent: string;
    verificationStatus: VerificationStatus;
    source?: { __typename?: 'Source'; id: string; title: string } | null;
    cities: Array<{
      __typename?: 'City';
      id: string;
      name: string;
      slug: string;
      verificationStatus: VerificationStatus;
      summary: string;
      bestVisitMonths: Array<{
        __typename?: 'BestVisitMonth';
        month: number;
        verificationStatus: VerificationStatus;
      }>;
      images: Array<{
        __typename?: 'MediaAsset';
        altText: string;
        caption?: string | null;
        verificationStatus: VerificationStatus;
        id: string;
        url: string;
        licenceStatus: LicenceStatus;
        attribution: string;
      }>;
    }>;
    images: Array<{
      __typename?: 'MediaAsset';
      altText: string;
      caption?: string | null;
      verificationStatus: VerificationStatus;
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  } | null;
};

export type CityDetailQueryVariables = Exact<{
  countrySlug: Scalars['String']['input'];
  citySlug: Scalars['String']['input'];
}>;

export type CityDetailQuery = {
  __typename?: 'Query';
  city?: {
    __typename?: 'City';
    timezone?: string | null;
    id: string;
    name: string;
    slug: string;
    verificationStatus: VerificationStatus;
    summary: string;
    point?: {
      __typename?: 'MapPoint';
      name: string;
      path: string;
      latitude: number;
      longitude: number;
      country: boolean;
    } | null;
    source?: { __typename?: 'Source'; id: string; title: string } | null;
    country: {
      __typename?: 'Country';
      id: string;
      name: string;
      slug: string;
      cities: Array<{
        __typename?: 'City';
        id: string;
        name: string;
        slug: string;
        verificationStatus: VerificationStatus;
      }>;
    };
    dishes: Array<{
      __typename?: 'CityDish';
      rank: number;
      dish: {
        __typename?: 'Dish';
        id: string;
        slug: string;
        name: string;
        verificationStatus: VerificationStatus;
      };
    }>;
    attractions: Array<{
      __typename?: 'Attraction';
      id: string;
      name: string;
      description: string;
      verificationStatus: VerificationStatus;
    }>;
    budgets: Array<{
      __typename?: 'DailyBudget';
      id: string;
      currencyCode: string;
      accommodationMinMinor: number;
      accommodationMaxMinor: number;
      foodMinMinor: number;
      foodMaxMinor: number;
      verificationStatus: VerificationStatus;
      effectiveFrom?: string | null;
      verifiedAt?: string | null;
      validUntil?: string | null;
      methodology?: string | null;
      source?: { __typename?: 'Source'; id: string; title: string; url: string } | null;
    }>;
    climates: Array<{
      __typename?: 'MonthlyClimate';
      id: string;
      month: number;
      averageHighCelsiusTenths?: number | null;
      averageLowCelsiusTenths?: number | null;
      rainfallMillimetres?: number | null;
      verificationStatus: VerificationStatus;
    }>;
    bestVisitMonths: Array<{
      __typename?: 'BestVisitMonth';
      id: string;
      month: number;
      reason?: string | null;
      verificationStatus: VerificationStatus;
    }>;
    insights: Array<{
      __typename?: 'TravelInsight';
      id: string;
      category: string;
      title: string;
      body: string;
      advantage: boolean;
      verificationStatus: VerificationStatus;
    }>;
    images: Array<{
      __typename?: 'MediaAsset';
      altText: string;
      caption?: string | null;
      verificationStatus: VerificationStatus;
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  } | null;
};

export type PinFragment = {
  __typename?: 'MapPoint';
  name: string;
  path: string;
  latitude: number;
  longitude: number;
  country: boolean;
};

export type DiscoverQueryVariables = Exact<{
  input: DiscoveryInput;
}>;

export type DiscoverQuery = {
  __typename?: 'Query';
  discovery: {
    __typename?: 'DiscoveryPage';
    total: number;
    items: Array<{
      __typename?: 'DiscoveryItem';
      name: string;
      path: string;
      kind: SearchKind;
      location?: string | null;
      daily?: number | null;
      currency?: string | null;
      verificationStatus: VerificationStatus;
    }>;
    points: Array<{
      __typename?: 'MapPoint';
      name: string;
      path: string;
      latitude: number;
      longitude: number;
      country: boolean;
    }>;
  };
};

export type SuggestQueryVariables = Exact<{
  input: DiscoveryInput;
}>;

export type SuggestQuery = {
  __typename?: 'Query';
  discovery: {
    __typename?: 'DiscoveryPage';
    items: Array<{
      __typename?: 'DiscoveryItem';
      name: string;
      path: string;
      kind: SearchKind;
      location?: string | null;
    }>;
  };
};

export type FiltersQueryVariables = Exact<{ [key: string]: never }>;

export type FiltersQuery = {
  __typename?: 'Query';
  countries: Array<{
    __typename?: 'Country';
    id: string;
    slug: string;
    name: string;
    continent: string;
    currencyCode: string;
  }>;
};

export type LookupQueryVariables = Exact<{
  query: Scalars['String']['input'];
}>;

export type LookupQuery = {
  __typename?: 'Query';
  search: Array<{
    __typename?: 'SearchResult';
    kind: SearchKind;
    name: string;
    slug: string;
    countrySlug?: string | null;
    verificationStatus: VerificationStatus;
  }>;
};

export type CuisineCardFragment = {
  __typename?: 'Dish';
  id: string;
  slug: string;
  name: string;
  description: string;
  verificationStatus: VerificationStatus;
  profile?: {
    __typename?: 'CuisineProfile';
    localName?: string | null;
    origin?: string | null;
  } | null;
  images: Array<{
    __typename?: 'MediaAsset';
    id: string;
    url: string;
    licenceStatus: LicenceStatus;
    attribution: string;
  }>;
};

export type CuisineListQueryVariables = Exact<{
  countrySlug?: InputMaybe<Scalars['String']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  offset: Scalars['Int']['input'];
}>;

export type CuisineListQuery = {
  __typename?: 'Query';
  countries: Array<{ __typename?: 'Country'; id: string; name: string; slug: string }>;
  dishes: Array<{
    __typename?: 'Dish';
    id: string;
    slug: string;
    name: string;
    description: string;
    verificationStatus: VerificationStatus;
    profile?: {
      __typename?: 'CuisineProfile';
      localName?: string | null;
      origin?: string | null;
    } | null;
    images: Array<{
      __typename?: 'MediaAsset';
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  }>;
};

export type CountryCuisineQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;

export type CountryCuisineQuery = {
  __typename?: 'Query';
  country?: {
    __typename?: 'Country';
    id: string;
    name: string;
    slug: string;
    verificationStatus: VerificationStatus;
    cities: Array<{ __typename?: 'City'; id: string; slug: string; name: string }>;
    images: Array<{
      __typename?: 'MediaAsset';
      altText: string;
      caption?: string | null;
      verificationStatus: VerificationStatus;
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  } | null;
  dishes: Array<{
    __typename?: 'Dish';
    id: string;
    slug: string;
    name: string;
    description: string;
    verificationStatus: VerificationStatus;
    profile?: {
      __typename?: 'CuisineProfile';
      localName?: string | null;
      origin?: string | null;
    } | null;
    images: Array<{
      __typename?: 'MediaAsset';
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  }>;
};

export type CityCuisineQueryVariables = Exact<{
  countrySlug: Scalars['String']['input'];
  citySlug: Scalars['String']['input'];
}>;

export type CityCuisineQuery = {
  __typename?: 'Query';
  city?: {
    __typename?: 'City';
    id: string;
    slug: string;
    name: string;
    verificationStatus: VerificationStatus;
    country: { __typename?: 'Country'; id: string; name: string; slug: string };
    dishes: Array<{
      __typename?: 'CityDish';
      rank: number;
      dish: {
        __typename?: 'Dish';
        id: string;
        slug: string;
        name: string;
        description: string;
        verificationStatus: VerificationStatus;
        profile?: {
          __typename?: 'CuisineProfile';
          localName?: string | null;
          origin?: string | null;
        } | null;
        images: Array<{
          __typename?: 'MediaAsset';
          id: string;
          url: string;
          licenceStatus: LicenceStatus;
          attribution: string;
        }>;
      };
    }>;
  } | null;
};

export type DishDetailQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;

export type DishDetailQuery = {
  __typename?: 'Query';
  dish?: {
    __typename?: 'Dish';
    id: string;
    slug: string;
    name: string;
    description: string;
    verificationStatus: VerificationStatus;
    source?: { __typename?: 'Source'; id: string; title: string } | null;
    cities: Array<{
      __typename?: 'City';
      id: string;
      slug: string;
      name: string;
      verificationStatus: VerificationStatus;
      country: { __typename?: 'Country'; id: string; name: string; slug: string };
    }>;
    profile?: {
      __typename?: 'CuisineProfile';
      significance?: string | null;
      ingredients: Array<string>;
      dietary?: string | null;
      verificationStatus: VerificationStatus;
      localName?: string | null;
      origin?: string | null;
      allergens?: {
        __typename?: 'ReviewedNote';
        text: string;
        sourceUrl: string;
        reviewedAt: string;
      } | null;
      price?: {
        __typename?: 'LocalPrice';
        amountMinor: number;
        currencyCode: string;
        citySlug: string;
        sourceUrl: string;
        reviewedAt: string;
      } | null;
    } | null;
    images: Array<{
      __typename?: 'MediaAsset';
      altText: string;
      caption?: string | null;
      verificationStatus: VerificationStatus;
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  } | null;
};

export type RelatedCuisineQueryVariables = Exact<{
  countrySlug: Scalars['String']['input'];
}>;

export type RelatedCuisineQuery = {
  __typename?: 'Query';
  dishes: Array<{
    __typename?: 'Dish';
    id: string;
    slug: string;
    name: string;
    description: string;
    verificationStatus: VerificationStatus;
    profile?: {
      __typename?: 'CuisineProfile';
      localName?: string | null;
      origin?: string | null;
    } | null;
    images: Array<{
      __typename?: 'MediaAsset';
      id: string;
      url: string;
      licenceStatus: LicenceStatus;
      attribution: string;
    }>;
  }>;
};

export type PlannerBudgetFragment = {
  __typename?: 'DailyBudget';
  id: string;
  currencyCode: string;
  accommodationMinMinor: number;
  accommodationMaxMinor: number;
  foodMinMinor: number;
  foodMaxMinor: number;
  verificationStatus: VerificationStatus;
  effectiveFrom?: string | null;
  verifiedAt?: string | null;
  validUntil?: string | null;
  methodology?: string | null;
  source?: { __typename?: 'Source'; id: string; title: string; url: string } | null;
};

export type PlannerCitiesQueryVariables = Exact<{ [key: string]: never }>;

export type PlannerCitiesQuery = {
  __typename?: 'Query';
  budgetCities: Array<{
    __typename?: 'City';
    id: string;
    name: string;
    slug: string;
    country: {
      __typename?: 'Country';
      id: string;
      name: string;
      slug: string;
      currencyCode: string;
    };
    budgets: Array<{
      __typename?: 'DailyBudget';
      id: string;
      currencyCode: string;
      accommodationMinMinor: number;
      accommodationMaxMinor: number;
      foodMinMinor: number;
      foodMaxMinor: number;
      verificationStatus: VerificationStatus;
      effectiveFrom?: string | null;
      verifiedAt?: string | null;
      validUntil?: string | null;
      methodology?: string | null;
      source?: { __typename?: 'Source'; id: string; title: string; url: string } | null;
    }>;
  }>;
  countries: Array<{
    __typename?: 'Country';
    id: string;
    name: string;
    slug: string;
    currencyCode: string;
    cities: Array<{ __typename?: 'City'; id: string; name: string; slug: string }>;
  }>;
};

export type PlannerExchangeQueryVariables = Exact<{ [key: string]: never }>;

export type PlannerExchangeQuery = {
  __typename?: 'Query';
  exchangeRates?: {
    __typename?: 'ExchangeSnapshot';
    provider: string;
    fetchedAt: string;
    stale: boolean;
    rates: Array<{ __typename?: 'ExchangeRate'; quote: string; rate: number; date: string }>;
  } | null;
};

export type LocalWeatherQueryVariables = Exact<{
  countrySlug: Scalars['String']['input'];
  citySlug: Scalars['String']['input'];
}>;

export type LocalWeatherQuery = {
  __typename?: 'Query';
  cityWeather?: {
    __typename?: 'CityWeather';
    timezone: string;
    observedAt: string;
    fetchedAt: string;
    stale: boolean;
    temperature: number;
    feelsLike: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    source: string;
    days: Array<{
      __typename?: 'WeatherDay';
      date: string;
      low: number;
      high: number;
      condition: string;
      sunrise: string;
      sunset: string;
    }>;
  } | null;
};

export type ClimateHistoryQueryVariables = Exact<{
  countrySlug: Scalars['String']['input'];
  citySlug: Scalars['String']['input'];
}>;

export type ClimateHistoryQuery = {
  __typename?: 'Query';
  climateHistory?: {
    __typename?: 'ClimateHistory';
    period: string;
    source: string;
    fetchedAt: string;
    months: Array<{
      __typename?: 'ClimateAverage';
      month: number;
      high: number;
      low: number;
      rainfall: number;
    }>;
  } | null;
};

export const CoverFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CoverFragment, unknown>;
export const PlaceFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Place' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Country' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'continent' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PlaceFragment, unknown>;
export const PhotoFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Photo' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } },
          { kind: 'Field', name: { kind: 'Name', value: 'altText' } },
          { kind: 'Field', name: { kind: 'Name', value: 'caption' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PhotoFragment, unknown>;
export const DestinationCityFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'DestinationCity' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'City' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'summary' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Photo' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Photo' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } },
          { kind: 'Field', name: { kind: 'Name', value: 'altText' } },
          { kind: 'Field', name: { kind: 'Name', value: 'caption' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DestinationCityFragment, unknown>;
export const PinFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Pin' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MapPoint' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'path' } },
          { kind: 'Field', name: { kind: 'Name', value: 'latitude' } },
          { kind: 'Field', name: { kind: 'Name', value: 'longitude' } },
          { kind: 'Field', name: { kind: 'Name', value: 'country' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PinFragment, unknown>;
export const FoodFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FoodFragment, unknown>;
export const CuisineCardFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CuisineCard' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Food' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'profile' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'localName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CuisineCardFragment, unknown>;
export const PlannerBudgetFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'PlannerBudget' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'DailyBudget' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
          { kind: 'Field', name: { kind: 'Name', value: 'accommodationMinMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'accommodationMaxMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'foodMinMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'foodMaxMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'effectiveFrom' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verifiedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'validUntil' } },
          { kind: 'Field', name: { kind: 'Name', value: 'methodology' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'source' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'title' } },
                { kind: 'Field', name: { kind: 'Name', value: 'url' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PlannerBudgetFragment, unknown>;
export const HomeDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'Home' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'countries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Place' } }],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'cities' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '8' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'country' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'images' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dishes' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '8' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Food' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Place' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Country' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'continent' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<HomeQuery, HomeQueryVariables>;
export const CatalogueDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'Catalogue' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'countries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Place' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Place' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Country' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'continent' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CatalogueQuery, CatalogueQueryVariables>;
export const CountryDetailDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'CountryDetail' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'countries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'continent' } },
                { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dishes' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '10' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'country' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'slug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Place' } },
                { kind: 'Field', name: { kind: 'Name', value: 'tagline' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'source' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'title' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'cities' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'DestinationCity' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'bestVisitMonths' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'month' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'images' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Photo' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Photo' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } },
          { kind: 'Field', name: { kind: 'Name', value: 'altText' } },
          { kind: 'Field', name: { kind: 'Name', value: 'caption' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Place' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Country' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'continent' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'DestinationCity' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'City' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'summary' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Photo' } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CountryDetailQuery, CountryDetailQueryVariables>;
export const CityDetailDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'CityDetail' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'city' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'citySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'DestinationCity' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'point' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Pin' } }],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'timezone' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'source' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'title' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'country' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'cities' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'dishes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'rank' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'dish' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'attractions' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'budgets' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'PlannerBudget' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'climates' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'month' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'averageHighCelsiusTenths' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'averageLowCelsiusTenths' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rainfallMillimetres' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'bestVisitMonths' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'month' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reason' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'insights' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'title' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'body' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'advantage' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Photo' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } },
          { kind: 'Field', name: { kind: 'Name', value: 'altText' } },
          { kind: 'Field', name: { kind: 'Name', value: 'caption' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'DestinationCity' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'City' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'summary' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Photo' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Pin' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MapPoint' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'path' } },
          { kind: 'Field', name: { kind: 'Name', value: 'latitude' } },
          { kind: 'Field', name: { kind: 'Name', value: 'longitude' } },
          { kind: 'Field', name: { kind: 'Name', value: 'country' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'PlannerBudget' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'DailyBudget' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
          { kind: 'Field', name: { kind: 'Name', value: 'accommodationMinMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'accommodationMaxMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'foodMinMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'foodMaxMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'effectiveFrom' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verifiedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'validUntil' } },
          { kind: 'Field', name: { kind: 'Name', value: 'methodology' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'source' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'title' } },
                { kind: 'Field', name: { kind: 'Name', value: 'url' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CityDetailQuery, CityDetailQueryVariables>;
export const DiscoverDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'Discover' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'input' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'DiscoveryInput' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'discovery' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'input' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'input' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'items' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'path' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'location' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'daily' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'points' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Pin' } }],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Pin' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MapPoint' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'path' } },
          { kind: 'Field', name: { kind: 'Name', value: 'latitude' } },
          { kind: 'Field', name: { kind: 'Name', value: 'longitude' } },
          { kind: 'Field', name: { kind: 'Name', value: 'country' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DiscoverQuery, DiscoverQueryVariables>;
export const SuggestDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'Suggest' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'input' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'DiscoveryInput' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'discovery' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'input' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'input' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'items' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'path' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'location' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SuggestQuery, SuggestQueryVariables>;
export const FiltersDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'Filters' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'countries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'continent' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FiltersQuery, FiltersQueryVariables>;
export const LookupDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'Lookup' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'query' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'search' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'query' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'query' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'countrySlug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LookupQuery, LookupQueryVariables>;
export const CuisineListDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'CuisineList' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'query' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'countries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dishes' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'query' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'query' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '13' },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'CuisineCard' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CuisineCard' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Food' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'profile' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'localName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CuisineListQuery, CuisineListQueryVariables>;
export const CountryCuisineDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'CountryCuisine' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'country' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'slug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'cities' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'images' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Photo' } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dishes' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'CuisineCard' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Photo' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } },
          { kind: 'Field', name: { kind: 'Name', value: 'altText' } },
          { kind: 'Field', name: { kind: 'Name', value: 'caption' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CuisineCard' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Food' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'profile' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'localName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CountryCuisineQuery, CountryCuisineQueryVariables>;
export const CityCuisineDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'CityCuisine' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'city' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'citySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'country' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'dishes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'rank' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'dish' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'FragmentSpread',
                              name: { kind: 'Name', value: 'CuisineCard' },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CuisineCard' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Food' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'profile' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'localName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CityCuisineQuery, CityCuisineQueryVariables>;
export const DishDetailDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'DishDetail' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dish' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'slug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'slug' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'CuisineCard' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'source' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'title' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'cities' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'country' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'profile' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'significance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ingredients' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'dietary' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'allergens' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'text' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'sourceUrl' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'reviewedAt' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'price' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'amountMinor' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'citySlug' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'sourceUrl' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'reviewedAt' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'images' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Photo' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CuisineCard' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Food' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'profile' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'localName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Photo' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } },
          { kind: 'Field', name: { kind: 'Name', value: 'altText' } },
          { kind: 'Field', name: { kind: 'Name', value: 'caption' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DishDetailQuery, DishDetailQueryVariables>;
export const RelatedCuisineDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'RelatedCuisine' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dishes' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '12' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'CuisineCard' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Cover' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'MediaAsset' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
          { kind: 'Field', name: { kind: 'Name', value: 'licenceStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'attribution' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Food' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'images' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [{ kind: 'FragmentSpread', name: { kind: 'Name', value: 'Cover' } }],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CuisineCard' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'Dish' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'FragmentSpread', name: { kind: 'Name', value: 'Food' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'profile' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'localName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RelatedCuisineQuery, RelatedCuisineQueryVariables>;
export const PlannerCitiesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'PlannerCities' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'budgetCities' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'country' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'budgets' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'PlannerBudget' } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'countries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'IntValue', value: '50' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'cities' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'PlannerBudget' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'DailyBudget' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currencyCode' } },
          { kind: 'Field', name: { kind: 'Name', value: 'accommodationMinMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'accommodationMaxMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'foodMinMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'foodMaxMinor' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verificationStatus' } },
          { kind: 'Field', name: { kind: 'Name', value: 'effectiveFrom' } },
          { kind: 'Field', name: { kind: 'Name', value: 'verifiedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'validUntil' } },
          { kind: 'Field', name: { kind: 'Name', value: 'methodology' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'source' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'title' } },
                { kind: 'Field', name: { kind: 'Name', value: 'url' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PlannerCitiesQuery, PlannerCitiesQueryVariables>;
export const PlannerExchangeDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'PlannerExchange' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'exchangeRates' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'provider' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fetchedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'stale' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rates' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'quote' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'date' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PlannerExchangeQuery, PlannerExchangeQueryVariables>;
export const LocalWeatherDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'LocalWeather' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'cityWeather' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'citySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'timezone' } },
                { kind: 'Field', name: { kind: 'Name', value: 'observedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fetchedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'stale' } },
                { kind: 'Field', name: { kind: 'Name', value: 'temperature' } },
                { kind: 'Field', name: { kind: 'Name', value: 'feelsLike' } },
                { kind: 'Field', name: { kind: 'Name', value: 'condition' } },
                { kind: 'Field', name: { kind: 'Name', value: 'humidity' } },
                { kind: 'Field', name: { kind: 'Name', value: 'windSpeed' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'days' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'date' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'low' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'high' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'condition' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sunrise' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sunset' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LocalWeatherQuery, LocalWeatherQueryVariables>;
export const ClimateHistoryDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ClimateHistory' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'climateHistory' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'countrySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'countrySlug' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'citySlug' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'citySlug' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fetchedAt' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'months' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'month' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'high' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'low' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rainfall' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ClimateHistoryQuery, ClimateHistoryQueryVariables>;
