# MBTI 케미 마스터 (MBTI Chemistry Master)
# 프론트엔드 목업 완결 전용 프롬프트

────────────────────────────────────────────────────────
프로젝트명: MBTI 케미 마스터 (MBTI Chemistry Master)

목적:
사용자가 자신과 상대방의 MBTI를 선택하면 시각적으로 화려하고
위트 있는 궁합 등급(S+~F) 및 관계 별칭을 제공하는 모바일 최적화
프론트엔드 목업

서비스 유형:
엔터테인먼트 / 관계 분석 / 모바일 웹앱

MVP 범위:
홈 → MBTI 선택 → 분석 애니메이션 → 결과 리포트 → 결제 시뮬레이션
→ 프리미엄 공략집 → 전체 궁합표

이 문서는 프론트엔드 목업 완결 전용이다.
이 문서를 그대로 입력하면 프론트엔드 목업이 완결 형태로 생성되어야 한다.
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[중요 선언 — 반드시 준수]
────────────────────────────────────────────────────────

이 프로젝트는 UI/UX 테스트용 프론트엔드 목업이다.

- 어떤 서버도 생성하지 않는다.
- 어떤 데이터베이스도 생성하지 않는다.
- 어떤 API route도 생성하지 않는다.
- 어떤 외부 요청도 하지 않는다.
- fetch/axios 같은 네트워크 코드를 만들지 않는다.
- 환경변수를 요구하지 않는다.
- 인증 시스템을 생성하지 않는다.
- 결제 SDK를 설치하지 않는다.
- 외부 연동을 가정하지 않는다.

