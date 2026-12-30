-- "대학로 연극·낙산 데이트"에서 서울시립대학교를 뺀다.
-- 낙산과 약 4.5km 떨어진 곳이 잘못 등록되어 코스 동선이 끊겼다.
--
-- 스키마가 아니라 데이터만 바꾼다. 큐레이터 계정은 로그인할 수 없어 화면에서 수정할 수 없고,
-- 시드를 다시 돌리면 모든 시드 코스의 장소가 통째로 교체되므로 이 한 곳만 지운다.
-- 코스 자체는 그대로 두므로 좋아요는 유지된다.
-- 지운 행이 있을 때만 뒤 순서를 당긴다. 대상이 없는 DB(새로 만든 DB 등)에서는 아무것도 바뀌지 않는다.
WITH removed AS (
  DELETE FROM "Place" p
  USING "Trip" t
  WHERE p."tripId" = t."id"
    AND t."slug" = 'daehangno-theater-date-v1'
    AND p."name" = '서울시립대학교'
  RETURNING p."tripId", p."order"
)
UPDATE "Place" p
SET "order" = p."order" - 1
FROM removed r
WHERE p."tripId" = r."tripId"
  AND p."order" > r."order";
