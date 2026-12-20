"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

const TAPS = 5; // 이만큼 연달아 누르면 쏟아진다
const TAP_GAP = 1200; // 누름 사이가 이만큼(ms) 벌어지면 처음부터 다시 센다
const COUNT = 70; // 쏟아지는 알갱이 수
const COLORS = ["#e8c56c", "#e597a4", "#8daedb", "#c8424f"]; // 케이크 스프링클과 같은 색

type Bit = {
  id: number;
  heart: boolean;
  style: CSSProperties;
};

let nextId = 0;

function makeShower(): Bit[] {
  return Array.from({ length: COUNT }, (_, i) => ({
    id: nextId++,
    heart: i % 4 === 0,
    style: {
      left: `${Math.random() * 100}%`,
      "--c": COLORS[i % COLORS.length],
      "--drift": `${(Math.random() - 0.5) * 120}px`,
      "--turn": `${(Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360)}deg`,
      animationDuration: `${2.4 + Math.random() * 1.6}s`,
      animationDelay: `${Math.random() * 1.2}s`,
    } as CSSProperties,
  }));
}

/**
 * 이스터에그: 케이크를 5번 연달아 누르면 화면 전체에 스프링클과 하트가 쏟아진다.
 * 떨어지는 움직임은 globals.css 의 star-fall. 움직임을 줄인 환경에서는 쏟아지지 않는다.
 */
export function CakeShower({ children }: { children: ReactNode }) {
  const taps = useRef({ count: 0, last: 0 });
  const [bits, setBits] = useState<Bit[]>([]);

  // 다 떨어지면 (가장 늦은 알갱이 기준 약 5초) 치운다
  useEffect(() => {
    if (!bits.length) return;
    const t = window.setTimeout(() => setBits([]), 5200);
    return () => clearTimeout(t);
  }, [bits]);

  const onTap = () => {
    const now = performance.now();
    const t = taps.current;
    t.count = now - t.last > TAP_GAP ? 1 : t.count + 1;
    t.last = now;
    if (t.count < TAPS) return;
    t.count = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setBits(makeShower());
  };

  return (
    <>
      <button
        type="button"
        aria-label="케이크"
        onClick={onTap}
        className="block w-full cursor-pointer transition-transform [-webkit-tap-highlight-color:transparent] active:scale-95"
      >
        {children}
      </button>

      {/* 본문에 transform 이 걸린 조상이 있어도 화면 기준으로 떨어지도록 body 에 붙인다 */}
      {bits.length > 0 &&
        createPortal(
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            {bits.map((b) => (
              <i
                key={b.id}
                className={`cake-bit animate-star-fall ${b.heart ? "cake-bit-heart" : ""}`}
                style={b.style}
              >
                {b.heart ? "♥" : null}
              </i>
            ))}
            <style>{`
              .cake-bit {
                position: absolute;
                top: 0;
                width: 4px;
                height: 11px;
                border-radius: 2px / 2.4px;
                background: var(--c);
                box-shadow: inset 0 0 0 0.6px rgb(70 80 105 / 0.38), inset -0.8px -1px 1px rgb(60 50 45 / 0.16);
                filter: drop-shadow(0 1px 1px rgb(52 46 40 / 0.28));
              }
              .cake-bit-heart {
                width: auto;
                height: auto;
                background: none;
                box-shadow: none;
                color: var(--c);
                font-size: 16px;
                font-style: normal;
                line-height: 1;
              }
            `}</style>
          </div>,
          document.body,
        )}
    </>
  );
}