모든 데이터는 로컬 JSON 더미 파일(/data/routes/*.json)에서만 가져온다.
모든 인터랙션은 로컬 상태 변화로만 시뮬레이션한다.

Zero Backend Assumption을 반드시 유지한다.

가장 중요: 반드시 Mobile-First 레이아웃으로 작성한다.
데스크톱 뷰보다 모바일 세로형 뷰포트(390px 기준)에 최적화한다.
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[PRD 요약 — UI 기준]
────────────────────────────────────────────────────────

1. What
두 사람의 MBTI를 입력하면 S+~F 등급의 궁합 점수, 관계 별칭,
케미 키워드, 위트 있는 한 줄 코멘트를 제공하는 모바일 서비스

2. Value
- 등급제(S+/S/A/B/C/D/F) 및 감각적인 별칭으로 직관적 결과 전달
- 인스타그램 스토리·카카오톡 공유에 최적화된 결과 카드 비주얼
- 모바일 네이티브 앱 같은 페이지 전환 애니메이션
- 결제 시뮬레이션을 통한 프리미엄 공략집 UX 검증

3. JTBD
- 친구와 카페에서 즉석으로 궁합을 확인하고 싶다
- 결과를 캡처해서 SNS에 공유하고 싶다
- 잘 맞는 이유와 대처법을 구체적으로 알고 싶다

4. Primary Personas

Persona A — 공유형
- 결과 스크린샷을 인스타 스토리에 올리는 것이 목적
- 비주얼이 예쁘지 않으면 이탈

Persona B — 탐구형
- MBTI를 깊이 공부하고 싶어함
- 프리미엄 공략집 구매 의향 높음

Persona C — 지인 확인형
- 여러 조합을 빠르게 눌러보는 캐주얼 사용자
- 빠른 전환 속도가 중요

5. Non-Goals
- PC 전용 와이드 레이아웃 설계
- 가로 모드 대응 (세로 모드 고정)
- 실제 금전 거래 및 정산
- 로그인 / 회원 시스템
- 1:N 단체 궁합 분석
- 다국어 지원

6. MVP Metrics
- 홈 → 결과까지 3 터치 이내 완료
- 16개 MBTI 버튼이 모바일 화면에 한 번에 표시
- 결과 카드가 모바일 캡처 영역(390×844) 안에 핵심 정보 완결
- Loading → Result 전환 애니메이션 2.5초 이내 완료
- 결제 시뮬레이션 플로우 이탈 없이 완주
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[기술 스택]
────────────────────────────────────────────────────────

Framework : Next.js 14 (App Router)
Styling   : Tailwind CSS
Animation : Framer Motion (페이지 전환, 로딩 효과)
Font      : Google Fonts — Pretendard (한국어), Space Grotesk (영문)
State     : React useState / useContext (전역 선택 상태 관리)
Router    : Next.js App Router (useRouter, useParams)
Data      : /public/data/routes/*.json (로컬 정적 파일)
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[모바일 UX 디자인 시스템]
────────────────────────────────────────────────────────

뷰포트
- 기준: 390×844px (iPhone 14 Pro)
- min-height: 100dvh 사용 (브라우저 주소창 제외한 실 높이)
- 세로 고정, 가로 모드 비대응

Touch Targets
- 모든 버튼·선택 영역 최소 48×48px 이상
- MBTI 버튼: 최소 72×48px (4열 그리드 기준)

색상 팔레트 (OLED 최적화)
- Background : #0A0A0F (딥 블랙)
- Primary    : #9D4EDD (네온 퍼플)
- Secondary  : #C77DFF (라이트 퍼플)
- Accent     : #E040FB (핑크 바이올렛)
- Text       : #F8F8FF (오프 화이트)
- Surface    : #16162A (다크 네이비)
- Border     : #2D2D4E
- Grade-S+   : #FFD700 (골드)
- Grade-S    : #FBBF24 (옐로우)
- Grade-A    : #C77DFF (퍼플)
- Grade-B    : #56CFE1 (시안)
- Grade-C    : #80B918 (그린)
- Grade-D    : #9CA3AF (그레이)
- Grade-F    : #EF4444 (레드)

타이포그래피
- 제목   : Space Grotesk Bold 28px
- 부제목 : Pretendard SemiBold 20px
- 본문   : Pretendard Regular 15px
- 캡션   : Pretendard Regular 12px

애니메이션
- 페이지 전환: Slide-in (오른쪽 → 왼쪽) 또는 Fade, duration 280ms
- 버튼 Active : scale(0.94) + opacity 0.8, duration 100ms
- Loading  : 방사형 스캐닝 원형 파동 + 퍼센트 카운트업

Safe Area
- padding-top    : env(safe-area-inset-top)
- padding-bottom : env(safe-area-inset-bottom)
- Sticky 하단 바 : pb-[calc(1.5rem+env(safe-area-inset-bottom))]

공통 컴포넌트
- <GradeEmblem grade="S+|S|A|B|C|D|F" />   — 등급 엠블럼
- <MbtiButton type="INFP" selected />  — MBTI 선택 버튼
- <StickyBottomBar />                  — 하단 고정 CTA 영역
- <PageTransition />                   — 슬라이드 전환 래퍼
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[라우터 목록 (IA 고정)]
────────────────────────────────────────────────────────

루트는 이후 변경하지 않는다.

/              — 메인 홈
/select        — MBTI 선택
/loading       — 분석 애니메이션
/result/:my/:your  — 결과 리포트
/chart         — 전체 궁합표
/checkout      — 결제 시뮬레이션
/report/:id    — 프리미엄 공략집
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[공통 UI 규칙]
────────────────────────────────────────────────────────

TopBar (전역 고정 아님 — 각 페이지 개별 선언)
- 좌측 : ← 뒤로가기 아이콘 (홈에서는 미표시)
- 중앙 : 페이지 타이틀 or 로고
- 우측 : ⊞ 전체 궁합표 아이콘 (/chart 이동)

MBTI 유형 목록 (16개 — 순서 고정)
INTJ INTP ENTJ ENTP
INFJ INFP ENFJ ENFP
ISTJ ISTP ESTJ ESTP
ISFJ ISFP ESFJ ESFP

버튼 규칙
- Primary   : 궁합 확인하기, 프리미엄 공략집 구매, 결제 성공 시뮬
  → 그라데이션 bg (primary → accent), 높이 56px, 전체 너비
- Secondary : 뒤로가기, 이미지 저장, 링크 복사
  → border 1px (border-color), 높이 48px
- Disabled  : opacity-40, pointer-events-none

Empty 상태
- 텍스트: "아직 선택하지 않았어요 👆"
- 버튼: [처음으로 돌아가기] → /

Error 상태
- 텍스트: "데이터를 불러올 수 없어요"
- 버튼: [다시 시도] → 현재 경로 재진입
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[라우터별 JSON 데이터]
────────────────────────────────────────────────────────

────────────────────────
/data/routes/home.json
────────────────────────
{
  "__mock": { "mode": "success" },
  "view": {
    "headline": "우리 사이, 몇 점일까?",
    "subheadline": "MBTI로 알아보는 케미 등급",
    "ctaLabel": "궁합 확인하기",
    "rankingTitle": "오늘의 인기 케미 TOP 3",
    "ranking": [
      { "pair": "INTJ × ENTP", "grade": "S+", "alias": "결혼이든 뭐든 해라" },
      { "pair": "INTJ × INTJ", "grade": "S", "alias": "궁합좋디" },
      { "pair": "INTJ × INTP", "grade": "A", "alias": "친구까지는 괜찮다" }
    ]
  },
  "actions": {
    "start": "GO_SELECT"
  }
}

────────────────────────
/data/routes/select.json
────────────────────────
{
  "__mock": { "mode": "success" },
  "view": {
    "myLabel": "나의 MBTI는?",
    "yourLabel": "상대방 MBTI는?",
    "ctaLabel": "궁합 확인하기",
    "ctaDisabledLabel": "두 개를 모두 선택해주세요",
    "types": [
      "INTJ","INTP","ENTJ","ENTP",
      "INFJ","INFP","ENFJ","ENFP",
      "ISTJ","ISTP","ESTJ","ESTP",
      "ISFJ","ISFP","ESFJ","ESFP"
    ]
  },
  "actions": {
    "selectMy": "SELECT_MY",
    "selectYour": "SELECT_YOUR",
    "confirm": "GO_LOADING"
  }
}

────────────────────────
/data/routes/loading.json
────────────────────────
{
  "__mock": { "mode": "success" },
  "view": {
    "durationMs": 2500,
    "messages": [
      "성격 파동 분석 중...",
      "케미 지수 계산 중...",
      "등급 확정 중..."
    ],
    "particleCount": 60
  },
  "actions": {
    "complete": "GO_RESULT"
  }
}

────────────────────────
/data/routes/result.json
────────────────────────
{
  "__mock": { "mode": "success" },
  "compatibility": {
    "ENFP_INTJ": {
      "grade": "S",
      "alias": "자석 같은 사이",
      "score": 96,
      "keywords": ["이끌림", "보완", "성장"],
      "summary": "정반대라 오히려 완벽히 맞아요. 서로가 서로의 세계를 넓혀주는 베스트 케미!",
      "chemistry": "ENFP의 자유로운 에너지가 INTJ의 날카로운 비전과 만나 폭발적 시너지를 만들어요.",
      "tip": "INTJ가 가끔 냉정해 보여도 오해하지 마세요 — 그건 집중 모드예요 😄",
      "premiumUnlocked": false
    },
    "INFP_ENFJ": {
      "grade": "A",
      "alias": "소울메이트",
      "score": 88,
      "keywords": ["공감", "이해", "따뜻함"],
      "summary": "말하지 않아도 통하는 사이. 서로의 감수성을 깊이 이해해요.",
      "chemistry": "INFP의 풍부한 내면과 ENFJ의 따뜻한 리더십이 완벽한 감정적 안전망을 형성해요.",
      "tip": "때로는 서로 솔직하게 원하는 걸 말하는 연습을 해보세요!",
      "premiumUnlocked": false
    },
    "ESTP_ISFJ": {
      "grade": "B",
      "alias": "균형의 이중주",
      "score": 74,
      "keywords": ["안정", "현실", "배려"],
      "summary": "다르기 때문에 배울 게 많아요. 의식적으로 노력하면 좋은 팀이 돼요.",
      "chemistry": "ESTP의 추진력이 ISFJ의 섬세한 배려를 만나 서로의 빈틈을 채워줘요.",
      "tip": "ESTP는 속도를, ISFJ는 감정 표현을 조금씩 맞춰가 보세요!",
      "premiumUnlocked": false
    },
    "DEFAULT": {
      "grade": "B",
      "alias": "가능성의 사이",
      "score": 70,
      "keywords": ["탐색", "노력", "이해"],
      "summary": "이 조합만의 독특한 케미가 있어요. 서로를 알아가는 과정이 매력이에요.",
      "chemistry": "서로 다른 에너지가 충돌하기도 하지만, 그 과정에서 성장하는 두 사람이에요.",
      "tip": "대화를 더 자주 나눠보세요. 말로 표현할수록 가까워져요!",
      "premiumUnlocked": false
    }
  },
  "gradeConfig": {
    "S+": { "label": "환상의 천생연분", "color": "#FFD700", "emoji": "✨" },
    "S": { "label": "아주 좋은 관계", "color": "#FBBF24", "emoji": "🌟" },
    "A": { "label": "시너지가 좋은 사이", "color": "#C77DFF", "emoji": "💜" },
    "B": { "label": "무난하고 평범한 사이", "color": "#56CFE1", "emoji": "💙" },
    "C": { "label": "조금씩 배려가 필요한 사이", "color": "#80B918", "emoji": "💚" },
    "D": { "label": "상극에 가까운 주의 단계", "color": "#9CA3AF", "emoji": "🩶" },
    "F": { "label": "파란만장한 도전 과제", "color": "#EF4444", "emoji": "💔" }
  },
  "actions": {
    "saveImage": "SAVE_IMAGE",
    "copyLink": "COPY_LINK",
    "unlock": "GO_CHECKOUT",
    "retry": "GO_SELECT",
    "chart": "GO_CHART"
  }
}

────────────────────────
/data/routes/chart.json
────────────────────────
{
  "__mock": { "mode": "success" },
  "view": {
    "title": "전체 궁합표",
    "description": "16×16 모든 조합을 한눈에",
    "types": [
      "INTJ","INTP","ENTJ","ENTP",
      "INFJ","INFP","ENFJ","ENFP",
      "ISTJ","ISTP","ESTJ","ESTP",
      "ISFJ","ISFP","ESFJ","ESFP"
    ],
    "gradeMatrix": {
      "INTJ": { "INTJ":"B","INTP":"A","ENTJ":"A","ENTP":"S","INFJ":"A","INFP":"B","ENFJ":"B","ENFP":"S","ISTJ":"B","ISTP":"C","ESTJ":"C","ESTP":"D","ISFJ":"C","ISFP":"C","ESFJ":"D","ESFP":"D" },
      "INTP": { "INTJ":"A","INTP":"B","ENTJ":"B","ENTP":"A","INFJ":"B","INFP":"A","ENFJ":"C","ENFP":"A","ISTJ":"C","ISTP":"B","ESTJ":"C","ESTP":"C","ISFJ":"D","ISFP":"B","ESFJ":"D","ESFP":"C" },
      "ENTJ": { "INTJ":"A","INTP":"B","ENTJ":"B","ENTP":"A","INFJ":"S","INFP":"B","ENFJ":"B","ENFP":"A","ISTJ":"A","ISTP":"A","ESTJ":"B","ESTP":"B","ISFJ":"B","ISFP":"C","ESFJ":"C","ESFP":"C" },
      "ENTP": { "INTJ":"S","INTP":"A","ENTJ":"A","ENTP":"B","INFJ":"A","INFP":"A","ENFJ":"B","ENFP":"B","ISTJ":"C","ISTP":"B","ESTJ":"C","ESTP":"B","ISFJ":"D","ISFP":"C","ESFJ":"D","ESFP":"B" },
      "INFJ": { "INTJ":"A","INTP":"B","ENTJ":"S","ENTP":"A","INFJ":"B","INFP":"A","ENFJ":"A","ENFP":"S","ISTJ":"B","ISTP":"C","ESTJ":"B","ESTP":"C","ISFJ":"B","ISFP":"A","ESFJ":"B","ESFP":"C" },
      "INFP": { "INTJ":"B","INTP":"A","ENTJ":"B","ENTP":"A","INFJ":"A","INFP":"B","ENFJ":"S","ENFP":"A","ISTJ":"C","ISTP":"B","ESTJ":"D","ESTP":"C","ISFJ":"A","ISFP":"A","ESFJ":"B","ESFP":"B" },
      "ENFJ": { "INTJ":"B","INTP":"C","ENTJ":"B","ENTP":"B","INFJ":"A","INFP":"S","ENFJ":"B","ENFP":"A","ISTJ":"B","ISTP":"C","ESTJ":"B","ESTP":"C","ISFJ":"A","ISFP":"S","ESFJ":"A","ESFP":"B" },
      "ENFP": { "INTJ":"S","INTP":"A","ENTJ":"A","ENTP":"B","INFJ":"S","INFP":"A","ENFJ":"A","ENFP":"B","ISTJ":"C","ISTP":"B","ESTJ":"C","ESTP":"B","ISFJ":"B","ISFP":"A","ESFJ":"B","ESFP":"A" },
      "ISTJ": { "INTJ":"B","INTP":"C","ENTJ":"A","ENTP":"C","INFJ":"B","INFP":"C","ENFJ":"B","ENFP":"C","ISTJ":"A","ISTP":"B","ESTJ":"S","ESTP":"A","ISFJ":"S","ISFP":"B","ESFJ":"A","ESFP":"B" },
      "ISTP": { "INTJ":"C","INTP":"B","ENTJ":"A","ENTP":"B","INFJ":"C","INFP":"B","ENFJ":"C","ENFP":"B","ISTJ":"B","ISTP":"B","ESTJ":"A","ESTP":"S","ISFJ":"B","ISFP":"A","ESFJ":"C","ESFP":"A" },
      "ESTJ": { "INTJ":"C","INTP":"C","ENTJ":"B","ENTP":"C","INFJ":"B","INFP":"D","ENFJ":"B","ENFP":"C","ISTJ":"S","ISTP":"A","ESTJ":"A","ESTP":"A","ISFJ":"S","ISFP":"B","ESFJ":"A","ESFP":"B" },
      "ESTP": { "INTJ":"D","INTP":"C","ENTJ":"B","ENTP":"B","INFJ":"C","INFP":"C","ENFJ":"C","ENFP":"B","ISTJ":"A","ISTP":"S","ESTJ":"A","ESTP":"B","ISFJ":"B","ISFP":"A","ESFJ":"B","ESFP":"S" },
      "ISFJ": { "INTJ":"C","INTP":"D","ENTJ":"B","ENTP":"D","INFJ":"B","INFP":"A","ENFJ":"A","ENFP":"B","ISTJ":"S","ISTP":"B","ESTJ":"S","ESTP":"B","ISFJ":"A","ISFP":"B","ESFJ":"S","ESFP":"B" },
      "ISFP": { "INTJ":"C","INTP":"B","ENTJ":"C","ENTP":"C","INFJ":"A","INFP":"A","ENFJ":"S","ENFP":"A","ISTJ":"B","ISTP":"A","ESTJ":"B","ESTP":"A","ISFJ":"B","ISFP":"B","ESFJ":"A","ESFP":"A" },
      "ESFJ": { "INTJ":"D","INTP":"D","ENTJ":"C","ENTP":"D","INFJ":"B","INFP":"B","ENFJ":"A","ENFP":"B","ISTJ":"A","ISTP":"C","ESTJ":"A","ESTP":"B","ISFJ":"S","ISFP":"A","ESFJ":"A","ESFP":"A" },
      "ESFP": { "INTJ":"D","INTP":"C","ENTJ":"C","ENTP":"B","INFJ":"C","INFP":"B","ENFJ":"B","ENFP":"A","ISTJ":"B","ISTP":"A","ESTJ":"B","ESTP":"S","ISFJ":"B","ISFP":"A","ESFJ":"A","ESFP":"B" }
    }
  },
  "actions": {
    "selectCell": "GO_RESULT"
  }
}

────────────────────────
/data/routes/checkout.json
────────────────────────
{
  "__mock": { "mode": "success" },
  "view": {
    "product": "MBTI 프리미엄 공략집",
    "description": "상대방과 더 잘 지내는 법, 갈등 해결 방법, 관계 심화 가이드",
    "price": "2900",
    "benefits": [
      "💬 상대방과 대화하는 법 (상황별 스크립트 포함)",
      "💥 갈등 발생 시 즉각 대처법 3가지",
      "🔮 장기적 관계 발전 로드맵",
      "🎯 상대방이 가장 싫어하는 행동 TOP 5"
    ]
  },
  "actions": {
    "success": "PAY_SUCCESS",
    "fail": "PAY_FAIL"
  }
}

────────────────────────
/data/routes/report.json
────────────────────────
{
  "__mock": { "mode": "success" },
  "view": {
    "title": "프리미엄 공략집",
    "pairExample": "ENFP × INTJ",
    "sections": [
      {
        "title": "💬 이렇게 말하면 통해요",
        "items": [
          "INTJ에게: '네 생각이 궁금해, 솔직하게 말해줘'",
          "ENFP에게: '오늘 같이 뭔가 새로운 거 해볼까?'",
          "갈등 시: '우선 각자 생각 정리하고 30분 후에 얘기하자'"
        ]
      },
      {
        "title": "💥 절대 하면 안 되는 것",
        "items": [
          "INTJ에게 즉흥적 계획 강요하기",
          "ENFP의 아이디어를 논리로만 무시하기",
          "감정적으로 폭발한 상태에서 결론 내리기"
        ]
      },
      {
        "title": "🔮 관계 발전 로드맵",
        "items": [
          "초기: 서로의 다름을 신기함으로 받아들이기",
          "중간: 의사결정 방식 차이를 인정하고 역할 나누기",
          "장기: ENFP의 창의성 + INTJ의 실행력으로 팀 시너지"
        ]
      },
      {
        "title": "🎯 상대가 가장 싫어하는 것 TOP 5",
        "items": [
          "INTJ: 준비 없이 즉흥으로 결정하자는 것",
          "INTJ: 감정만으로 설득하려 하기",
          "ENFP: '그건 현실적으로 안 돼'라는 즉각 부정",
          "ENFP: 상상력을 비웃거나 무시하기",
          "공통: 서로의 개인 공간과 시간 침범하기"
        ]
      }
    ]
  }
}
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[라우터별 상세 명세 + ASCII Layout]
────────────────────────────────────────────────────────
모바일 기준 너비 390px, 각 ASCII는 세로형 뷰포트를 기준으로 한다.


════════════════════════════════════════
[Route: /]  메인 홈
════════════════════════════════════════

목적
서비스 가치 전달 + 궁합 확인 시작 유도

진입 조건
초기 진입 / 어디서나 홈으로 복귀

레이아웃
풀스크린 배경 (그라데이션 mesh), TopBar, Hero, 인기 랭킹, Sticky Bottom CTA

표시 데이터
/data/routes/home.json → view

이벤트
GO_SELECT → /select

상태 머신
initial → (없음, 항상 success)

ASCII Layout (Mobile 390px)

┌─────────────────────────┐  ← 상단 Safe Area
│  ⊞ 전체 궁합표           │  ← TopBar (우측)
├─────────────────────────┤
│                         │
│   ✨                     │
│   우리 사이, 몇 점일까?   │  ← headline (28px Bold)
│   MBTI로 알아보는        │
│   케미 등급              │  ← subheadline (15px)
│                         │
├─────────────────────────┤
│   🔥 오늘의 인기 케미     │
│  ┌──────────────────┐   │
│  │ INTJ × ENTP   S+✨│  ← 랭킹 카드 (탭 가능)
│  │ 결혼이든 뭐든 해라 │
│  └──────────────────┘   │
│  ┌──────────────────┐   │
│  │ INFP × ENFJ   A 💜│
│  │ 소울메이트         │
│  └──────────────────┘   │
│  ┌──────────────────┐   │
│  │ ESTP × ISFJ   B 💙│
│  │ 균형의 이중주      │
│  └──────────────────┘   │
│                         │
└─────────────────────────┘
┌─────────────────────────┐  ← Sticky Bottom Bar
│  [ 궁합 확인하기 →  ]   │  ← Primary Button, 56px
└─────────────────────────┘  ← 하단 Safe Area

구현 주의사항
- 배경: radial-gradient 또는 mesh gradient (퍼플 → 블랙)
- 랭킹 카드: 가로 전체 너비, 탭 시 /result/:my/:your 이동
- Sticky CTA: position fixed bottom, z-index 50


════════════════════════════════════════
[Route: /select]  MBTI 선택
════════════════════════════════════════

목적
엄지손가락 하나로 끝내는 MBTI 2개 선택

진입 조건
GO_SELECT (홈 CTA 터치)

레이아웃
TopBar + 나의 MBTI 섹션 + 구분선 + 상대방 MBTI 섹션 + Sticky CTA

표시 데이터
/data/routes/select.json → view.types (16개)

이벤트
SELECT_MY    → 나의 MBTI 선택 (로컬 상태)
SELECT_YOUR  → 상대방 MBTI 선택 (로컬 상태)
GO_LOADING   → /loading (두 개 선택 완료 후 활성화)

상태 머신
initial → selecting_my → selecting_your → both_selected → GO_LOADING

ASCII Layout (Mobile 390px)

┌─────────────────────────┐
│  ← 뒤로       선택      │  ← TopBar
├─────────────────────────┤
│  나의 MBTI는?            │  ← section label (SemiBold 17px)
│  ┌──┬──┬──┬──┐          │
│  │INTJ│INTP│ENTJ│ENTP│  │  ← 4열 그리드
│  ├──┼──┼──┼──┤          │  ← 각 버튼 최소 72×48px
│  │INFJ│INFP│ENFJ│ENFP│  │
│  ├──┼──┼──┼──┤          │
│  │ISTJ│ISTP│ESTJ│ESTP│  │
│  ├──┼──┼──┼──┤          │
│  │ISFJ│ISFP│ESFJ│ESFP│  │
│  └──┴──┴──┴──┘          │
│  선택됨: [ ENFP ✓ ]      │  ← 선택 뱃지 표시
│                         │
│  ─────────────────────  │  ← 구분선
│                         │
│  상대방 MBTI는?          │  ← section label
│  ┌──┬──┬──┬──┐          │
│  │INTJ│INTP│ENTJ│ENTP│  │  ← 동일 그리드
│  ├──┼──┼──┼──┤          │
│  │INFJ│INFP│ENFJ│ENFP│  │
│  ├──┼──┼──┼──┤          │
│  │ISTJ│ISTP│ESTJ│ESTP│  │
│  ├──┼──┼──┼──┤          │
│  │ISFJ│ISFP│ESFJ│ESFP│  │
│  └──┴──┴──┴──┘          │
│  선택됨: [ INTJ ✓ ]      │
│                         │
└─────────────────────────┘
┌─────────────────────────┐  ← Sticky Bottom Bar
│  [ 궁합 확인하기 → ]    │  ← 두 개 선택 시 활성화
│  (미선택 시 비활성 회색) │
└─────────────────────────┘

구현 주의사항
- 선택된 버튼: bg-primary border-2 border-accent scale 1.05
- 같은 MBTI 두 번 선택 허용 (자기 자신 조합도 표시)
- 나의 MBTI 섹션과 상대방 섹션은 독립적으로 선택 상태 관리
- 이미 선택된 항목 재터치 시 선택 해제


════════════════════════════════════════
[Route: /loading]  분석 애니메이션
════════════════════════════════════════

목적
2.5초 스캐닝 애니메이션으로 결과 도달 기대감 증폭

진입 조건
GO_LOADING (두 MBTI 선택 완료 후 CTA 터치)

레이아웃
풀스크린 단일 화면 (TopBar 없음)
중앙: 파동 원형 애니메이션 + 메시지 순환 + 퍼센트

표시 데이터
/data/routes/loading.json → view

이벤트
GO_RESULT → /result/:my/:your (2500ms 후 자동 전환)

상태 머신
animating → GO_RESULT

ASCII Layout (Mobile 390px — 전체 화면)

┌─────────────────────────┐
│                         │
│                         │
│       ENFP × INTJ       │  ← 두 MBTI 표시 (20px)
│                         │
│      ◯ ← 파동 원형       │  ← 방사형 글로우 애니메이션
│    ◯   ◯               │     Framer Motion radial pulse
│  ◯       ◯             │     3개 동심원 반복 확장
│    ◯   ◯               │
│      ◯                  │
│                         │
│   성격 파동 분석 중...    │  ← 메시지 순차 페이드 전환
│                         │
│          72%            │  ← 퍼센트 카운트업
│   ████████░░░░          │  ← 프로그레스 바
│                         │
│                         │
└─────────────────────────┘

구현 주의사항
- 전체 화면 bg: #0A0A0F + 방사형 퍼플 글로우
- 원형 파동: Framer Motion animate scale+opacity 반복
- 메시지: messages 배열을 800ms 간격으로 순환
- 퍼센트: 0→100 카운트업, durationMs에 맞춤
- 완료 후 router.push(`/result/${my}/${your}`) 자동 실행
- 이 화면에서 뒤로가기 버튼 없음 (의도적)


════════════════════════════════════════
[Route: /result/:my/:your]  결과 리포트
════════════════════════════════════════

목적
"공유하고 싶은" 결과 카드 한 페이지에 핵심 정보 완결

진입 조건
GO_RESULT (loading 완료 후 자동)

레이아웃
간결한 TopBar + 결과 카드 (스크롤 가능) + Sticky 공유 바

표시 데이터
/data/routes/result.json → compatibility[`${my}_${your}`] 우선 조회
없으면 → compatibility["DEFAULT"] 사용

이벤트
SAVE_IMAGE   → navigator.share 또는 html2canvas 시뮬레이션
COPY_LINK    → navigator.clipboard.writeText 시뮬레이션 (토스트)
GO_CHECKOUT  → /checkout (프리미엄 공략집 구매 유도)
GO_SELECT    → /select (다시 선택)
GO_CHART     → /chart

상태 머신
loading → success → (공유 시뮬레이션)

ASCII Layout (Mobile 390px)

┌─────────────────────────┐
│  ← 다시 선택    ⊞ 표    │  ← TopBar
├─────────────────────────┤
│                         │
│  ENFP  VS  INTJ         │  ← 두 MBTI + VS 텍스트
│  ✨ ─────────── ✨       │
│                         │
│  ┌───────────────────┐  │
│  │        S+         │  │  ← 등급 엠블럼 (골드, 크게)
│  │  환상의 천생연분   │  │  ← gradeConfig.label
│  │ 결혼이든 뭐든 해라 │  │  ← alias
│  └───────────────────┘  │
│                         │
│     [ 이끌림 ][ 보완 ]   │  ← keywords 뱃지
│     [ 성장 ]             │
│                         │
│  ENFP의 자유로운 에너지가 │  ← chemistry (본문)
│  INTJ의 날카로운 비전과  │
│  만나 폭발적 시너지를    │
│  만들어요.               │
│                         │
│  💡 INTJ가 냉정해 보여도 │  ← tip
│  오해하지 마세요!        │
│                         │
│  ┌───────────────────┐  │
│  │ 🔒 프리미엄 공략집  │  │  ← 잠긴 섹션 미리보기
│  │  • 대화하는 법      │  │     blur 처리 또는 점선
│  │  • 갈등 해결법      │  │
│  │  • ···             │  │
│  │ [공략집 열어보기 →] │  │  ← GO_CHECKOUT
│  └───────────────────┘  │
│                         │
└─────────────────────────┘
┌─────────────────────────┐  ← Sticky 공유 바
│ [📷 이미지 저장] [🔗 복사]│  ← Secondary 버튼 2개 나란히
└─────────────────────────┘

구현 주의사항
- 등급 엠블럼: gradeConfig의 color로 glow 효과 (box-shadow)
- 프리미엄 섹션: blur(8px) + overlay "공략집 잠김" 표시
- SAVE_IMAGE 토스트: "이미지가 저장되었어요 📷" (2초)
- COPY_LINK 토스트: "링크가 복사되었어요 🔗" (2초)
- URL 파라미터 my, your를 조합 키로 사용


════════════════════════════════════════
[Route: /chart]  전체 궁합표
════════════════════════════════════════

목적
16×16 모든 조합을 한눈에 탐색

진입 조건
GO_CHART (TopBar 우측 아이콘 터치)

레이아웃
TopBar + 범례(Legend) + 스크롤 가능 표

표시 데이터
/data/routes/chart.json → view.gradeMatrix

이벤트
GO_RESULT → /result/:row/:col (셀 터치)

상태 머신
success (항상)

ASCII Layout (Mobile — 가로 스크롤)

┌─────────────────────────┐
│  ← 뒤로   전체 궁합표   │  ← TopBar
├─────────────────────────┤
│ S+:✨ S:🌟 A:💜 B:💙 C:💚 D:🩶 F:💔│  ← 범례 가로 나열
├─────────────────────────┤
│ ← 가로 스크롤 →         │
│      INTJ INTP ENTJ ... │  ← 열 헤더 (상단 고정)
│ INTJ [ B ][ A ][ A ]... │  ← 각 셀: 등급 + 색상
│ INTP [ A ][ B ][ B ]... │  ← 터치 시 GO_RESULT
│ ENTJ [ A ][ B ][ B ]... │
│ ...                     │
└─────────────────────────┘

구현 주의사항
- overflow-x: auto로 가로 스크롤
- 행 헤더(좌측)와 열 헤더(상단) sticky 처리
- 셀 크기: 40×40px (touch target 확보)
- 셀 배경: gradeConfig color를 opacity 20%로 적용


════════════════════════════════════════
[Route: /checkout]  결제 시뮬레이션
════════════════════════════════════════

목적
프리미엄 공략집 가치 전달 + 결제 UX 검증

진입 조건
GO_CHECKOUT (/result의 공략집 잠긴 섹션 터치)

레이아웃
TopBar + 상품 정보 + 혜택 목록 + 결제 버튼 2개

표시 데이터
/data/routes/checkout.json → view

이벤트
PAY_SUCCESS → /report/:id (결제 성공 시뮬레이션)
PAY_FAIL    → 실패 토스트 표시 (현재 페이지 유지)

상태 머신
initial → paying → success(GO_REPORT) / fail(toast)

ASCII Layout (Mobile 390px)

┌─────────────────────────┐
│  ← 뒤로      결제       │  ← TopBar
├─────────────────────────┤
│                         │
│  MBTI 프리미엄 공략집    │  ← 상품명 (Bold 20px)
│  ENFP × INTJ 전용        │  ← 선택된 조합 표시
│                         │
│  ₩ 2,900                │  ← 가격 (Bold 32px, 퍼플)
│                         │
│  포함 내용               │
│  ✓ 대화하는 법 (스크립트)  │
│  ✓ 갈등 해결법 3가지      │
│  ✓ 관계 발전 로드맵       │
│  ✓ 상대 싫어하는 것 TOP5  │
│                         │
│  ─────────────────────  │
│                         │
│  [ ✓ 결제 성공 시뮬레이션 ]│  ← Primary Button
│                         │
│  [ ✗ 결제 실패 시뮬레이션 ]│  ← Secondary Button
│                         │
└─────────────────────────┘

구현 주의사항
- PAY_FAIL 토스트: "결제에 실패했어요. 다시 시도해주세요." (3초)
- PAY_SUCCESS: 0.5초 딜레이 후 router.push(`/report/${my}_${your}`)
- 결제 성공 상태는 localStorage에 저장하여 재진입 시 유지


════════════════════════════════════════
[Route: /report/:id]  프리미엄 공략집
════════════════════════════════════════

목적
결제 완료 후 해금되는 상세 관계 가이드

진입 조건
PAY_SUCCESS (checkout 완료)
또는 localStorage에 결제 완료 기록이 있는 경우

레이아웃
TopBar + 섹션별 카드 리스트 (스크롤)

표시 데이터
/data/routes/report.json → view.sections

이벤트
(공유 시뮬레이션 옵션 추가 가능)

상태 머신
loading (localStorage 확인) → success / unauthorized

unauthorized 처리
- localStorage에 결제 기록 없으면 → /checkout 리다이렉트

ASCII Layout (Mobile 390px)

┌─────────────────────────┐
│  ← 뒤로  프리미엄 공략집 │  ← TopBar
├─────────────────────────┤
│  ENFP × INTJ            │
│  ────────────────────── │
│                         │
│  ┌───────────────────┐  │
│  │ 💬 이렇게 말하면   │  │  ← 섹션 카드
│  │    통해요          │  │
│  │ • INTJ에게: '네   │  │
│  │   생각이 궁금해'   │  │
│  │ • ENFP에게: '같이  │  │
│  │   새로운 거 해볼까' │  │
│  │ • 갈등 시: '각자   │  │
│  │   정리 후 얘기하자'│  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │ 💥 절대 하면 안 돼 │  │  ← 섹션 카드
│  │ • 즉흥 계획 강요   │  │
│  │ • 아이디어 무시    │  │
│  │ • 감정 폭발 후     │  │
│  │   결론 내기        │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │ 🔮 관계 발전 로드맵│  │
│  │ ···               │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │ 🎯 상대 싫어하는 것│  │
│  │ ···               │  │
│  └───────────────────┘  │
└─────────────────────────┘

구현 주의사항
- 각 섹션 카드: bg-surface rounded-2xl p-4 mb-3
- items 배열: 순서 있는 리스트 또는 불릿 포인트
- 페이지 진입 시 localStorage 결제 키 확인 필수
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[핵심 사용자 플로우]
────────────────────────────────────────────────────────

Flow 1 — 기본 궁합 확인
/ → GO_SELECT → /select → GO_LOADING → /loading → GO_RESULT → /result/:my/:your

Flow 2 — 프리미엄 공략집 구매
/result/:my/:your → GO_CHECKOUT → /checkout → PAY_SUCCESS → /report/:id

Flow 3 — 결제 실패 복구
/checkout → PAY_FAIL → (토스트) → (재시도 동일 화면)

Flow 4 — 인기 조합 바로보기
/ → (랭킹 카드 터치) → /result/:my/:your

Flow 5 — 전체 궁합표 탐색
/ or /result → (⊞ 아이콘) → /chart → (셀 터치) → /result/:my/:your
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[전역 상태 (React Context)]
────────────────────────────────────────────────────────

SelectionContext
{
  myMbti: string | null,      ← /select에서 선택
  yourMbti: string | null,    ← /select에서 선택
  setMyMbti: (v: string) => void,
  setYourMbti: (v: string) => void,
  reset: () => void
}

PaymentContext
{
  unlockedPairs: string[],    ← localStorage 동기화
  unlock: (pairId: string) => void,
  isUnlocked: (pairId: string) => boolean
}
────────────────────────────────────────────────────────


────────────────────────────────────────────────────────
[QA 체크리스트 (Mobile Specific)]
────────────────────────────────────────────────────────

□ 모바일 브라우저 주소창을 제외한 영역이 꽉 차게 렌더링 되는가? (dvh)
□ 16개 MBTI 버튼이 4열 그리드로 모바일 화면에 전부 표시되는가?
□ 버튼 터치 시 즉각적인 Active 피드백(scale + opacity)이 있는가?
□ 결과 페이지 핵심 정보(등급, 별칭, 요약)가 첫 화면에 보이는가?
□ /loading 타이머 2.5초 후 자동으로 /result로 전환되는가?
□ 홈 랭킹 카드 터치 시 /result/:my/:your로 정상 이동하는가?
□ SAVE_IMAGE 및 COPY_LINK 토스트가 정상 표시되는가?
□ PAY_SUCCESS 후 /report/:id에서 내용이 보이는가?
□ PAY_FAIL 토스트가 표시되고 /checkout에 머무는가?
□ /report/:id 직접 진입 시 결제 미완료면 /checkout으로 리다이렉트되는가?
□ /chart에서 셀 터치 시 /result/:my/:your로 이동하는가?
□ fetch/axios 네트워크 코드가 없는가?
□ 환경변수(.env)를 사용하지 않는가?
□ 라우터 단위 독립 진입이 가능한가?
□ Loading / Empty / Error 상태가 모든 라우터에 존재하는가?
────────────────────────────────────────────────────────
