-- AlterTable
ALTER TABLE "construction_phase" ADD COLUMN     "areaId" TEXT;

-- AddForeignKey
ALTER TABLE "construction_phase" ADD CONSTRAINT "construction_phase_areaId_fkey" FOREIGN KEY ("areaId") REFERENCES "construction_area"("id") ON DELETE SET NULL ON UPDATE CASCADE;
