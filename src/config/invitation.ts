// 청첩장 내용은 전부 여기서 관리한다. (현재 값은 자리표시자)

export type Contact = { role: string; name: string; phone: string };
export type Account = { holder: string; bank: string; number: string };
export type Transport = { label: string; lines: string[]; notes?: string[] };
export type ShareInfo = {
  url: string;
  title: string;
  description: string;
  imageUrl: string;
  // 카카오톡 공유 썸네일 비율 (생략하면 카카오 기본 비율)
  imageWidth?: number;
  imageHeight?: number;
};
export type Venue = {
  name: string;
  hall: string;
  address: string;
  tel: string;
  lat: number;
  lng: number;
  links: { naver: string; kakao: string };
  transport: Transport[];
};

export const invitation = {
  groom: {
    name: "이영우",
    shortName: "영우",
    en: "yeongwoo",
    parents: ["조국현", "강민경"],
    relation: "차남",
  },
  bride: {
    name: "김지수",
    shortName: "지수",
    en: "jisoo",
    parents: ["박종세", "박윤희"],
    relation: "장녀",
  },

  // 배경음악 (public 기준 경로). 인트로를 탭하면 재생된다
  bgm: "/sheluvme.MP3",

  date: "2027-03-27T17:00:00+09:00",

  // 예식장 정보 (좌표는 OpenStreetMap의 기흥ICT밸리 SKV1 A동)
  venue: {
    name: "ICT밸리컨벤션",
    hall: "기흥ICT밸리 A동 Lobby",
    address: "경기 용인시 기흥구 기흥로 58-1",
    tel: "031-630-3600",
    lat: 37.2799902,
    lng: 127.1193573,
    links: {
      naver:
        "https://map.naver.com/p/search/" +
        encodeURIComponent("기흥ICT밸리 ICT밸리컨벤션"),
      kakao:
        "https://map.kakao.com/link/search/" +
        encodeURIComponent("ICT밸리컨벤션"),
    },
    transport: [
      {
        label: "지하철",
        lines: [
          "수인분당선 · 에버라인 기흥역 하차",
          "도보 이용 시 : 기흥역 2번 출구 도보 400m",
          "셔틀 이용 시 : 기흥역 1번 출구 셔틀버스 승차",
        ],
      },
      {
        label: "버스",
        lines: ["하차 정류장", "세종그랑시아 아파트 정류장", "기흥구청 정류장"],
      },
      {
        label: "주차",
        lines: [
          "주차장 : 동시 주차 1,600대 가능",
          "* 주소 검색 시 “용인시 기흥로 58-1” | “용인시 구갈동 679” | “기흥ICT밸리”",
        ],
      },
    ],
  } satisfies Venue,

  contacts: {
    groom: [
      { role: "신랑", name: "조영우", phone: "010-7504-2890" },
      { role: "신랑 아버지", name: "조국현", phone: "010-3778-2890" },
      { role: "신랑 어머니", name: "강민경", phone: "010-7504-2800" },
    ] satisfies Contact[],
    bride: [
      { role: "신부", name: "김지수", phone: "010-8557-1159" },
      { role: "신부 아버지", name: "박종세", phone: "010-9240-1159" },
      { role: "신부 어머니", name: "박윤희", phone: "010-2241-1159" },
    ] satisfies Contact[],
  },

  accounts: {
    groom: [
      { holder: "조영우", bank: "농협", number: "302-0764-6684-31" },
      { holder: "조국현", bank: "국민", number: "240-24-0211-759" },
      { holder: "강민경", bank: "농협", number: "207013-52-044931" },
    ] satisfies Account[],
    bride: [
      { holder: "박지수", bank: "농협", number: "356-1036-5051-53" },
      { holder: "박종세", bank: "농협", number: "217018-56-053935" },
      { holder: "박윤희", bank: "수협", number: "1010-2705-7675" },
    ] satisfies Account[],
  },

  // 공유 (썸네일은 public/envelope/bouquet.png 를 종이색 배경에 얹은 것)
  share: {
    url: "https://jisoo-yeongwoo.vercel.app",
    title: "지수 🤍 영우 결혼합니다",
    description: "2027년 3월 27일 토요일 오후 5시\nICT밸리컨벤션",
    imageUrl: "https://jisoo-yeongwoo.vercel.app/envelope/share-thumbnail.jpg",
    imageWidth: 800,
    imageHeight: 800,
  } satisfies ShareInfo,
};
