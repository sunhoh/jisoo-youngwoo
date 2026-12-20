"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { setBgmSealed, startBgm } from "@/components/invitation/bgm";
import { CARD_WIDTH, STICKER_SCALE } from "./sticker-size";
import type { GalleryImage } from "@/lib/gallery";

const OPEN = 1100; // 스티커가 떨어지고 봉투가 다 사라질 때까지
const RESEAL_GRACE = 400; // 열린 직후 이 시간 동안은 다시 덮지 않는다
const WHEEL_GAP = 200; // 휠 이벤트 사이가 이만큼 비면 새 동작
const RESEAL_PULL = 24; // 맨 위에서 이만큼(px) 더 올리려 해야 덮인다

type Props = {
  date: string;
  names: string;
  before: GalleryImage; // 봉투가 덮여 있을 때 사진
  after: GalleryImage; // 봉투가 열린 뒤 사진
};

function CardPhoto({
  art,
  style,
}: {
  art: GalleryImage;
  style?: React.CSSProperties;
}) {
  return (
    <Image
      src={art.src}
      alt=""
      fill
      priority
      sizes="(max-width: 600px) 100vw, 600px"
      placeholder="blur"
      blurDataURL={art.blurDataURL}
      className="object-cover"
      style={style}
    />
  );
}

const SCATTER_RANGE = 0.5; // 화면 높이의 이만큼 스크롤하면 문구가 다 사라진다
const SCATTER_DISTANCE = 60; // 다 사라질 때까지 위·아래로 벌어지는 거리(px)

function InvitationCard({
  date,
  names,
  before,
  after,
  opening,
}: Props & { opening: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(
        1,
        Math.max(0, scrollY / (innerHeight * SCATTER_RANGE)),
      );
      el.style.setProperty("--scroll", String(p));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 [--scroll:0]">
      <CardPhoto art={after} />
      <CardPhoto
        art={before}
        style={{
          opacity: opening ? 0 : 1,
          transition: opening
            ? "opacity 700ms ease 400ms"
            : "opacity 450ms ease",
        }}
      />

      <div className="absolute inset-x-0 top-0 h-[32%] bg-gradient-to-b from-black/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-black/45 to-transparent" />
      <p
        className="absolute inset-x-0 top-[10%] text-center font-hand-amatic text-4xl text-white italic"
        style={{
          transform: `translateY(calc(var(--scroll) * -${SCATTER_DISTANCE}px))`,
          opacity: "calc(1 - var(--scroll))",
        }}
      >
        We’re getting married
      </p>
      <div
        className="absolute inset-x-0 bottom-[10%] flex flex-col items-center text-white"
        style={{
          transform: `translateY(calc(var(--scroll) * ${SCATTER_DISTANCE}px))`,
          opacity: "calc(1 - var(--scroll))",
        }}
      >
        <p className="font-hand-amatic text-[clamp(15px,4vw,19px)] tracking-[0.06em]">
          {date}
        </p>
        <p className="font-hand-amatic italic text-[clamp(26px,7.5vw,34px)] leading-tight">
          {names}
        </p>
      </div>
    </div>
  );
}

// 반투명 종이 한 겹의 색. 날개가 겹치는 곳일수록 겹이 늘어 더 하얗고 덜 비친다
const VELLUM_LAYER = "rgb(252 251 248 / 0.22)";

function Vellum({ opening }: { opening: boolean }) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        opacity: opening ? 0 : 1,
        transition: opening ? "opacity 700ms ease 400ms" : "opacity 450ms ease",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: "rgb(248 247 243 / 0.5)",
          backdropFilter: "blur(1.2px) saturate(0.6) brightness(1.04)",
          WebkitBackdropFilter: "blur(1.2px) saturate(0.6) brightness(1.04)",
        }}
      />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        <path
          d="M0 100 L0 63 L46 48.6 Q50 47.2 54 48.6 L100 63 L100 100 Z"
          fill={VELLUM_LAYER}
          style={{ filter: "drop-shadow(0 -0.4px 0.6px rgb(60 55 45 / 0.1))" }}
        />
        <path
          d="M0 0 L0 37 L46 51.4 Q50 52.8 54 51.4 L100 37 L100 0 Z"
          fill="rgb(252 251 248 / 0.26)"
          style={{ filter: "drop-shadow(0 0.5px 0.8px rgb(60 55 45 / 0.14))" }}
        />
      </svg>
    </div>
  );
}

