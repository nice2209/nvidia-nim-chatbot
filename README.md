# NVIDIA NIM Chatbot

NVIDIA의 [build.nvidia.com](https://build.nvidia.com) API를 활용한 AI 챗봇 웹앱입니다.  
100개 이상의 NVIDIA NIM 모델을 드롭다운에서 선택해 바로 대화할 수 있습니다.

## 주요 기능

- **모델 자동 탐색** — API에서 사용 가능한 모든 LLM 모델을 자동으로 가져와 드롭다운에 표시
- **스트리밍 응답** — 토큰 단위 실시간 스트리밍으로 빠른 응답 체감
- **대화 히스토리** — 같은 세션 내 멀티턴 대화 유지
- **시스템 프롬프트** — 접이식 패널에서 시스템 프롬프트 자유롭게 수정
- **대화 초기화** — 버튼 한 번으로 새 대화 시작

## 기술 스택

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [openai](https://www.npmjs.com/package/openai) npm 패키지 (NVIDIA API는 OpenAI 호환)

---

## 시작하기

### 1단계 — NVIDIA API 키 발급

1. [build.nvidia.com](https://build.nvidia.com)에 접속해 계정을 만들거나 로그인합니다.

   ![build.nvidia.com 로그인](https://i.imgur.com/placeholder1.png)

2. 우측 상단 프로필 아이콘 → **API Keys** 메뉴로 이동합니다.

3. **Generate API Key** 버튼을 클릭합니다.

4. 생성된 키(`nvapi-...`)를 복사해 안전한 곳에 보관합니다.

> **참고** 신규 계정은 크레딧이 제공되어 무료로 테스트할 수 있습니다.  
> API 키는 한 번만 표시되므로 반드시 복사해두세요.

---

### 2단계 — 프로젝트 클론

```bash
git clone https://github.com/YOUR_USERNAME/nvidia-chatbot.git
cd nvidia-chatbot
```

### 3단계 — 패키지 설치

```bash
npm install
```

### 4단계 — 환경변수 설정

프로젝트 루트에 `.env.local` 파일을 새로 만들고 아래 내용을 입력합니다.

```env
NVIDIA_API_KEY=nvapi-여기에_복사한_키_붙여넣기
```

> `.env.local`은 `.gitignore`에 포함되어 있어 Git에 올라가지 않습니다. API 키를 절대 커밋하지 마세요.

### 5단계 — 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3001](http://localhost:3001)을 열면 챗봇이 실행됩니다.

---

## 사용 방법

### 모델 선택
상단 드롭다운에서 원하는 NVIDIA NIM 모델을 선택합니다.

추천 모델:
| 모델 | 특징 |
|------|------|
| `meta/llama-3.1-70b-instruct` | 범용, 균형 잡힌 성능 |
| `meta/llama-3.1-405b-instruct` | 최고 성능, 느림 |
| `mistralai/mixtral-8x7b-instruct-v0.1` | 빠르고 효율적 |
| `nvidia/llama-3.1-nemotron-70b-instruct` | NVIDIA 최적화 |

### 시스템 프롬프트 설정
`System Prompt ▼` 를 클릭해 펼치면 AI의 역할이나 행동 방식을 지정할 수 있습니다.

예시:
```
You are a helpful Korean assistant. Always respond in Korean.
```

### 메시지 전송
- 하단 입력창에 메시지 입력 후 `Enter` 또는 **전송** 버튼
- `Shift + Enter` 로 줄바꿈

### 대화 초기화
우측 상단 **대화 초기화** 버튼으로 새 대화를 시작합니다.

---

## 프로젝트 구조

```
nvidia-chatbot/
├── app/
│   ├── api/
│   │   ├── chat/route.ts        # 스트리밍 채팅 엔드포인트
│   │   └── models/route.ts      # 모델 목록 조회 엔드포인트
│   ├── layout.tsx
│   ├── page.tsx                 # 메인 UI
│   └── globals.css
├── components/
│   ├── chat-input.tsx           # 메시지 입력창
│   ├── chat-messages.tsx        # 대화 메시지 목록
│   ├── model-selector.tsx       # 모델 드롭다운
│   └── system-prompt-panel.tsx  # 시스템 프롬프트 패널
├── .env.example                 # 환경변수 예시 (키 없음)
└── .env.local                   # 실제 API 키 (gitignore됨, 직접 생성 필요)
```

---

## API 엔드포인트

| 메서드 | 경로 | 설명 |
|--------|------|------|
| `GET` | `/api/models` | NVIDIA API에서 사용 가능한 LLM 모델 목록 반환 |
| `POST` | `/api/chat` | 스트리밍 채팅 응답 |

**POST /api/chat 요청 형식:**
```json
{
  "model": "meta/llama-3.1-70b-instruct",
  "messages": [
    { "role": "user", "content": "안녕하세요!" }
  ],
  "systemPrompt": "You are a helpful assistant."
}
```

---

## 환경변수

| 변수명 | 필수 | 설명 |
|--------|------|------|
| `NVIDIA_API_KEY` | ✅ | NVIDIA NIM API 키 (`nvapi-...` 형식) |

---

## 트러블슈팅

### "NVIDIA_API_KEY not set" 에러
- `.env.local` 파일이 없거나 키가 잘못 설정된 것입니다.
- 파일 위치: 프로젝트 루트 (`package.json`과 같은 폴더)
- 파일 생성 후 반드시 서버를 재시작하세요 (`Ctrl+C` → `npm run dev`)

### "Loading models..." 상태에서 멈춤
- 네트워크가 `integrate.api.nvidia.com` (HTTPS 443포트)에 접근 가능한지 확인하세요.
- 방화벽이나 VPN이 아웃바운드 연결을 차단하고 있을 수 있습니다.
- API 키가 유효한지 [build.nvidia.com](https://build.nvidia.com)에서 확인하세요.

### 특정 모델에서 오류 발생
- 일부 모델은 별도의 권한이 필요하거나 현재 사용 불가 상태일 수 있습니다.
- 다른 모델로 전환해보세요.

### 모델이 목록에 없음
- 임베딩, Rerank, TTS, Whisper 모델은 채팅 용도가 아니어서 자동 필터링됩니다.
- `app/api/models/route.ts`의 필터 조건을 직접 수정해 조절할 수 있습니다.

---

## 라이선스

MIT
