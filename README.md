# 출산지원 노트

공공기관 공식 자료로 확인한 전국 및 대구광역시 임신·출산 혜택 안내입니다. 확인 표시는 현재 브라우저에 저장됩니다.

## 미리보기

Node.js 22 이상에서 아래 명령을 실행하고 브라우저에서 `http://127.0.0.1:4173`을 엽니다.

```sh
npm run preview
```

`npm run build`는 `dist/`에 HTML, CSS, JavaScript, 삽화를 생성합니다.

## Workers Static Assets

Cloudflare 계정에 로그인한 환경에서 배포합니다. 첫 실행에는 npm에서 Wrangler를 내려받습니다. Worker 이름은 `wrangler.jsonc`의 `name`에서 변경할 수 있습니다.

```sh
npm run deploy
```

Cloudflare 대시보드에서 저장소를 연결할 때 빌드 명령은 `npm run build`, 배포 명령은 `npx wrangler deploy`를 사용합니다. [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)

## 정책 수정

`src/policies.mjs`에서 혜택 제목, 금액, 신청 조건, 공식 링크와 검토일을 수정한 뒤 빌드합니다. 기존 항목의 ID는 저장된 확인 상태에 연결되므로 같은 제도는 ID를 유지합니다.

## 삽화

`src/assets/`의 WebP 삽화 6종은 기본 ImageGen으로 만들었습니다. 공통 프롬프트에는 투명 배경, 장밋빛·살구색·크림색 위주의 팔레트, 코코아색 연필선과 과슈 질감, 글자가 없는 동화책 삽화를 지정했습니다.

| 파일 | 프롬프트의 주제 |
| --- | --- |
| `hero.webp` | 장밋빛 카디건을 입고 잠든 신생아를 안은 엄마 |
| `before.webp` | 배를 감싸 안은 임신부와 작은 산모수첩 |
| `after.webp` | 분홍색 포대기에 싸여 요람에서 자는 신생아 |
| `benefits.webp` | 바우처 카드, 동전, 꽃이 담긴 분홍 봉투 |
| `extra.webp` | 하트가 달린 의료 가방과 청진기 |
| `daegu.webp` | 83타워, 낮은 건물, 꽃나무가 있는 대구 풍경 |
