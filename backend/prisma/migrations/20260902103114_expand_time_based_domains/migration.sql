-- CreateEnum
CREATE TYPE "CongestionLevel" AS ENUM ('LOW', 'MODERATE', 'HIGH', 'UNKNOWN');

-- CreateTable
CREATE TABLE "individual_vessels" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "imo" TEXT,
    "mmsi" TEXT,
    "flagCountry" TEXT,
    "vesselTypeId" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'LIMITED_ACCESS',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'STATIC',
    "observedAt" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "individual_vessels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "commodity_market_data" (
    "id" TEXT NOT NULL,
    "cargoId" TEXT,
    "marketName" TEXT,
    "price" DECIMAL(18,4),
    "currency" TEXT,
    "priceUnit" TEXT,
    "marketLocation" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'PAID_LICENSED',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'HISTORICAL',
    "observedAt" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "commodity_market_data_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "freight_data" (
    "id" TEXT NOT NULL,
    "cargoId" TEXT,
    "originPortId" TEXT,
    "destinationPortId" TEXT,
    "routeId" TEXT,
    "freightRate" DECIMAL(18,4),
    "currency" TEXT,
    "rateUnit" TEXT,
    "vesselClass" "VesselClass",
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'PAID_LICENSED',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'HISTORICAL',
    "observedAt" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "freight_data_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "weather_observations" (
    "id" TEXT NOT NULL,
    "portId" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "temperature" DOUBLE PRECISION,
    "windSpeed" DOUBLE PRECISION,
    "windDirection" DOUBLE PRECISION,
    "precipitation" DOUBLE PRECISION,
    "visibility" DOUBLE PRECISION,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'OPEN_PUBLIC',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'HISTORICAL',
    "observedAt" TIMESTAMP(3) NOT NULL,
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "weather_observations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "port_congestion_observations" (
    "id" TEXT NOT NULL,
    "portId" TEXT NOT NULL,
    "congestionLevel" "CongestionLevel" NOT NULL DEFAULT 'UNKNOWN',
    "waitingTimeHours" DOUBLE PRECISION,
    "vesselCount" INTEGER,
    "queueDescription" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'LIMITED_ACCESS',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'HISTORICAL',
    "observedAt" TIMESTAMP(3) NOT NULL,
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "port_congestion_observations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "individual_vessels_imo_key" ON "individual_vessels"("imo");

-- CreateIndex
CREATE INDEX "individual_vessels_imo_idx" ON "individual_vessels"("imo");

-- CreateIndex
CREATE INDEX "individual_vessels_mmsi_idx" ON "individual_vessels"("mmsi");

-- CreateIndex
CREATE INDEX "individual_vessels_vesselTypeId_idx" ON "individual_vessels"("vesselTypeId");

-- CreateIndex
CREATE INDEX "individual_vessels_verificationStatus_idx" ON "individual_vessels"("verificationStatus");

-- CreateIndex
CREATE INDEX "commodity_market_data_cargoId_idx" ON "commodity_market_data"("cargoId");

-- CreateIndex
CREATE INDEX "commodity_market_data_observedAt_idx" ON "commodity_market_data"("observedAt");

-- CreateIndex
CREATE INDEX "commodity_market_data_freshnessType_idx" ON "commodity_market_data"("freshnessType");

-- CreateIndex
CREATE INDEX "commodity_market_data_verificationStatus_idx" ON "commodity_market_data"("verificationStatus");

-- CreateIndex
CREATE INDEX "freight_data_cargoId_idx" ON "freight_data"("cargoId");

-- CreateIndex
CREATE INDEX "freight_data_originPortId_idx" ON "freight_data"("originPortId");

-- CreateIndex
CREATE INDEX "freight_data_destinationPortId_idx" ON "freight_data"("destinationPortId");

-- CreateIndex
CREATE INDEX "freight_data_observedAt_idx" ON "freight_data"("observedAt");

-- CreateIndex
CREATE INDEX "freight_data_verificationStatus_idx" ON "freight_data"("verificationStatus");

-- CreateIndex
CREATE INDEX "weather_observations_portId_idx" ON "weather_observations"("portId");

-- CreateIndex
CREATE INDEX "weather_observations_observedAt_idx" ON "weather_observations"("observedAt");

-- CreateIndex
CREATE INDEX "weather_observations_freshnessType_idx" ON "weather_observations"("freshnessType");

-- CreateIndex
CREATE INDEX "weather_observations_verificationStatus_idx" ON "weather_observations"("verificationStatus");

-- CreateIndex
CREATE INDEX "port_congestion_observations_portId_idx" ON "port_congestion_observations"("portId");

-- CreateIndex
CREATE INDEX "port_congestion_observations_observedAt_idx" ON "port_congestion_observations"("observedAt");

-- CreateIndex
CREATE INDEX "port_congestion_observations_freshnessType_idx" ON "port_congestion_observations"("freshnessType");

-- CreateIndex
CREATE INDEX "port_congestion_observations_verificationStatus_idx" ON "port_congestion_observations"("verificationStatus");

-- AddForeignKey
ALTER TABLE "individual_vessels" ADD CONSTRAINT "individual_vessels_vesselTypeId_fkey" FOREIGN KEY ("vesselTypeId") REFERENCES "vessel_types"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "individual_vessels" ADD CONSTRAINT "individual_vessels_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "commodity_market_data" ADD CONSTRAINT "commodity_market_data_cargoId_fkey" FOREIGN KEY ("cargoId") REFERENCES "cargos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "commodity_market_data" ADD CONSTRAINT "commodity_market_data_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "freight_data" ADD CONSTRAINT "freight_data_cargoId_fkey" FOREIGN KEY ("cargoId") REFERENCES "cargos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "freight_data" ADD CONSTRAINT "freight_data_originPortId_fkey" FOREIGN KEY ("originPortId") REFERENCES "ports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "freight_data" ADD CONSTRAINT "freight_data_destinationPortId_fkey" FOREIGN KEY ("destinationPortId") REFERENCES "ports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "freight_data" ADD CONSTRAINT "freight_data_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "routes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "freight_data" ADD CONSTRAINT "freight_data_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "weather_observations" ADD CONSTRAINT "weather_observations_portId_fkey" FOREIGN KEY ("portId") REFERENCES "ports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "weather_observations" ADD CONSTRAINT "weather_observations_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "port_congestion_observations" ADD CONSTRAINT "port_congestion_observations_portId_fkey" FOREIGN KEY ("portId") REFERENCES "ports"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "port_congestion_observations" ADD CONSTRAINT "port_congestion_observations_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;
