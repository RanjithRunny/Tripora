CREATE INDEX "BestVisitMonth_month_cityId_idx" ON "BestVisitMonth" ("month", "cityId");
CREATE INDEX "DailyBudget_currencyCode_cityId_effectiveFrom_idx" ON "DailyBudget" ("currencyCode", "cityId", "effectiveFrom");
CREATE INDEX "City_name_id_idx" ON "City" ("name", "id");
CREATE INDEX "Dish_name_id_idx" ON "Dish" ("name", "id");
CREATE INDEX "Attraction_name_id_idx" ON "Attraction" ("name", "id");
