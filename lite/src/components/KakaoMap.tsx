"use client"

// 카카오맵 컴포넌트.
// children으로 받은 표시 컴포넌트들에 map 인스턴스를 context로 전달.
// SDK 로딩은 polling으로 확인 (여러 인스턴스가 동시에 떠도 안전).

import Script from "next/script"
import { createContext, useContext, useEffect, useRef, useState } from "react"

// 브라우저에 노출되는 키지만 카카오 콘솔에 등록한 도메인에서만 동작한다
export const KAKAO_JS_KEY = process.env.NEXT_PUBLIC_KAKAO_JS_KEY

type Props = Readonly<{
  initialCenter?: { lat: number; lng: number }
  initialLevel?: number
  // 자동 fitBounds 대상 좌표들. 비어있으면 initialCenter/Level 사용.
  fitBoundsPoints?: Array<{ lat: number; lng: number }>
  className?: string
  children?: React.ReactNode
}>

/** 모든 좌표가 보이게 맞춘다. 이름표가 좌표 위로 뜨고 옆으로 퍼지므로 위와 옆에 여백을 더 준다. */
export function fitMapToPoints(
  map: kakao.maps.Map,
  points: Array<{ lat: number; lng: number }>,
  bottom = 40,
) {
  if (points.length === 0) return
  const bounds = new window.kakao.maps.LatLngBounds()
  points.forEach((p) => bounds.extend(new window.kakao.maps.LatLng(p.lat, p.lng)))
  // 좁은 화면에서는 이름을 숨기고 번호만 보여주므로 옆 여백이 덜 필요하다 (globals.css의 .map-stop)
  const side = window.matchMedia("(min-width: 640px)").matches ? 90 : 40
  map.setBounds(bounds, 60, side, bottom, side)
}

const KakaoMapContext = createContext<kakao.maps.Map | null>(null)

// 광고 차단, 미등록 도메인, 네트워크 문제로 SDK가 안 뜨면 끝없이 "불러오는 중"으로 남지 않게 한다
const SDK_TIMEOUT_MS = 8000

export function useKakaoMap() {
  return useContext(KakaoMapContext)
}

export function KakaoMap({
  initialCenter = { lat: 37.5665, lng: 126.978 },
  initialLevel = 6,
  fitBoundsPoints,
  className = "",
  children,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<kakao.maps.Map | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [isFailed, setIsFailed] = useState(false)

  // SDK 로딩 polling
  useEffect(() => {
    if (typeof window === "undefined") return

    const checkSdk = () => {
      if (window.kakao?.maps) {
        window.kakao.maps.load(() => setIsReady(true))
        return true
      }
      return false
    }

    if (checkSdk()) return
    const intervalId = setInterval(() => {
      if (checkSdk()) clearInterval(intervalId)
    }, 100)
    const timeoutId = setTimeout(() => {
      clearInterval(intervalId)
      if (!window.kakao?.maps) setIsFailed(true)
    }, SDK_TIMEOUT_MS)

    return () => {
      clearInterval(intervalId)
      clearTimeout(timeoutId)
    }
  }, [])

  // 지도 인스턴스 생성
  useEffect(() => {
    if (!isReady || !containerRef.current || map) return

    const newMap = new window.kakao.maps.Map(containerRef.current, {
      center: new window.kakao.maps.LatLng(initialCenter.lat, initialCenter.lng),
      level: initialLevel,
    })
    setMap(newMap)
  }, [isReady, initialCenter.lat, initialCenter.lng, initialLevel, map])

  // 모든 코스 좌표를 포함하도록 자동 줌 조절
  useEffect(() => {
    if (!map || !fitBoundsPoints) return
    fitMapToPoints(map, fitBoundsPoints)
  }, [map, fitBoundsPoints])

  // 창 크기나 화면 방향이 바뀌면 다시 그린다. 카카오맵은 컨테이너 크기 변화를 스스로 감지하지 못한다.
  useEffect(() => {
    const container = containerRef.current
    if (!map || !container) return
    let width = container.clientWidth
    const observer = new ResizeObserver(() => {
      map.relayout()
      // 높이만 바뀔 때(모바일 주소창)는 사용자가 옮겨 둔 위치를 유지한다
      if (container.clientWidth === width) return
      width = container.clientWidth
      if (width > 0 && fitBoundsPoints) fitMapToPoints(map, fitBoundsPoints)
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [map, fitBoundsPoints])

  return (
    <div className={`relative w-full ${className}`}>
      {/* autoload=false: SDK 초기화를 아래 effect가 준비된 시점으로 미룬다. 같은 src는 한 번만 로드된다 */}
      <Script src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_JS_KEY}&autoload=false`} />
      <div ref={containerRef} className="h-full w-full" />
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/30 backdrop-blur-sm">
          <p className="text-sm text-muted-foreground">
            {isFailed ? "지도를 불러오지 못했어요" : "지도를 불러오는 중..."}
          </p>
        </div>
      )}
      {/* map이 준비된 후에만 children을 렌더해서 자식들이 안전하게 map 사용 */}
      {map && (
        <KakaoMapContext.Provider value={map}>
          {children}
        </KakaoMapContext.Provider>
      )}
    </div>
  )
}
