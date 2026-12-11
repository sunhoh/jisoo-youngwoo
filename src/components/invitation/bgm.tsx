"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PLAY_EVENT = "bgm:play";
const FADE_IN = 2500;
const VOLUME = 0.7;

export function startBgm() {
  window.dispatchEvent(new Event(PLAY_EVENT));
}

// 인트로 봉투가 덮여 있는 동안엔 음악을 멈추고 버튼을 막는다 (봉투를 열면 startBgm 으로 다시 켜진다).
// 어느 쪽이 먼저 마운트돼도 되도록 마지막 값을 들고 있는다
const SEALED_EVENT = "bgm:sealed";
let sealed = false;

export function setBgmSealed(value: boolean) {
  sealed = value;
  window.dispatchEvent(new Event(SEALED_EVENT));
}

export function Bgm({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [locked, setLocked] = useState(true);
  const fade = useRef(0);

  const play = () => {
    const el = audio.current;
    // 이미 재생 중이면(봉투를 다시 열 때) 볼륨을 다시 0부터 올리지 않는다
    if (!el || !el.paused) return;
    // 볼륨을 0에서 천천히 올린다 (iOS는 볼륨 조절이 막혀 있어 바로 원래 크기로 나온다)
    el.volume = 0;
    const started = performance.now();
    cancelAnimationFrame(fade.current);
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / FADE_IN);
      el.volume = VOLUME * t * t;
      if (t < 1) fade.current = requestAnimationFrame(step);
    };
    el.play()
      .then(() => {
        fade.current = requestAnimationFrame(step);
      })
      .catch(() => setPlaying(false));
  };

  const pause = () => {
    cancelAnimationFrame(fade.current);
    audio.current?.pause();
  };

  useEffect(() => {
    window.addEventListener(PLAY_EVENT, play);
    const onSealed = () => {
      setLocked(sealed);
      if (sealed) pause();
    };
    onSealed();
    window.addEventListener(SEALED_EVENT, onSealed);

    // 다른 앱/탭으로 가면 멈추고, 돌아오면 이어서
    let resume = false;
    const onVisibility = () => {
      const el = audio.current;
      if (!el) return;
      if (document.hidden) {
        resume = !el.paused;
        el.pause();
      } else if (resume) {
        void el.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener(PLAY_EVENT, play);
      window.removeEventListener(SEALED_EVENT, onSealed);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(fade.current);
    };
  }, []);

  return (
    <>
      <audio
        ref={audio}
        src={src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="pointer-events-none fixed top-5 left-1/2 z-40 w-full max-w-invite -translate-x-1/2 px-5">
        <button
          type="button"
          onClick={() => (playing ? pause() : play())}
          aria-label={playing ? "배경음악 끄기" : "배경음악 켜기"}
          aria-pressed={playing}
          disabled={locked}
          className="pointer-events-auto relative ml-auto flex h-10 w-[4.5rem] items-center justify-center text-ink"
        >
          <Flute playing={playing} />
        </button>
      </div>
    </>
  );
}

const FLUTE_SRC = "/envelope/flute.png";

/** 재생 중이면 플루트가 살랑이고 음표가 피어오른다. 멈추면 흐려진다. */
function Flute({ playing }: { playing: boolean }) {
  return (
    <span aria-hidden className={`bgm-flute ${playing ? "is-playing" : ""}`}>
      <Image
        src={FLUTE_SRC}
        alt=""
        width={2104}
        height={747}
        className="w-14"
      />
      {playing &&
        ["♪", "♫"].map((note, i) => (
          <span
            key={i}
            className="bgm-note"
            style={{ animationDelay: `${i * 900}ms` }}
          >
            {note}
          </span>
        ))}
      <style href="bgm-flute" precedence="default">{`
        .bgm-flute {
          position: relative;
          display: block;
          opacity: 0.45;
          filter: grayscale(0.6);
          transition: opacity 300ms ease, filter 300ms ease;
        } 
        .bgm-flute.is-playing {
          opacity: 1;
          filter: none;
          animation: bgm-sway 2.4s ease-in-out infinite;
        }
        @keyframes bgm-sway {
          0%, 100% { rotate: -3deg; }
          50% { rotate: 3deg; }
        }
        .bgm-note {
          position: absolute;
          left: 72%;
          bottom: 55%;
          font-size: 10px;
          line-height: 1;
          color: var(--color-ink);
          opacity: 0;
          animation: bgm-note 1.8s ease-out infinite;
        }
        @keyframes bgm-note {
          0% { opacity: 0; translate: 0 0; }
          25% { opacity: 0.8; }
          100% { opacity: 0; translate: 6px -14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .bgm-flute.is-playing { animation: none; }
          .bgm-note { display: none; }
        }
      `}</style>
    </span>
  );
}
