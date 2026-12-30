-- 카카오 응답에서 온 값(카테고리, 주소)은 더 이상 저장하지 않는다.
ALTER TABLE "Stop" DROP COLUMN "category", DROP COLUMN "address";
-- 카카오 장소를 연결하지 않고 핀만 찍은 장소도 허용한다.
ALTER TABLE "Stop" ALTER COLUMN "kakaoPlaceId" DROP NOT NULL;

-- 열쇠가 삭제뿐 아니라 수정에도 쓰이므로 이름을 바꾼다. RENAME이라 기존 값은 유지된다.
ALTER TABLE "Course" RENAME COLUMN "deleteTokenHash" TO "editTokenHash";
ALTER TABLE "Course"
  ADD COLUMN "passwordHash" TEXT,
  ADD COLUMN "passwordFails" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN "passwordLockedUntil" TIMESTAMP(3);

CREATE TABLE "Report" (
    "id" SERIAL NOT NULL,
    "courseId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "Report_courseId_idx" ON "Report"("courseId");
ALTER TABLE "Report" ADD CONSTRAINT "Report_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;
