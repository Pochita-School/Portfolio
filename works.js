/* =========================================================
   여기만 고치면 사이트 내용이 바뀌어요 ✏️
   ========================================================= */

/* 1) 내 정보 */
const SITE = {
  name: "포치타",                     // 왼쪽 위 이름
  title: ["Make it", "move"], // 첫 화면 큰 글자 (줄마다 하나씩)
  reel: "https://youtu.be/kvjKw9RhE6k",   // ▶ 버튼을 누르면 나오는 쇼릴 영상 (유튜브 링크 또는 mp4 파일)
  email: "schoolmin04@gmail.com",
  instagram: "",   // 내 인스타 주소 전체를 넣기 (예: "https://instagram.com/내아이디"). 비워 두면 글자만 보이고 연결은 안 돼요
  youtube: "",     // 내 유튜브 채널 주소 전체를 넣기. 비워 두면 글자만 보이고 연결은 안 돼요
};

/* 2) 작품 목록
   - 한 덩어리 { ... } 가 카드 1장이에요. 복사해서 붙이면 카드가 늘어나요.
   - thumb : assets 폴더에 넣은 썸네일 이미지 (jpg/png/gif). 비워 두면 색 그라데이션이 나와요.
   - video : 카드를 누르면 크게 재생할 영상 (mp4). 없으면 "" 로 두기.
   - link  : 카드를 누르면 새 창으로 열 주소 (유튜브, 비핸스 등). video 가 있으면 video 가 먼저예요.
   - cat   : "Motion" · "3D" · "UI/UX" · "Game" 중 하나 (그라데이션 색이 달라져요)
   - frames: (선택) 장면 이미지 여러 장. Stills 칸 위에서 마우스를 좌우로 움직이면 장면이 넘어가요.
             예) frames: ["assets/toss-1.jpg", "assets/toss-2.jpg", "assets/toss-3.jpg"]
             비워 두면 썸네일만 보여요.
*/
const WORKS = [
  { title: "Project 01", cat: "Motion", year: "2026", thumb: "", video: "", link: "", frames: [] },
  { title: "Project 02", cat: "3D",     year: "2026", thumb: "", video: "", link: "", frames: [] },
  { title: "Project 03", cat: "UI/UX",  year: "2026", thumb: "", video: "", link: "", frames: [] },
  { title: "Project 04", cat: "Game",   year: "2026", thumb: "", video: "", link: "", frames: [] },
  { title: "Project 05", cat: "Motion", year: "2026", thumb: "", video: "", link: "", frames: [] },
];

/* 예시) 이렇게 채우면 돼요
  { title: "Toss", cat: "Motion", year: "2026", thumb: "assets/toss.jpg", video: "assets/toss.mp4", link: "", frames: [] },
*/
