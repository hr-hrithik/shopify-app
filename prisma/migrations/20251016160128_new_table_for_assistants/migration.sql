/*
  Warnings:

  - The primary key for the `Assistants` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Assistants" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL
);
INSERT INTO "new_Assistants" ("description", "id", "name") SELECT "description", "id", "name" FROM "Assistants";
DROP TABLE "Assistants";
ALTER TABLE "new_Assistants" RENAME TO "Assistants";
CREATE UNIQUE INDEX "Assistants_id_key" ON "Assistants"("id");
CREATE UNIQUE INDEX "Assistants_name_key" ON "Assistants"("name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
