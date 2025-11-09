/*
  Warnings:

  - Added the required column `shop_id` to the `Assistants` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Assistants" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL
);
INSERT INTO "new_Assistants" ("description", "id", "name") SELECT "description", "id", "name" FROM "Assistants";
DROP TABLE "Assistants";
ALTER TABLE "new_Assistants" RENAME TO "Assistants";
CREATE UNIQUE INDEX "Assistants_shop_id_name_key" ON "Assistants"("shop_id", "name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
