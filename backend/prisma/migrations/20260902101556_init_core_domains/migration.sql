-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('VERIFIED', 'NEEDS_OFFICIAL_VERIFICATION');

-- CreateEnum
CREATE TYPE "AccessType" AS ENUM ('OPEN_PUBLIC', 'FREE_WITH_REGISTRATION', 'LIMITED_ACCESS', 'PAID_LICENSED', 'RESTRICTED');

-- CreateEnum
CREATE TYPE "DataFreshnessType" AS ENUM ('STATIC', 'HISTORICAL', 'PERIODIC', 'DYNAMIC');

-- CreateEnum
CREATE TYPE "CargoType" AS ENUM ('COKING_COAL', 'THERMAL_COAL', 'IRON_ORE', 'LIMESTONE', 'DOLOMITE');

-- CreateEnum
CREATE TYPE "PortScope" AS ENUM ('INDIAN_EAST_COAST', 'ORIGIN');

-- CreateEnum
CREATE TYPE "PortType" AS ENUM ('PORT', 'TERMINAL', 'BERTH', 'ANCHORAGE');

-- CreateEnum
CREATE TYPE "VesselClass" AS ENUM ('HANDYSIZE', 'HANDYMAX', 'SUPRAMAX', 'ULTRAMAX', 'PANAMAX', 'KAMSARMAX', 'POST_PANAMAX', 'CAPESIZE', 'NEWCASTLEMAX');

-- CreateEnum
CREATE TYPE "RouteType" AS ENUM ('REFERENCE', 'ESTIMATED_SAILING', 'ACTUAL_AIS');

-- CreateTable
CREATE TABLE "data_sources" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "organization" TEXT,
    "website" TEXT,
    "sourceType" TEXT,
    "description" TEXT,
    "accessType" "AccessType" NOT NULL DEFAULT 'OPEN_PUBLIC',
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "data_sources_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "health_checks" (
    "id" SERIAL NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "health_checks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ports" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT,
    "scope" "PortScope" NOT NULL,
    "portType" "PortType" NOT NULL DEFAULT 'PORT',
    "country" TEXT NOT NULL,
    "state" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "description" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'LIMITED_ACCESS',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'STATIC',
    "observationDate" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cargos" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "cargoType" "CargoType" NOT NULL,
    "hsCode" TEXT,
    "hsChapter" TEXT,
    "description" TEXT,
    "imsbcGroup" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'OPEN_PUBLIC',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'STATIC',
    "observationDate" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cargos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vessel_types" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "vesselClass" "VesselClass" NOT NULL,
    "dwtMin" INTEGER,
    "dwtMax" INTEGER,
    "loaMin" DOUBLE PRECISION,
    "loaMax" DOUBLE PRECISION,
    "beam" DOUBLE PRECISION,
    "draftMax" DOUBLE PRECISION,
    "description" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'OPEN_PUBLIC',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'STATIC',
    "observationDate" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vessel_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "routes" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "code" TEXT,
    "routeType" "RouteType" NOT NULL DEFAULT 'REFERENCE',
    "originCountry" TEXT,
    "destinationCountry" TEXT,
    "originPortId" TEXT,
    "destinationPortId" TEXT,
    "geographicDistance" DOUBLE PRECISION,
    "sailingDistance" DOUBLE PRECISION,
    "distanceUnit" TEXT,
    "methodology" TEXT,
    "description" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'OPEN_PUBLIC',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'STATIC',
    "observationDate" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "routes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "data_sources_name_key" ON "data_sources"("name");

-- CreateIndex
CREATE UNIQUE INDEX "ports_code_key" ON "ports"("code");

-- CreateIndex
CREATE INDEX "ports_scope_idx" ON "ports"("scope");

-- CreateIndex
CREATE INDEX "ports_country_idx" ON "ports"("country");

-- CreateIndex
CREATE INDEX "ports_verificationStatus_idx" ON "ports"("verificationStatus");

-- CreateIndex
CREATE INDEX "cargos_cargoType_idx" ON "cargos"("cargoType");

-- CreateIndex
CREATE INDEX "cargos_hsCode_idx" ON "cargos"("hsCode");

-- CreateIndex
CREATE INDEX "cargos_verificationStatus_idx" ON "cargos"("verificationStatus");

-- CreateIndex
CREATE UNIQUE INDEX "vessel_types_name_key" ON "vessel_types"("name");

-- CreateIndex
CREATE INDEX "vessel_types_vesselClass_idx" ON "vessel_types"("vesselClass");

-- CreateIndex
CREATE INDEX "vessel_types_verificationStatus_idx" ON "vessel_types"("verificationStatus");

-- CreateIndex
CREATE UNIQUE INDEX "routes_code_key" ON "routes"("code");

-- CreateIndex
CREATE INDEX "routes_routeType_idx" ON "routes"("routeType");

-- CreateIndex
CREATE INDEX "routes_originCountry_idx" ON "routes"("originCountry");

-- CreateIndex
CREATE INDEX "routes_destinationCountry_idx" ON "routes"("destinationCountry");

-- CreateIndex
CREATE INDEX "routes_verificationStatus_idx" ON "routes"("verificationStatus");

-- AddForeignKey
ALTER TABLE "ports" ADD CONSTRAINT "ports_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cargos" ADD CONSTRAINT "cargos_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vessel_types" ADD CONSTRAINT "vessel_types_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routes" ADD CONSTRAINT "routes_originPortId_fkey" FOREIGN KEY ("originPortId") REFERENCES "ports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routes" ADD CONSTRAINT "routes_destinationPortId_fkey" FOREIGN KEY ("destinationPortId") REFERENCES "ports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routes" ADD CONSTRAINT "routes_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;
