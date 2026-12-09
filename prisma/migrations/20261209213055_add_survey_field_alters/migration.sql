-- AlterEnum
ALTER TYPE "CardDetails" ADD VALUE 'IMAGE';

-- AlterEnum
ALTER TYPE "FieldType" ADD VALUE 'TERMS';

-- AlterTable
ALTER TABLE "Resource" ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "SurveyField" ADD COLUMN     "allowOther" BOOLEAN NOT NULL DEFAULT false;
