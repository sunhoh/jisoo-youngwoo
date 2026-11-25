"use client";

import Script from "next/script";
import { useRef } from "react";
import { DestinationIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

// Kakao Developers > 앱 > JavaScript 키 (카카오톡 공유와 같은 키, 앱 설정에서 카카오맵 사용 ON 필요)
const KAKAO_KEY = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    kakao: any;
  }
}

/** 카카오맵 + "예식장으로 돌아가기" 버튼 */
export function KakaoMap({
  lat,
  lng,
  className,
}: {
  lat: number;
  lng: number;
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const map = useRef<any>(null);

  const initMap = () => {
    window.kakao.maps.load(() => {
      if (!container.current) return;
      const { maps } = window.kakao;
      const position = new maps.LatLng(lat, lng);
      map.current = new maps.Map(container.current, {
        center: position,
        level: 3,
      });
      new maps.Marker({ position, map: map.current });
    });
  };

  const recenter = () => {
    if (!map.current) return;
    map.current.setLevel(3);
    map.current.setCenter(new window.kakao.maps.LatLng(lat, lng));
  };

  return (
    <>
      {KAKAO_KEY && (
        <Script
          src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_KEY}&autoload=false`}
          onReady={initMap}
        />
      )}
      <div className={cn("relative overflow-hidden bg-mist", className)}>
        <div ref={container} className="size-full" />
        {!KAKAO_KEY && (
          <p className="type-meta absolute inset-0 flex items-center justify-center">
            NEXT_PUBLIC_KAKAO_JS_KEY 설정 필요
          </p>
        )}
        <button
          type="button"
          onClick={recenter}
          aria-label="예식장 위치로 이동"
          className="absolute right-3 bottom-3 z-10 rounded-full border border-line bg-paper p-2 text-ink transition-colors active:bg-mist"
        >
          <DestinationIcon className="size-5" />
        </button>
      </div>
    </>
  );
}
