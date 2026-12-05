-- CreateTable
CREATE TABLE "weather_forecast_snapshots" (
    "id" TEXT NOT NULL,
    "portId" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "forecastFor" TIMESTAMP(3) NOT NULL,
    "fetchedAt" TIMESTAMP(3) NOT NULL,
    "temperature" DOUBLE PRECISION,
    "windSpeed" DOUBLE PRECISION,
    "windDirection" DOUBLE PRECISION,
    "precipitation" DOUBLE PRECISION,
    "visibility" DOUBLE PRECISION,
    "weatherCode" INTEGER,
    "providerName" TEXT NOT NULL,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_OFFICIAL_VERIFICATION',
    "accessType" "AccessType" NOT NULL DEFAULT 'OPEN_PUBLIC',
    "freshnessType" "DataFreshnessType" NOT NULL DEFAULT 'DYNAMIC',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "weather_forecast_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "weather_forecast_snapshots_portId_idx" ON "weather_forecast_snapshots"("portId");

-- CreateIndex
CREATE INDEX "weather_forecast_snapshots_forecastFor_idx" ON "weather_forecast_snapshots"("forecastFor");

-- CreateIndex
CREATE INDEX "weather_forecast_snapshots_fetchedAt_idx" ON "weather_forecast_snapshots"("fetchedAt");

-- CreateIndex
CREATE INDEX "weather_forecast_snapshots_providerName_idx" ON "weather_forecast_snapshots"("providerName");

-- CreateIndex
CREATE INDEX "weather_forecast_snapshots_verificationStatus_idx" ON "weather_forecast_snapshots"("verificationStatus");

-- AddForeignKey
ALTER TABLE "weather_forecast_snapshots" ADD CONSTRAINT "weather_forecast_snapshots_portId_fkey" FOREIGN KEY ("portId") REFERENCES "ports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "weather_forecast_snapshots" ADD CONSTRAINT "weather_forecast_snapshots_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;
