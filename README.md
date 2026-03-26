# Discord Bot Template

Node.js와 `discord.js`로 만든 최소 디스코드 봇 템플릿입니다.
설정은 `src/config/`에서, 이벤트는 `src/events/`에서, 커맨드 실행 로직은 `src/services/`에서 관리합니다.

## 포함된 기능

- `/ping`
- `/hello`
- `.env` 기반 설정
- 길드 전용 또는 글로벌 slash command 등록
- 이벤트 분리 구조
- 배치 작업용 `jobs` 시작점

## 빠른 시작

1. 디스코드 개발자 포털에서 새 애플리케이션을 만듭니다.
2. Bot 섹션에서 봇을 추가하고 토큰을 발급받습니다.
3. Installation 섹션에서 앱을 서버에 설치합니다.
   - 최소 scope: `bot`, `applications.commands`
   - 최소 권한 예시: `Send Messages`
4. `.env.example`을 참고해서 `.env` 파일을 만듭니다.
5. 의존성을 설치합니다.
6. slash command를 등록합니다.
7. 봇을 실행합니다.

```bash
npm install
cp .env.example .env
npm run register
npm start
```

## 환경 변수

```env
DISCORD_TOKEN=your-bot-token
DISCORD_CLIENT_ID=your-application-id
DISCORD_GUILD_ID=your-test-server-id
```

- `DISCORD_GUILD_ID`를 넣으면 테스트 서버에만 빠르게 명령이 등록됩니다.
- `DISCORD_GUILD_ID`를 비우면 글로벌 명령으로 등록됩니다.

## 최종 디렉토리 구조

```text
.
├── package.json
├── src
│   ├── bot
│   │   └── index.js
│   ├── commands
│   │   ├── hello.js
│   │   ├── index.js
│   │   └── ping.js
│   ├── config
│   │   ├── env.js
│   │   └── index.js
│   ├── events
│   │   ├── index.js
│   │   ├── interaction-create.js
│   │   └── ready.js
│   ├── jobs
│   │   └── index.js
│   ├── services
│   │   ├── command-service.js
│   │   └── index.js
│   ├── index.js
│   └── register-commands.js
└── .env.example
```

## 구조 설명

- `commands`: slash command 단위 모듈
- `config`: 환경변수 로드, 검증, 설정 객체 생성
- `events`: Discord 이벤트 등록과 처리
- `services`: 커맨드 라우팅 같은 앱 로직
- `jobs`: 크론 잡, 주기 작업을 붙일 시작점

## 더 확장할 때 추천 구조

지금 단계에서는 위 구조면 충분합니다. 기능이 더 커질 때만 아래를 추가하는 편이 과하지 않습니다.

```text
src
├── interactions
├── repositories
├── utils
└── middlewares
```

- `interactions`: 버튼, 모달, 셀렉트 메뉴
- `repositories`: DB 또는 외부 저장소 접근
- `utils`: 공통 포맷터, 헬퍼 함수
- `middlewares`: 권한 검사, cooldown, 공통 에러 처리

## 검토 결과

- 지금 시점에서는 `events`, `services`, `jobs`까지가 적당한 확장선입니다.
- `webhooks`는 외부 서비스가 서버로 직접 콜백을 보내야 할 때만 필요합니다.
- `node-cron` 같은 스케줄러 패키지는 실제 정기 작업이 생길 때 추가해도 늦지 않습니다.
- DB가 붙기 전에는 `repositories`를 미리 만들 필요는 없습니다.