const HEART_SRC = "/envelope/heart.png"; // 체크무늬 바탕을 지워 투명으로 만든 것
const HEART_W = 400; // 그림 크기 — 스티커 상자 비율과 뒷면 반사 계산에 쓴다
const HEART_H = 353;
const PEEL_FLAT = 0.41; // 스티커 종이가 들리기 시작하는 값
const PEEL_IDLE = PEEL_FLAT; // 가만히 있을 땐 평평하게 붙어 있다
const PEEL_HOVER = 0.66; // 마우스를 올렸을 때
const PEEL_RELEASE = 0.95; // 이만큼 넘게 벗기고 놓으면 떨어진다
const PEEL_MAX = 1.7; // 다 벗겨진 상태

function Sticker({
  opening,
  onOpen,
}: {
  opening: boolean;
  onOpen: () => void;
}) {
  const [peel, setPeel] = useState(PEEL_IDLE);
  const target = useRef(PEEL_IDLE);
  const value = useRef(PEEL_IDLE);
  const frame = useRef(0);
  const drag = useRef<{
    x: number;
    y: number;
    from: number;
    size: number;
    moved: boolean;
  } | null>(null);
  const finished = useRef(false);

  // 목표값을 향해 부드럽게 따라간다
  const animateTo = (next: number, then?: () => void) => {
    target.current = next;
    cancelAnimationFrame(frame.current);
    const step = () => {
      const v = value.current + (target.current - value.current) * 0.18;
      value.current = Math.abs(target.current - v) < 0.002 ? target.current : v;
      setPeel(value.current);
      if (value.current !== target.current)
        frame.current = requestAnimationFrame(step);
      else then?.();
    };
    frame.current = requestAnimationFrame(step);
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    startBgm();
    animateTo(PEEL_MAX, onOpen);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (finished.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      from: value.current,
      size: e.currentTarget.getBoundingClientRect().width,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    // 오른쪽 아래 모서리를 왼쪽 위로 끌수록 더 벗겨진다
    const pulled = -(e.clientX - d.x + (e.clientY - d.y)) / d.size;
    if (Math.abs(pulled) > 0.04) d.moved = true;
    cancelAnimationFrame(frame.current);
    value.current = Math.min(PEEL_MAX, Math.max(PEEL_IDLE, d.from + pulled));
    target.current = value.current;
    setPeel(value.current);
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || finished.current) return;
    if (!d.moved || value.current > PEEL_RELEASE) finish();
    else animateTo(PEEL_IDLE); // 덜 벗겼으면 다시 붙는다
  };

  const d = Math.min(peel, PEEL_MAX);
  // 접힌 선 그림자는 실제로 들린 만큼만 (평평할 땐 0)
  const lift = Math.min(1, Math.max(0, (d - PEEL_FLAT) / 0.15));
  const fold = 100 - d * 100; // 접힌 선이 가장자리와 만나는 위치(%)
  const c = 2 - d;
  const mask = {
    WebkitMaskImage: `url(${HEART_SRC})`,
    maskImage: `url(${HEART_SRC})`,
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
  } as const;

  return (
    <button
      type="button"
      aria-label="스티커를 벗겨 청첩장 열기"
      disabled={opening}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerEnter={(e) =>
        e.pointerType === "mouse" &&
        !finished.current &&
        !drag.current &&
        animateTo(PEEL_HOVER)
      }
      onPointerLeave={(e) =>
        e.pointerType === "mouse" &&
        !finished.current &&
        !drag.current &&
        animateTo(PEEL_IDLE)
      }
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") finish();
      }}
      className="absolute top-1/2 left-1/2 z-10 touch-none select-none"
      style={{
        transform: opening
          ? "translate(-10%, -150%) rotate(-28deg) scale(1.08)"
          : "translate(-50%, -50%) rotate(-7deg)",
        opacity: opening ? 0 : 1,
        transition:
          "transform 650ms cubic-bezier(0.3, 0, 0.2, 1), opacity 450ms ease 200ms",
        cursor: "grab",
        width: `${STICKER_SCALE * 100}%`,
        aspectRatio: `${HEART_W} / ${HEART_H}`,
      }}
    >
      {/* 앞면: 접힌 선 바깥을 잘라낸 하트 */}
      <span
        className="absolute inset-0"
        style={{
          clipPath: `polygon(0 0, 100% 0, 100% ${fold}%, ${fold}% 100%, 0 100%)`,
          filter: "drop-shadow(0.5px 2px 2.5px rgb(0 0 0 / 0.22))",
        }}
      >
        <Image
          src={HEART_SRC}
          alt=""
          fill
          priority
          draggable={false}
          sizes="120px"
          className="select-none"
        />
        {/* 접힌 선을 따라 지는 그림자 (하트 모양 안에서만) */}
        <span
          className="absolute inset-0"
          style={{
            ...mask,
            background: `linear-gradient(to bottom right, transparent ${(1 - d / 2 - 0.14) * 100}%, rgb(0 0 0 / ${0.28 * lift}) ${(1 - d / 2) * 100}%)`,
          }}
        />
      </span>

      <span
        className="absolute inset-0"
        style={{
          transformOrigin: "0 0",
          transform: `translate(${c * 100}%, ${c * 100}%) matrix(0, ${-HEART_H / HEART_W}, ${-HEART_W / HEART_H}, 0, 0, 0)`,
          filter: "drop-shadow(-1px -1px 2px rgb(0 0 0 / 0.2))",
        }}
      >
        <span
          className="absolute inset-0"
          style={{
            ...mask,
            clipPath: `polygon(100% ${fold}%, ${fold}% 100%, 100% 100%)`,
            background: `linear-gradient(to bottom right, #ffffff ${(1 - d / 2) * 100}%, #e7e3dc 100%)`,
          }}
        />
      </span>
    </button>
  );
}

