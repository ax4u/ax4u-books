// 진해 바다 상괭이 지도 — 현장 기관·보호단체·그림책 디렉터리 데이터.
// 각 기관이 공개한 번호·주소·주소록만 담는다. 확인되지 않은 값은 비워 둔다.

export type DirectoryCategoryId = "field" | "civic" | "books";

export type Channel = {
  label: string;
  phone?: string;
  email?: string;
  address?: string;
};

export type DirectoryLink = { label: string; href: string };

export type Organization = {
  id: string;
  name: string;
  category: "field" | "civic";
  place: string;
  role: string;
  tags: string[];
  channels: Channel[];
  links: DirectoryLink[];
};

export type PorpoiseBook = {
  id: string;
  title: string;
  kind: string;
  credits: string;
  publisher: string;
  year: string;
  blurb: string;
  channels?: Channel[];
  links?: DirectoryLink[];
};

export const DIRECTORY_CATEGORIES: {
  id: DirectoryCategoryId;
  label: string;
  caption: string;
  intro: string;
}[] = [
  {
    id: "field",
    label: "경남·부울경 현장 기관",
    caption: "보고, 구조하고, 지키는 창구",
    intro:
      "경남·부울경 바다에서 상괭이를 직접 관찰하고 구조하고 지키는 기관이에요. 생태해설 문의나 좌초·혼획 신고는 이 창구로 하면 가장 빠릅니다.",
  },
  {
    id: "civic",
    label: "국내 시민과학·보호단체",
    caption: "조사에 함께하고 기록을 남기는 곳",
    intro:
      "전국 단위로 상괭이를 조사하고 기록하는 시민과학·보호단체예요. 조사에 함께하고 싶거나 목격 기록을 남기고 싶을 때 연락해 보세요.",
  },
  {
    id: "books",
    label: "상괭이 그림책·다큐",
    caption: "아이와 읽고 수업에 쓰는 목록",
    intro:
      "상괭이를 주인공으로 세운 그림책과 다큐멘터리예요. 아이와 함께 읽거나 수업 자료로 쓸 때 참고하세요.",
  },
];

/** 좌초·혼획을 만났을 때 먼저 연락할 곳. */
export const STRANDING_CONTACTS: { label: string; number: string; note: string }[] = [
  { label: "긴급 신고", number: "119", note: "사람과 동물 모두" },
  { label: "해양경찰서", number: "", note: "가까운 해양경찰서" },
  { label: "국립수산과학원 고래연구센터", number: "052-270-0911", note: "고래류 구조·혼획 접수" },
  { label: "해양수산부 해양생태과", number: "044-200-5315", note: "보호생물 정책 창구" },
  { label: "국립해양생물자원관", number: "041-950-0804", note: "구조 안내" },
];

