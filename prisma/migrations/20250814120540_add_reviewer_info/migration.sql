/*
  Warnings:

  - Added the required column `email` to the `Feedback` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Feedback` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Feedback" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "satisfaction" TEXT NOT NULL,
    "technicalSkills" INTEGER NOT NULL,
    "communication" INTEGER NOT NULL,
    "requirements" INTEGER NOT NULL,
    "timeliness" TEXT NOT NULL,
    "liked" TEXT NOT NULL,
    "improvements" TEXT NOT NULL,
    "recommend" TEXT NOT NULL,
    "comments" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Feedback" ("comments", "communication", "createdAt", "id", "improvements", "liked", "recommend", "requirements", "satisfaction", "technicalSkills", "timeliness") SELECT "comments", "communication", "createdAt", "id", "improvements", "liked", "recommend", "requirements", "satisfaction", "technicalSkills", "timeliness" FROM "Feedback";
DROP TABLE "Feedback";
ALTER TABLE "new_Feedback" RENAME TO "Feedback";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
