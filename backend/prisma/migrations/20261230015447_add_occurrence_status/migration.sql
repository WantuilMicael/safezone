-- CreateEnum
CREATE TYPE "occurrence_status" AS ENUM ('pending', 'approved', 'rejected');

-- AlterTable
ALTER TABLE "occurrences" ADD COLUMN     "status" "occurrence_status" NOT NULL DEFAULT 'pending';

-- CreateIndex
CREATE INDEX "occurrences_status_created_at_idx" ON "occurrences"("status", "created_at");
