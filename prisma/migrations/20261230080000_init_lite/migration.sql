-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Course" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "description" TEXT,
    "editorHashes" TEXT[],
    "pinHash" TEXT,
    "pinFailCount" INTEGER NOT NULL DEFAULT 0,
    "pinLockedUntil" TIMESTAMP(3),
    "hiddenAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Course_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CoursePlace" (
    "id" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "memo" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "kakaoPlaceId" TEXT,

    CONSTRAINT "CoursePlace_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CourseReport" (
    "courseId" TEXT NOT NULL,
    "reporterHash" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CourseReport_pkey" PRIMARY KEY ("courseId","reporterHash")
);

-- CreateIndex
CREATE INDEX "Course_hiddenAt_createdAt_idx" ON "Course"("hiddenAt", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "CoursePlace_courseId_order_key" ON "CoursePlace"("courseId", "order");

-- AddForeignKey
ALTER TABLE "CoursePlace" ADD CONSTRAINT "CoursePlace_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CourseReport" ADD CONSTRAINT "CourseReport_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

