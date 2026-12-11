# 포트폴리오 사이트 (A 쇼릴)

## 파일 구성
- index.html : 화면 뼈대
- style.css  : 디자인 (색·글꼴·움직임)
- works.js   : ✏️ 내 정보와 작품 목록 (여기만 고치면 돼요)
- script.js  : works.js 를 화면에 그려 주는 코드
- assets/    : 썸네일·영상 파일

## 맥에서 미리 보기
1. 폴더를 VS Code 로 열기 (File > Open Folder)
2. 왼쪽 Extensions(⇧⌘X)에서 "Live Server" 설치
3. index.html 을 연 상태로 오른쪽 아래 "Go Live" 클릭 → 브라우저에서 바로 보임, 저장(⌘S)하면 자동 새로고침

## GitHub Pages 로 무료 배포
1. github.com 에서 오른쪽 위 + > New repository
2. 이름을 `아이디.github.io` 로 만들기 (Public) → 주소가 https://아이디.github.io 가 돼요
3. 저장소 화면에서 "uploading an existing file" 클릭 → 이 폴더 안의 파일들을 전부 끌어다 놓기 → Commit changes
4. Settings > Pages > Source 를 "Deploy from a branch", Branch 를 main / (root) 로 두고 Save
5. 1~2분 뒤 https://아이디.github.io 접속

## 작품 추가하는 법
1. 썸네일과 영상을 assets 폴더에 넣기
2. works.js 의 WORKS 안에 한 줄 복사해서 붙이고 제목·파일 이름 바꾸기
3. GitHub 저장소에도 같은 파일을 다시 올리기 (Add file > Upload files)
