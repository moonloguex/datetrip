export type SearchedPlace = {
  id: string
  place_name: string
  category_name: string
  address_name: string
  road_address_name: string
  x: string // longitude
  y: string // latitude
}

export type DraftPlace = {
  kakaoPlaceId: string
  name: string
  category: string
  address: string
  roadAddress: string
  phone: string
  latitude: number
  longitude: number
  memo: string
  // 선택 항목(?)으로 두지 않는다. updateTrip은 장소를 모두 지우고 다시 만들기 때문에
  // 값을 빠뜨리면 저장된 사진이 사라진다. 필수로 두면 누락이 컴파일 오류로 드러난다.
  imageUrl: string | null
}
