/*
  Warnings:

  - You are about to drop the column `zip_code` on the `contact_messages` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "contact_messages" DROP COLUMN "zip_code",
ADD COLUMN     "city" VARCHAR(120),
ADD COLUMN     "state" VARCHAR(60);