export const ORGANIZATIONS: Organization[] = [
  // ── 경남·부울경 현장 기관 ─────────────────────────────────────────
  {
    id: "mcj-kfem",
    name: "마산창원진해환경운동연합",
    category: "field",
    place: "경남 창원",
    role: "마산만·진해만·봉암갯벌 등 해양생태 보전과 해안 모니터링을 이어가요. 진해에서 가장 가까운 환경운동 창구예요.",
    tags: ["진해만", "봉암갯벌", "해안 모니터링"],
    channels: [
      { label: "주소", address: "경남 창원시 마산회원구 금강로 319" },
      { label: "전화", phone: "055-273-9006" },
      { label: "이메일", email: "mach@kfem.or.kr" },
    ],
    links: [{ label: "홈페이지 ↗", href: "https://mcj.ekfem.or.kr/" }],
  },
  {
    id: "koem-masan",
    name: "해양환경공단(KOEM) 마산지사",
    category: "field",
    place: "경남 창원",
    role: "진해·마산·통영·사천 연안의 해양환경과 보호생물 현장 관리를 맡아요. 지사·사업소별로 관할 해역이 나뉘어 있어요.",
    tags: ["해양환경", "보호생물", "현장 관리"],
    channels: [
      { label: "주소", address: "경남 창원시 마산합포구 드림베이대로 59" },
      { label: "마산지사", phone: "055-223-8833" },
      { label: "진해사업소", phone: "055-551-3028" },
      { label: "통영사업소", phone: "055-648-0453" },
      { label: "사천사업소", phone: "055-835-7034" },
    ],
    links: [],
  },
  {
    id: "tg-kfem",
    name: "통영거제환경운동연합",
    category: "field",
    place: "경남 통영·거제",
    role: "경남 연안 상괭이 폐사체 모니터링과 불법 포획·혼획 감시 캠페인을 벌여요. 통영과 거제에 사무소가 따로 있어요.",
    tags: ["폐사체 모니터링", "혼획 감시"],
    channels: [
      { label: "통영사무소", phone: "055-645-2588", address: "통영시 용남해안로 114-2" },
      { label: "거제사무소", phone: "055-632-9213", address: "거제시 거제중앙로 1274 2층" },
      { label: "이메일", email: "adminty@kfem.or.kr" },
    ],
    links: [{ label: "홈페이지 ↗", href: "http://www.tgkfem.or.kr/" }],
  },
  {
    id: "hanbada",
    name: "한국해양소년단 경남남부연맹",
    category: "field",
    place: "경남 통영",
    role: "청소년·가족 대상 통영 바다 상괭이 탐사 프로그램 '상괭이 수호대(구해줘! 상괭이 홈즈)'를 운영해요.",
    tags: ["청소년", "가족 탐사", "상괭이 수호대"],
    channels: [
      { label: "주소", address: "경남 통영시 도남로 269-20" },
      { label: "전화", phone: "055-646-8082" },
      { label: "전화", phone: "055-646-7925" },
      { label: "이메일", email: "sektkg@hanmail.net" },
    ],
    links: [{ label: "홈페이지 ↗", href: "http://www.hanbada.or.kr/" }],
  },
  {
    id: "hallyeo",
    name: "한려해상국립공원사무소",
    category: "field",
    place: "경남 사천",
    role: "사천 초양대교·창선대교 일대에서 AI 상괭이 모니터링 CCTV를 운영하며, 어미·새끼 관찰 기록과 상괭이 생태해설 프로그램을 함께 열어요.",
    tags: ["AI CCTV", "어미·새끼", "생태해설"],
    channels: [
      { label: "주소", address: "경남 사천시 사천대로 173" },
      { label: "사무소", phone: "055-860-5800" },
      { label: "생태해설", phone: "055-860-5851" },
    ],
    links: [{ label: "한려해상국립공원 ↗", href: "https://hallyeo.knps.or.kr/" }],
  },
  {
    id: "np-marine",
    name: "국립공원해양생태보전원",
    category: "field",
    place: "경남 사천",
    role: "국립공원 해양생태 보전을 맡는 기관이에요. 국립수산과학원·사천시와 상괭이 보전 협력을 이어가요.",
    tags: ["해양생태 보전", "보전 협력"],
    channels: [
      { label: "주소", address: "경남 사천시 사천대로 117" },
      { label: "전화", phone: "055-850-1716" },
    ],
    links: [],
  },
  {
    id: "sealife-busan",
    name: "SEA LIFE 부산아쿠아리움",
    category: "field",
    place: "부산 해운대",
    role: "해양동물 전문 구조·치료기관이에요. 거제·통영·남해 등 경남 해역에서 혼획·좌초된 상괭이를 긴급 구조하고 치료·재활·방류해요.",
    tags: ["긴급 구조", "치료·재활", "방류"],
    channels: [
      { label: "주소", address: "부산 해운대구 해운대해변로 266" },
      { label: "전화", phone: "051-740-1700" },
    ],
    links: [
      {
        label: "상괭이 보전활동 ↗",
        href: "https://www.visitsealife.com/busan/conservation/%EC%83%81%EA%B4%AD%EC%9D%B4-%EB%B3%B4%EC%A0%84%ED%99%9C%EB%8F%99/",
      },
    ],
  },
  {
    id: "nifs-whale",
    name: "국립수산과학원 고래연구소",
    category: "field",
    place: "울산 장생포",
    role: "국내 유일의 국가 고래류 연구기관이에요. 자원량·음향 조사, 혼획 저감 탈출망 연구, 고래류 구조와 혼획 접수를 함께 맡아요.",
    tags: ["자원량 조사", "탈출망 연구", "구조·혼획 접수"],
    channels: [
      { label: "주소", address: "울산 남구 장생포고래로 250" },
      { label: "대표", phone: "052-270-0900" },
      { label: "대표", phone: "052-270-0911" },
      { label: "생태·모니터링", phone: "052-270-0920" },
      { label: "혼획 관리", phone: "052-270-0940" },
    ],
    links: [
      { label: "기관 안내 ↗", href: "https://www.nifs.go.kr/contents/actionContentsCons0058.do" },
    ],
  },
  {
    id: "geojedo-captain",
    name: "거제자연의벗 · 거제에코투어",
    category: "field",
    place: "경남 거제",
    role: "거제 옥포만 일대에서 상괭이와 숭어떼를 목격하고 기록해요. 현장 목격 영상은 인스타그램과 유튜브에 올라와요.",
    tags: ["옥포만", "숭어떼", "목격 기록"],
    channels: [],
    links: [
      { label: "인스타그램 ↗", href: "https://www.instagram.com/geojedo_captain/" },
      { label: "유튜브 ↗", href: "http://www.youtube.com/@Geojedocaptain" },
    ],
  },
  {
    id: "green-busan",
    name: "부산녹색연합",
    category: "field",
    place: "부산",
    role: "가덕도 외양포·대항항 일대 탐사와 해양생태 감시를 이어가요. 가덕도 남단 탐사에 함께할 수 있어요.",
    tags: ["가덕도", "외양포", "해양생태 감시"],
    channels: [],
    links: [{ label: "홈페이지 ↗", href: "https://green-busan.org/" }],
  },

  // ── 국내 시민과학·보호단체 ───────────────────────────────────────
  {
    id: "paran",
    name: "해양시민과학센터 파란",
    category: "civic",
    place: "제주",
    role: "시민과학 조사팀 '상괭이편'을 운영해요. 선박 항해를 추적하고 다큐멘터리와 논문으로 기록을 남겨요.",
    tags: ["상괭이편", "시민과학", "항해 추적"],
    channels: [
      { label: "전화", phone: "064-738-3584" },
      { label: "전화", phone: "010-2131-3584" },
      { label: "이메일", email: "paran@greenkorea.org" },
    ],
    links: [
      { label: "홈페이지 ↗", href: "https://greenparan.org/" },
      { label: "인스타그램 @sanggwaeng_ ↗", href: "https://www.instagram.com/sanggwaeng_/" },
    ],
  },
  {
    id: "marc",
    name: "해양동물생태보전연구소 MARC",
    category: "civic",
    place: "전국 · 서남해",
    role: "장수진 박사가 이끄는 연구소예요. 서남해와 여수 등에서 상괭이의 음향·행동·생태·형태를 연구하고 시민참여과학 자료를 모아요.",
    tags: ["음향·행동 연구", "형태학", "시민참여과학"],
    channels: [
      { label: "전화", phone: "070-8028-3625" },
      { label: "이메일", email: "marckorea718@gmail.com" },
    ],
    links: [
      { label: "홈페이지 ↗", href: "https://marckorea718.org/" },
      { label: "연구·활동 안내 ↗", href: "https://marckorea718.org/25" },
      { label: "인스타그램 ↗", href: "https://www.instagram.com/marckorea718/" },
    ],
  },
  {
    id: "planocean",
    name: "사단법인 플랜오션",
    category: "civic",
    place: "서울",
    role: "이영란 대표가 이끌어요. '상괭이 보전 네트워크'를 운영하고 거제 등 좌초 대응 자원봉사 네트워크를 만들어요.",
    tags: ["상괭이 보전 네트워크", "좌초 대응", "자원봉사"],
    channels: [
      { label: "전화", phone: "02-6497-6001" },
      { label: "이메일", email: "support@planocean.or.kr" },
    ],
    links: [{ label: "홈페이지 ↗", href: "https://www.planocean.or.kr/" }],
  },
  {
    id: "hotpinkdolphins",
    name: "핫핑크돌핀스",
    category: "civic",
    place: "제주 · 경남 고성",
    role: "토종돌고래 상괭이와 남방큰돌고래를 지키는 현장 단체예요. 경남 고성 상괭이 보호구역 서식실태 조사에 참여하고 탈출어망 의무화를 촉구해요.",
    tags: ["보호구역 조사", "탈출어망", "현장 모니터링"],
    channels: [
      { label: "전화", phone: "064-772-3366" },
      { label: "이메일", email: "hotpinkdolphins@gmail.com" },
    ],
    links: [
      { label: "홈페이지 ↗", href: "http://hotpinkdolphins.org/" },
      { label: "인스타그램 ↗", href: "https://www.instagram.com/hotpinkdolphins/" },
    ],
  },
];

