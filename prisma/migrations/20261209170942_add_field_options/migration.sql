-- AlterEnum
ALTER TYPE "FieldType" ADD VALUE 'DAY_OF_WEEK';

-- AlterTable
ALTER TABLE "SurveyField" ADD COLUMN     "allowNA" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "SurveyFieldOption" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "fieldId" TEXT NOT NULL,

    CONSTRAINT "SurveyFieldOption_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SurveyFieldOption" ADD CONSTRAINT "SurveyFieldOption_fieldId_fkey" FOREIGN KEY ("fieldId") REFERENCES "SurveyField"("id") ON DELETE CASCADE ON UPDATE CASCADE;