export function EnvelopeIntro(props: Props) {
  const [state, setState] = useState<"sealed" | "opening" | "open">("sealed");
  const [round, setRound] = useState(0); // 다시 덮일 때마다 스티커를 새로 붙인다
  const done = useRef(false);
  const timer = useRef(0);

  const open = () => {
    if (done.current) return;
    done.current = true;
    setState("opening");
    timer.current = window.setTimeout(() => setState("open"), OPEN);
  };

  const seal = () => {
    if (!done.current) return; // 한 번의 동작에서 여러 이벤트가 겹쳐 와도 한 번만
    clearTimeout(timer.current);
    done.current = false;
    setRound((r) => r + 1);
    setState("sealed");
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (state !== "open") return;
    const atTop = () => window.scrollY <= 0;
    const armedAt = performance.now() + RESEAL_GRACE;
    const armed = () => performance.now() >= armedAt;
    let leftTop = !atTop();

    let lastWheel = -Infinity;
    let wheelFresh = false;
    let wheelUp = 0;
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      if (now - lastWheel > WHEEL_GAP) {
        wheelFresh = armed();
        wheelUp = 0;
      }
      lastWheel = now;
      if (!wheelFresh || !atTop()) return;
      wheelUp = e.deltaY < 0 ? wheelUp - e.deltaY : 0;
      if (wheelUp > RESEAL_PULL) seal();
    };

    // 터치: 열린 뒤에 새로 댄 손가락만 센다
    let touchY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchY = armed() ? e.touches[0].clientY : null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      const dy = e.touches[0].clientY - touchY; // 아래로 끌어내리면 +
      if (dy > RESEAL_PULL && atTop()) seal();
    };
    const onTouchEnd = () => {
      touchY = null;
    };

    const onKey = (e: KeyboardEvent) => {
      if (
        armed() &&
        !e.repeat &&
        ["ArrowUp", "PageUp", "Home"].includes(e.key) &&
        atTop()
      )
        seal();
    };

    const onScroll = () => {
      if (!atTop()) leftTop = true;
      else if (leftTop) seal();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [state]);

  useEffect(() => {
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => {
      history.scrollRestoration = prev;
    };
  }, []);

  useEffect(() => {
    if (state === "open") return;
    const html = document.documentElement;
    if (window.scrollY > 0) window.scrollTo(0, 0);
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, [state]);

  const opening = state !== "sealed";

  useEffect(() => {
    setBgmSealed(!opening);
  }, [opening]);
  useEffect(() => () => setBgmSealed(false), []);

  return (
    <section className="relative flex h-(--app-h) flex-col items-center justify-center overflow-hidden px-6">
      <InvitationCard {...props} opening={opening} />
      <Vellum opening={opening} />
      <div
        key={round}
        className="absolute inset-0 m-auto aspect-[2/3]"
        style={{
          width: CARD_WIDTH,
          visibility: state === "open" ? "hidden" : "visible",
          animation: round ? "sticker-in 450ms ease both" : undefined,
        }}
      >
        <Sticker opening={opening} onOpen={open} />
      </div>
      <style>{`@keyframes sticker-in { from { opacity: 0; transform: scale(1.15); } }`}</style>
    </section>
  );
}