export const PORPOISE_BOOKS: PorpoiseBook[] = [
  {
    id: "baby-dolphin-trip",
    title: "아기 돌고래 상괭이의 우리 바다 여행",
    kind: "그림책",
    credits: "글 보리 · 그림 조광현",
    publisher: "도서출판 보리",
    year: "2023.01",
    blurb: "우리 바다에 사는 아기 상괭이의 눈으로 바다를 따라가는 그림책이에요.",
    channels: [{ label: "출판사", phone: "031-955-3535" }],
  },
  {
    id: "jeju-miso",
    title: "제주 상괭이 미소",
    kind: "그림책",
    credits: "글·그림 김지윤",
    publisher: "더그린박스",
    year: "2022.07",
    blurb: "안강망에 갇힌 아기 상괭이 '미소'의 이야기를 담았어요. 혼획 문제를 아이 눈높이로 풀어요.",
  },
  {
    id: "blue-sea-porpoise",
    title: "푸른 바다의 상괭이",
    kind: "그림책",
    credits: "글 민준영 · 그림 유지은",
    publisher: "춘희네책방",
    year: "2023.09",
    blurb: "태안 기름 유출과 부산 상괭이 병원의 치료 실화를 바탕으로 한 '맑음이' 이야기예요.",
  },
  {
    id: "help",
    title: "HELP!",
    kind: "그림책",
    credits: "글·그림 이우현(열음)",
    publisher: "책마을해리",
    year: "2023.06",
    blurb: "아기 상괭이와 혼획 문제를 글자 없이 그림으로 전하는 그림책이에요.",
  },
  {
    id: "returned-porpoise",
    title: "돌아온 우리 상괭이",
    kind: "그림책",
    credits: "글·그림 소중애",
    publisher: "더좋은출판",
    year: "2023.08",
    blurb: "태안 앞바다로 돌아온 상괭이 가족의 이야기예요.",
  },
  {
    id: "half-of-us",
    title: "상괭이, 우리 반쪽이",
    kind: "창작동화",
    credits: "글 김일광 · 그림 혜영드로잉",
    publisher: "현북스",
    year: "2024.02",
    blurb: "상괭이와 사람이 함께 살아가는 이야기를 담은 창작동화예요.",
    links: [{ label: "그림 작가 인스타그램 @hyeyoungdrawing ↗", href: "https://www.instagram.com/hyeyoungdrawing/" }],
  },
  {
    id: "dolphin-man",
    title: "생태다큐 '돌핀맨'",
    kind: "다큐멘터리",
    credits: "연출 이정준 감독",
    publisher: "",
    year: "",
    blurb:
      "『바다의 경고 - 사라지는 고래들』과 『대멸종』을 연출했어요. 안강망 탈출장치를 4,700시간 실증 촬영했고, 시민과학 프로젝트 <상괭이편>의 선장을 맡았어요.",
  },
];
