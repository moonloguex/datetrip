/**
 * 장소의 카카오맵 주소.
 * 링크를 통째로 저장하지 않고 ID로 만든다. 클라이언트가 보낸 URL을 저장하면
 * "카카오맵에서 보기" 버튼이 피싱 사이트로 연결될 수 있다.
 */
export function kakaoMapUrl(place: {
  name: string
  latitude: number
  longitude: number
  kakaoPlaceId: string | null
}): string {
  if (place.kakaoPlaceId) return `https://place.map.kakao.com/${place.kakaoPlaceId}`
  // 이 주소 형식은 쉼표로 이름과 좌표를 나누므로 이름 속 쉼표를 뺀다
  const name = encodeURIComponent(place.name.replaceAll(",", " "))
  return `https://map.kakao.com/link/map/${name},${place.latitude},${place.longitude}`
}
