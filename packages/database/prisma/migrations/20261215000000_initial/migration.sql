-- CreateTable
CREATE TABLE "Country" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "continent" TEXT NOT NULL,
    "currencyCode" TEXT NOT NULL,
    "latitude" REAL,
    "longitude" REAL,
    "tagline" TEXT,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Country_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "City" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "countryId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "latitude" REAL,
    "longitude" REAL,
    "timezone" TEXT,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "City_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "City_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Dish" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Dish_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CityDish" (
    "cityId" TEXT NOT NULL,
    "dishId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL DEFAULT 0,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY ("cityId", "dishId"),
    CONSTRAINT "CityDish_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CityDish_dishId_fkey" FOREIGN KEY ("dishId") REFERENCES "Dish" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Attraction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cityId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "rank" INTEGER NOT NULL DEFAULT 0,
    "latitude" REAL,
    "longitude" REAL,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Attraction_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Attraction_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MediaAsset" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "url" TEXT NOT NULL,
    "thumbnailUrl" TEXT,
    "altText" TEXT NOT NULL,
    "caption" TEXT,
    "photographer" TEXT,
    "attribution" TEXT NOT NULL,
    "licenceStatus" TEXT NOT NULL DEFAULT 'UNKNOWN',
    "licenceUrl" TEXT,
    "licenceName" TEXT,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "MediaAsset_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CountryImage" (
    "countryId" TEXT NOT NULL,
    "mediaId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY ("countryId", "mediaId"),
    CONSTRAINT "CountryImage_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CountryImage_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "MediaAsset" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CityImage" (
    "cityId" TEXT NOT NULL,
    "mediaId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY ("cityId", "mediaId"),
    CONSTRAINT "CityImage_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CityImage_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "MediaAsset" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DishImage" (
    "dishId" TEXT NOT NULL,
    "mediaId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY ("dishId", "mediaId"),
    CONSTRAINT "DishImage_dishId_fkey" FOREIGN KEY ("dishId") REFERENCES "Dish" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "DishImage_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "MediaAsset" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DailyBudget" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cityId" TEXT NOT NULL,
    "currencyCode" TEXT NOT NULL,
    "accommodationMinMinor" INTEGER NOT NULL,
    "accommodationMaxMinor" INTEGER NOT NULL,
    "foodMinMinor" INTEGER NOT NULL,
    "foodMaxMinor" INTEGER NOT NULL,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "effectiveFrom" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "DailyBudget_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "DailyBudget_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MonthlyClimate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cityId" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "averageHighCelsiusTenths" INTEGER,
    "averageLowCelsiusTenths" INTEGER,
    "rainfallMillimetres" INTEGER,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "MonthlyClimate_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "MonthlyClimate_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BestVisitMonth" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cityId" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "rank" INTEGER NOT NULL DEFAULT 0,
    "reason" TEXT,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "BestVisitMonth_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "BestVisitMonth_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TravelInsight" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cityId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "advantage" BOOLEAN NOT NULL DEFAULT true,
    "rank" INTEGER NOT NULL DEFAULT 0,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "sourceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "TravelInsight_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "TravelInsight_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DataSource" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "publisher" TEXT,
    "url" TEXT NOT NULL,
    "publishedAt" DATETIME,
    "accessedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "licenceName" TEXT,
    "licenceUrl" TEXT,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "WeatherSnapshot" (
    "cityId" TEXT NOT NULL PRIMARY KEY,
    "observedAt" DATETIME NOT NULL,
    "temperatureCelsiusTenths" INTEGER NOT NULL,
    "sourceId" TEXT NOT NULL,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',
    CONSTRAINT "WeatherSnapshot_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "WeatherSnapshot_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "WeatherForecast" (
    "cityId" TEXT NOT NULL,
    "issuedAt" DATETIME NOT NULL,
    "validAt" DATETIME NOT NULL,
    "temperatureCelsiusTenths" INTEGER NOT NULL,
    "sourceId" TEXT NOT NULL,
    "verificationStatus" TEXT NOT NULL DEFAULT 'DEMONSTRATION',

    PRIMARY KEY ("cityId", "validAt", "issuedAt"),
    CONSTRAINT "WeatherForecast_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "WeatherForecast_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "DataSource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Country_slug_key" ON "Country"("slug");

-- CreateIndex
CREATE INDEX "Country_continent_idx" ON "Country"("continent");

-- CreateIndex
CREATE INDEX "Country_verificationStatus_idx" ON "Country"("verificationStatus");

-- CreateIndex
CREATE INDEX "Country_sourceId_idx" ON "Country"("sourceId");

-- CreateIndex
CREATE INDEX "City_countryId_idx" ON "City"("countryId");

-- CreateIndex
CREATE INDEX "City_verificationStatus_idx" ON "City"("verificationStatus");

-- CreateIndex
CREATE INDEX "City_sourceId_idx" ON "City"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "City_countryId_slug_key" ON "City"("countryId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "Dish_slug_key" ON "Dish"("slug");

-- CreateIndex
CREATE INDEX "Dish_verificationStatus_idx" ON "Dish"("verificationStatus");

-- CreateIndex
CREATE INDEX "Dish_sourceId_idx" ON "Dish"("sourceId");

-- CreateIndex
CREATE INDEX "CityDish_dishId_idx" ON "CityDish"("dishId");

-- CreateIndex
CREATE UNIQUE INDEX "CityDish_cityId_rank_key" ON "CityDish"("cityId", "rank");

-- CreateIndex
CREATE INDEX "Attraction_cityId_idx" ON "Attraction"("cityId");

-- CreateIndex
CREATE INDEX "Attraction_sourceId_idx" ON "Attraction"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "Attraction_cityId_rank_key" ON "Attraction"("cityId", "rank");

-- CreateIndex
CREATE INDEX "MediaAsset_verificationStatus_idx" ON "MediaAsset"("verificationStatus");

-- CreateIndex
CREATE INDEX "MediaAsset_licenceStatus_idx" ON "MediaAsset"("licenceStatus");

-- CreateIndex
CREATE INDEX "MediaAsset_sourceId_idx" ON "MediaAsset"("sourceId");

-- CreateIndex
CREATE INDEX "CountryImage_mediaId_idx" ON "CountryImage"("mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "CountryImage_countryId_rank_key" ON "CountryImage"("countryId", "rank");

-- CreateIndex
CREATE INDEX "CityImage_mediaId_idx" ON "CityImage"("mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "CityImage_cityId_rank_key" ON "CityImage"("cityId", "rank");

-- CreateIndex
CREATE INDEX "DishImage_mediaId_idx" ON "DishImage"("mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "DishImage_dishId_rank_key" ON "DishImage"("dishId", "rank");

-- CreateIndex
CREATE INDEX "DailyBudget_cityId_idx" ON "DailyBudget"("cityId");

-- CreateIndex
CREATE INDEX "DailyBudget_verificationStatus_idx" ON "DailyBudget"("verificationStatus");

-- CreateIndex
CREATE UNIQUE INDEX "DailyBudget_cityId_currencyCode_effectiveFrom_key" ON "DailyBudget"("cityId", "currencyCode", "effectiveFrom");

-- CreateIndex
CREATE INDEX "MonthlyClimate_cityId_month_idx" ON "MonthlyClimate"("cityId", "month");

-- CreateIndex
CREATE INDEX "MonthlyClimate_sourceId_idx" ON "MonthlyClimate"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "MonthlyClimate_cityId_month_key" ON "MonthlyClimate"("cityId", "month");

-- CreateIndex
CREATE INDEX "BestVisitMonth_sourceId_idx" ON "BestVisitMonth"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "BestVisitMonth_cityId_month_key" ON "BestVisitMonth"("cityId", "month");

-- CreateIndex
CREATE UNIQUE INDEX "BestVisitMonth_cityId_rank_key" ON "BestVisitMonth"("cityId", "rank");

-- CreateIndex
CREATE INDEX "TravelInsight_cityId_category_idx" ON "TravelInsight"("cityId", "category");

-- CreateIndex
CREATE INDEX "TravelInsight_sourceId_idx" ON "TravelInsight"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "TravelInsight_cityId_category_rank_key" ON "TravelInsight"("cityId", "category", "rank");

-- CreateIndex
CREATE UNIQUE INDEX "DataSource_slug_key" ON "DataSource"("slug");

-- CreateIndex
CREATE INDEX "DataSource_verificationStatus_idx" ON "DataSource"("verificationStatus");

-- CreateIndex
CREATE INDEX "WeatherSnapshot_sourceId_idx" ON "WeatherSnapshot"("sourceId");

-- CreateIndex
CREATE INDEX "WeatherForecast_sourceId_idx" ON "WeatherForecast"("sourceId");
