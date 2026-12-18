CREATE TABLE "ContentEntry" (
    "key" TEXT NOT NULL PRIMARY KEY,
    "kind" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "digest" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL
);

CREATE INDEX "ContentEntry_kind_state_idx" ON "ContentEntry"("kind", "state");
