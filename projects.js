const projects = [
  {
    name: '스트레칭 알림 반려로봇', team: 1, tag: 'Python · 하드웨어', tile: 15,
    areas: ['자동화', 'AI·데이터'], status: '개발 중',
    summary: '스트레칭 알림 로봇을 만들기 위해 웹캠 영상에서 관절 움직임을 추적하는 실험',
    story: '코드 한 줄만 더 고치려다 한 시간씩 앉아 있곤 합니다. 제가 기지개를 켜면 함께 기뻐하는 로봇을 만들고 싶어, 지금은 Python으로 웹캠 영상에서 자세를 인식하는 코드를 작성하고 있습니다.',
    workTitle: '현재 구현한 부분',
    work: [
      'OpenCV로 웹캠 영상을 읽고 좌우를 뒤집어 거울처럼 보여주는 테스트 코드를 작성했습니다.',
      'MediaPipe Pose Landmarker로 추적한 관절 위치를 화면의 픽셀 좌표로 변환해 영상 위에 초록색 점으로 표시했습니다.'
    ],
    tech: {
      '자세 인식': ['Python', 'OpenCV', 'MediaPipe Pose Landmarker', 'Pose Landmarker Lite'],
      '입력 장치': ['웹캠']
    },
    planned: [
      '앉기, 일어서기, 기지개 켜기를 구분하고 잠깐 고개를 돌려도 앉아 있던 시간이 초기화되지 않도록 할 계획입니다.',
      '얼굴을 따라 눈동자가 움직이고, 가까이 다가가면 놀라고, 자리를 비우면 잠드는 반응을 추가할 예정입니다.',
      '앉은 지 50분이 되면 걱정스러운 표정을 짓고, 60분에는 “야하!” 하고 소리를 내다가 기지개를 켜면 활짝 웃도록 구상했습니다.',
      'PC에서 USB 시리얼로 ESP32에 신호를 보내 OLED에 표정을 띄우고, DFPlayer Mini와 스피커로 알림음을 재생할 예정입니다.'
    ],
    links: {'기획 글 보기':'https://h-owo-ld.tistory.com/388'}
  },
  {
    name: '온고', team: 2, tag: '웹 · Android', tile: 0,
    areas: ['웹·앱'], status: '운영 중',
    screens: [['ongo-home.jpg', '시대별 여행'], ['ongo-map.jpg', '역사관광 지도'], ['ongo-course.jpg', '전주 한옥마을 코스']],
    summary: '시대와 인물을 따라 문화유산 여행 코스를 만드는 서비스',
    story: '관심 있는 시대와 인물, 지역을 고르면 여행 기간과 이동 수단에 맞춰 문화유산과 음식점을 잇는 코스를 추천합니다. 2026 관광데이터 활용 공모전에 출품했습니다.',
    work: [
      '문화유산 데이터와 한국관광공사 TourAPI를 연결해 시대와 인물에 맞는 방문지와 주변 음식점을 찾도록 했습니다.',
      '자동차 이동 시간은 카카오모빌리티 API로 조회하고, 걷기와 자전거는 직선거리를 보정한 뒤 이동 수단별 평균 속도로 시간을 추정했습니다.',
      '일부 구간의 경로 조회가 실패하면 해당 구간만 다시 요청하도록 했습니다.',
      '카카오 로그인과 이메일·문자 인증을 연동하고, 여행 코스를 저장하거나 수정해 동행자에게 공유하는 기능을 만들었습니다.',
      'Capacitor로 Android 앱을 만들어 Google Play에 출시했습니다. 앱을 다시 열어도 로그인이 유지되고 공유 링크에서 해당 코스로 바로 이동하도록 했습니다.'
    ],
    tech: {
      '웹·앱': ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Capacitor', 'Android'],
      'API·데이터': ['Hono', 'OpenAPI', 'Swagger UI', 'Zod', 'Drizzle ORM', 'PostgreSQL', 'Neon'],
      '지도·여행': ['Kakao Maps SDK', '카카오모빌리티 API', '한국관광공사 TourAPI'],
      '인증·알림': ['카카오 로그인', 'Google OAuth', 'JWT', 'OCTOMO MO', 'worker-mailer', 'Resend', 'Capacitor Push Notifications'],
      '배포·분석': ['Vercel', 'Cloudflare Workers', 'GA4'],
      '디자인·테스트': ['Figma', 'Vitest', 'Testing Library', 'Playwright']
    },
    links: {'웹에서 보기':'https://ongokr.vercel.app', 'Google Play':'https://play.google.com/store/apps/details?id=com.ongokr.app'}
  },
  {
    name: '마음잔량', team: 1, tag: '웹', tile: 1,
    areas: ['웹·앱'], status: '운영 중',
    links: {'데모 체험하기':'http://140.245.77.241:8080/demo'},
    linkNote: '회원가입 없이 예시 데이터로 체험할 수 있습니다. 데모는 HTTP로 연결되므로 개인 정보나 실제 일기는 입력하지 마세요.',
    screens: [['energy-dashboard.png', '나를 채운 시간'], ['energy-calendar.png', '일기 달력'], ['energy-people.png', '함께할 시간']],
    note: '예시 데이터로 촬영했습니다. 일기 달력은 다크 모드 화면입니다.',
    summary: '하루의 에너지를 기록하고 사람을 만난 뒤의 변화를 돌아보는 일기',
    story: '사람을 만난 뒤 기운이 나거나 유독 지치는 날이 있었습니다. 하루의 에너지와 그 이유를 기록하고, 누구와 얼마나 시간을 보냈는지 일기와 함께 돌아볼 수 있도록 만들었습니다.',
    work: [
      '슬라이더로 에너지를 −100부터 +100까지 기록하고 전날과 비교할 수 있게 했습니다. 태그와 짧은 메모로 변화의 이유도 남길 수 있습니다.',
      '달력에서 같은 날의 체크인과 일기를 함께 보여주고, 날짜·기분·태그·키워드로 기록을 찾거나 즐겨찾기에 저장할 수 있게 했습니다.',
      '주간·월간 통계에서 같은 날 체크인과 일기에 모두 쓴 태그는 한 번만 집계했습니다.',
      '사람별로 함께 보내고 싶은 시간과 실제로 보낸 시간을 비교하고, 만남에 따른 감정 기록을 볼 수 있게 했습니다.',
      'HttpOnly 쿠키로 인증을 처리했습니다. 가입 없이 체험하는 데모는 세션별로 데이터를 분리하고 로그아웃할 때 삭제하도록 했습니다.',
      '모바일과 PC에 맞춰 화면 배치와 다크 모드의 색상 대비를 조정했습니다.',
      '프론트엔드와 백엔드, 데이터베이스를 컨테이너로 구성하고 GitHub Actions로 배포를 자동화했습니다.'
    ],
    tech: {
      '화면': ['React', 'TypeScript', 'Vite', 'TanStack Router', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Lucide', 'Recharts', 'i18next'],
      '상태·통신': ['Zustand', 'TanStack Query', 'Axios'],
      '서버·인증': ['Node.js', 'NestJS', 'Express', 'Passport', 'JWT', 'bcrypt'],
      '데이터': ['Prisma', 'PostgreSQL'],
      '배포·모니터링': ['Docker', 'Docker Compose', 'Nginx', 'GitHub Actions', 'GHCR', 'Oracle Cloud', 'Sentry'],
      '개발·테스트': ['pnpm', 'MSW', 'Vitest', 'Testing Library', 'Jest', 'Supertest', 'Playwright']
    }
  },
  {
    name: '겹눈', team: 4, tag: 'AI · 웹', tile: 2,
    areas: ['AI·데이터', '웹·앱'], status: '해커톤 출품작',
    screens: [['d4d-analysis.jpg', '분석 결과'], ['d4d-report.jpg', '보고서 검토']],
    landscape: true,
    summary: '여러 공개 자료를 비교하고 보고서의 주장마다 원문 근거를 확인하는 도구',
    story: 'D4D 해커톤에서 만든 보고서 검토 도구입니다. 질문을 입력하면 여러 출처를 비교한 초안을 만들고, 검토자는 인용문을 읽으며 어떤 자료를 비교에 포함할지 결정합니다.',
    work: [
      '질문 입력부터 분석 진행 상황, 보고서 검토까지 이어지는 화면을 디자인하고 API를 연결했습니다.',
      'Ollama에서 문장을 생성하는 모델과 문서 간 유사도를 계산하는 임베딩 모델을 각각 연동했습니다.',
      '주장과 원문 인용문을 나란히 확인하고, 비교할 자료를 선택하거나 제외한 뒤 검토 의견을 저장할 수 있게 했습니다.',
      '검증한 주장과 보고서 내용을 다시 사용할 수 있도록 캐시하고, PDF·Markdown·JSON으로 내려받는 기능을 구현했습니다.',
      '해커톤 기간에 팀원들이 함께 접속할 수 있도록 Azure VM에 배포하고 Caddy로 HTTPS를 설정했습니다.'
    ],
    tech: {
      '화면': ['HTML', 'CSS', 'JavaScript'],
      '서버·저장소': ['Python', 'FastAPI', 'Uvicorn', 'Pydantic', 'HTTPX', 'SQLite'],
      '검색·분석': ['Tavily', 'langdetect', 'Ollama', 'Gemma', 'BGE-M3'],
      '보고서·테스트': ['ReportLab', 'pytest'],
      '서버 배포': ['Azure VM', 'systemd', 'Caddy'],
      '별도 빌드 구성': ['Docker', 'Vercel']
    },
    links: {'시연 화면':'https://github.com/Ina-dang/d4d/blob/main/docs/captures/README.md', 'GitHub':'https://github.com/Ina-dang/d4d'}
  },
  {
    name: '구지라지', team: 2, tag: '커뮤니티', tile: 6,
    areas: ['웹·앱'], status: '운영 중',
    summary: '관심 있는 주제의 글을 읽고 익명 닉네임으로 대화하는 커뮤니티',
    story: '비회원은 카테고리별로 글을 둘러보고 회원은 익명으로 글과 댓글을 남길 수 있습니다. 운영자는 신고 내용을 검토하고 이전 처리 내역을 참고해 조치할 수 있습니다.',
    work: [
      '글과 댓글을 작성할 때 익명 닉네임을 자동으로 부여하고, 세션을 기반으로 비회원과 회원의 접근 권한을 구분했습니다.',
      '신고가 접수된 글과 댓글을 운영자가 검토하고 제재 여부를 결정하는 절차를 구현했습니다.',
      '사용자 문의를 접수하고 관리자가 이전 문의와 처리 이력을 확인할 수 있는 화면을 만들었습니다.',
      '비회원의 글 조회를 포함한 사용자 행동을 이벤트로 기록하고, 단계별 전환을 보여주는 관리자 대시보드를 만들었습니다.'
    ],
    tech: {
      '화면·에디터': ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Tiptap', 'Highlight.js', 'Figma'],
      '데이터·파일': ['Prisma', 'PostgreSQL', 'Neon', 'Vercel Blob', 'heic-to'],
      '운영·분석': ['Vercel', 'GitHub Actions', 'Nodemailer', 'First-Party Analytics', 'GA4'],
      '개발·테스트': ['pnpm workspaces', 'Turborepo', 'Vitest', 'Playwright']
    },
    links: {'서비스 보기':'https://www.rnwlfkwl.com'},
    screens: [['community-categories.png', '카테고리 목록'], ['community-posts.png', 'IT/개발 게시글 목록'], ['community-notice.png', '공지 본문']]
  },
  {
    name: '깡총', tag: '모의투자', tile: 7, areas: ['웹·앱'], status: '개발 중',
    summary: '가상 자금으로 국내 주식을 사고팔며 판단의 이유를 기록하는 웹 앱',
    story: '모의투자에서 수익률뿐 아니라 매매 당시의 판단도 돌아보고 싶었습니다. 주문에 남긴 이유를 종목별 거래 내역과 연결하고, 실제 주문 없이 예시 시세로도 연습할 수 있게 했습니다.',
    work: [
      '시세와 차트를 보면서 공시 원문을 열어 보고, 매매 전에 확인할 항목을 점검할 수 있게 했습니다.',
      '모의 주문을 처리하기 전에 서버에서 잔고와 보유 수량을 검증하고, 같은 주문이 다시 들어오면 기존 체결 결과를 반환하도록 했습니다.',
      '시세 조회가 실패하면 새 주문은 막고 계좌와 기존 거래 내역은 계속 확인할 수 있게 했습니다.',
      '매수·매도 이유와 체결 기록을 시간순으로 다시 보며 판단을 돌아볼 수 있는 리포트를 만들었습니다.'
    ],
    tech: {
      '화면': ['React', 'TypeScript', 'JavaScript', 'Vite', 'CSS'],
      '서버·시세': ['Python', 'FastAPI', 'Uvicorn', 'Pydantic', 'HTTPX', '한국투자증권 Open API'],
      '데이터': ['SQLAlchemy', 'Alembic', 'psycopg', 'PostgreSQL', 'Neon', 'SQLite (로컬)'],
      '배포·테스트': ['Docker', 'Docker Compose', 'Caddy', 'GitHub Actions', 'Vitest', 'Testing Library', 'pytest']
    },
    screens: [['kk-market-home.png', '오늘의 주식시장'], ['kk-stock.png', '종목 상세와 캔들 차트'], ['kk-dashboard.png', '모의계좌']],
    note: '깡총의 시안 둘러보기 모드에서 촬영했습니다. 시세와 계좌 금액은 모두 예시입니다.'
  },
  {
    name: '자취 동네찾기', tag: '1인 가구 · 지도', tile: 8, areas: ['웹·앱', 'AI·데이터'], status: '운영 중',
    summary: '자취할 집을 고를 때 지하철역·공원·마트까지 걸리는 시간을 비교하는 지도',
    story: '집을 구할 때 매물마다 주변 시설을 하나씩 검색하는 일이 번거로웠습니다. 생활 체크리스트에서 자주 가는 시설을 고르고 관심 있는 집을 저장하면, 어느 집에서 어떤 시설이 더 가까운지 한눈에 비교할 수 있게 만들었습니다.',
    work: [
      '카카오맵에 공공데이터와 장소 검색 결과를 표시하고, 가까이 모인 시설은 지도 확대 수준에 따라 묶었습니다.',
      '지도에서 위치를 바꿔도 선택한 생활 조건을 유지하고, 여러 집에서 같은 시설까지의 거리와 시간을 표로 비교할 수 있게 했습니다.',
      '지도에서는 직선거리로 도보 시간을 추정하고, 비교표에서는 카카오맵의 최단 도보 경로를 기준으로 시간을 표시했습니다.',
      '대전·세종 일부 지역의 산책로는 OpenStreetMap 기여자 자료를 활용하고, 진입로가 확인된 곳만 거리 계산에 포함했습니다.',
      '로그인 전에는 관심 동네와 집 후보를 기기에 저장하고, 카카오나 이메일로 로그인하면 계정별로 기록을 관리하도록 했습니다.'
    ],
    tech: {
      '화면': ['Next.js', 'React', 'TypeScript', 'TanStack Query', 'CSS Modules', 'Lucide'],
      '지도·경로': ['Kakao Maps SDK', '카카오 로컬 API', '카카오모빌리티 API'],
      '인증·저장': ['Supabase Auth', '카카오 로그인', 'PostgreSQL', 'localStorage', 'Zod'],
      '배포·테스트': ['Vercel', 'Vitest', 'Playwright']
    },
    links: {'서비스 보기':'https://find-my-place-six.vercel.app/'},
    screens: [['place-explore.jpg', '주변 시설과 도보 시간', 'wide'], ['place-compare.jpg', '관심 위치 비교', 'wide']],
    note: '대전 봉명동에서 주변 시설을 찾고, 비교표에서는 둔산동과 유성온천역 근처 두 지점에서 각 시설까지의 직선거리를 비교했습니다.'
  },
  {
    name: 'Step Up', tag: '공모전 기획 · PWA', tile: 9, areas: ['웹·앱', 'AI·데이터'], status: '프로토타입',
    summary: '발달장애 근로자를 위해 훈련 영상을 단계별 작업카드로 나누는 시제품',
    story: '발달장애 근로자가 긴 훈련 영상에서 필요한 장면을 쉽게 다시 볼 수 있도록 공모전 기획용으로 만든 로컬 시제품입니다. 관리자가 영상을 검토해 작업카드를 배정하면 근로자는 한 단계씩 따라 할 수 있습니다.',
    work: [
      '업로드한 영상을 작업 대기열에 넣고, 한국어 음성을 텍스트로 변환해 단계별 구간을 자동으로 나눴습니다.',
      '관리자가 타임라인에서 영상을 미리 보며 시작과 끝을 직접 조정하면 해당 구간의 무음 영상과 대표 이미지를 다시 만들도록 했습니다.',
      '관리자가 단계별 설명과 영상을 검토하고 승인한 작업카드를 근로자에게 배정할 수 있게 했습니다.',
      '근로자가 QR 코드로 작업을 열고, 중단한 단계부터 이어서 진행하거나 도움을 요청할 수 있게 했습니다.'
    ],
    tech: {
      '웹·인증': ['Next.js', 'React', 'TypeScript', 'Zod', 'Argon2', 'jsQR', 'QRCode', 'Web Push', 'Sharp'],
      '데이터·작업 큐': ['Prisma', 'PostgreSQL', 'Valkey', 'psycopg'],
      '영상·음성 처리': ['Python', 'faster-whisper', 'FFmpeg', 'OpenCV', 'NumPy'],
      '개발·테스트': ['pnpm workspaces', 'uv', 'Docker Compose', 'Vitest', 'Testing Library', 'Playwright', 'pytest'],
      '이전 API·회귀 테스트': ['FastAPI', 'SQLAlchemy', 'Alembic']
    },
    screens: [['step-phone.png', '단계별 작업 안내'], ['step-manager.png', '영상 구간 편집', 'square']],
    note: '공책 두 권을 포장하는 실습 영상으로 로컬에서 실행한 화면입니다.'
  },
  {
    name: 'n8n 뉴스 자동화', team: 1, tag: 'n8n 커뮤니티 에디션', tile: 10, areas: ['자동화'], status: '로컬 운영 중',
    summary: '개인 PC에서 구지라지에 IT 뉴스를 자동으로 게시하고 필요한 소식은 텔레그램으로 보내는 워크플로',
    story: '개인 PC에서 Docker로 n8n 커뮤니티 에디션을 직접 운영하고 있습니다. 아침마다 날씨에 맞는 옷차림을 텔레그램으로 받아보는 자동화로 시작해, 지금은 Gmail과 Slack으로 받은 IT 뉴스를 구지라지에 게시하는 데도 사용합니다.',
    work: [
      '개인 PC의 Docker에서 n8n과 Node.js 게시 서버를 함께 실행하고, 웹훅으로 기사 정보를 전달하도록 연결했습니다.',
      'Gmail과 Slack에서 기사 제목과 원문 링크를 추출하고, Playwright로 구지라지의 IT 카테고리에 게시하도록 했습니다.',
      '로그인 세션과 기존 게시물을 확인해 중복 등록을 방지하고, 페이지 이동에 실패하면 다시 시도하도록 했습니다.',
      'GitHub의 새 PR과 학교 공지, 날씨와 주식 뉴스는 Telegram으로 받아볼 수 있게 했습니다.'
    ],
    tech: {
      '워크플로': ['n8n Community Edition', 'Docker', 'JavaScript', 'Webhook', 'RSS', 'XML'],
      '게시·요약': ['Node.js', 'Playwright', 'Google Gemini'],
      '수집·알림': ['Gmail', 'Slack', 'Telegram']
    },
    links: {'블로그 글 보기':'https://h-owo-ld.tistory.com/387'}
  },
  {
    name: 'Time Manager', tag: 'Windows', tile: 11, areas: ['데스크톱'], status: '개인용 도구',
    summary: '어떤 앱과 사이트에서 시간을 보냈는지 내 컴퓨터에서 확인하는 도구',
    story: '작업에 집중한 시간과 자리를 비운 시간을 구분하고 싶어 만든 Windows 트레이 앱입니다. 활동 기록은 내 PC에 저장하고 앱과 사이트를 직접 정한 규칙으로 분류합니다.',
    work: [
      '활성 프로세스와 창 제목으로 앱 사용 시간을 기록하고, 브라우저에서는 창 제목을 바탕으로 사이트를 추정했습니다.',
      '키보드와 마우스 입력이 없는 시간을 구분하고, 필요할 때 기록을 일시 정지할 수 있게 했습니다.',
      '월간·주간 요약에서 날짜를 선택하면 그날의 활동을 10분 단위 타임라인과 사용 시간 순위로 보여줍니다.',
      '앱과 사이트의 분류 규칙을 편집하고, 비생산 활동의 연속 사용 시간과 하루 누적 시간에 따라 알림과 반복 간격을 설정할 수 있게 했습니다.',
      '로컬 데이터베이스 구조를 변경하기 전에 기존 기록을 백업하도록 했습니다.'
    ],
    tech: {
      '화면': ['React', 'TypeScript', 'Vite'],
      '데스크톱·저장': ['Tauri 2', 'Rust', 'Windows API', 'WinRT 알림', 'SQLite', 'rusqlite', 'Serde', 'Chrono'],
      '테스트': ['Vitest', 'Testing Library']
    },
    screens: [['time-summary.png', '오늘 요약', 'wide'], ['time-timeline.png', '활동 타임라인', 'wide']],
    note: '실제 사용 이력 대신 예시 데이터를 넣어 촬영한 화면입니다.'
  },
  {
    name: '댕냥쟈', team: 1, tag: '앱인토스', tile: 3,
    areas: ['웹·앱'], status: '운영 중',
    screens: [['pets-feed.png', '반려동물 피드'], ['pets-post.png', '자랑 올리기']],
    summary: '반려동물 사진과 영상에 다섯 가지 감정으로 반응하는 소셜 피드',
    story: '토스 앱에서 반려동물의 일상을 사진과 GIF, 짧은 영상으로 공유하는 서비스입니다. 마음에 드는 글을 저장하거나 팔로우한 계정의 글만 모아볼 수 있습니다.',
    work: [
      '사진은 최대 5장, GIF는 최대 3장, 영상은 30초 이내 1개까지 올릴 수 있도록 파일을 검사하고, 임시 업로드 URL로 Cloudflare R2에 직접 전송했습니다.',
      '게시글 작성과 관리, 다섯 가지 감정 반응, 즐겨찾기와 팔로잉 필터를 구현했습니다.',
      '사용자 인증과 관리자 심사 화면을 만들었습니다. 관리자가 승인하거나 보완을 요청하고, 반려할 때는 사유를 남기도록 했습니다.',
      '앱과 관리자 웹, API를 pnpm 워크스페이스로 관리하고 데이터베이스와 공통 타입을 패키지로 분리했습니다.'
    ],
    tech: {
      '웹·앱': ['앱인토스 SDK', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'React Hook Form', 'Zod'],
      '서버·인증': ['Hono', 'Cloudflare Workers', 'jose', 'bcryptjs'],
      '데이터·미디어': ['Prisma', 'PostgreSQL', 'Neon', 'Cloudflare R2', 'AWS SDK for JavaScript (S3 호환 API)'],
      '개발·배포': ['pnpm workspaces', 'Vitest', '앱인토스 CLI', 'Vercel (관리자 웹)']
    },
    links: {'토스 앱에서 보기':'https://minion.toss.im/rqZSJGDa'},
    note: '예시 계정과 게시물로 촬영했습니다. 댕냥쟈는 모바일 토스 앱에서 이용할 수 있습니다. PC에서는 토스 홈페이지가 열립니다.'
  },
  {
    name: '나답서', team: 1, tag: 'AI · 웹', tile: 4,
    areas: ['웹·앱', 'AI·데이터'], status: '운영 중',
    screens: [['nadapseo-books.jpg', '나답서 책장'], ['nadapseo-stars.jpg', '별자리 책 펼치기'], ['nadapseo-chart.jpg', '출생 차트 해석']],
    note: '출생 차트는 예시 정보를 사용해 로컬에서 계산한 결과입니다.',
    summary: '책장에서 사주·타로·포춘쿠키·별자리 중 한 권을 골라 펼쳐보는 운세 서비스',
    story: '병원 앱에서 진료를 기다리는 환자를 위한 타로 기능을 만든 뒤, 제 방식으로 다시 풀어보고 싶어 시작했습니다. 나답서에서는 사주와 타로 풀이에 일상의 경험을 돌아볼 수 있는 질문을 담았습니다.',
    work: [
      '책을 꺼내 펼치는 애니메이션을 구현하고, 화면 폭에 따라 한 쪽 또는 두 쪽이 보이도록 구성했습니다. 기기의 동작 줄이기 설정도 반영했습니다.',
      '양력과 음력 생일을 변환하고 출생 시각을 반영해 사주 명식을 계산했습니다. 일간과 태어난 달의 관계는 생활 속 예시로 설명했습니다.',
      '출생 도시와 시각을 기준으로 천체 위치를 계산해 원형 차트를 그렸습니다. 차트의 구역이나 번호를 선택하면 해당 구역의 의미를 볼 수 있게 했습니다.',
      '별자리의 핵심 해석과 연도별 변곡점, 차트 원문을 탭으로 나눠 관심 있는 항목부터 읽을 수 있게 했습니다.',
      '사용자가 요청하면 OpenAI API로 사주 종합 해석을 제공합니다. 같은 명식의 결과를 캐시하고 호출 횟수를 제한했습니다.',
      '타로 78장의 그림과 정·역방향에 따라 풀이를 달리했습니다. 세 장을 뽑으면 과거와 현재, 앞으로의 흐름을 하나의 이야기로 연결했습니다.',
      '사주·타로·포춘쿠키 결과는 개인정보를 뺀 요약과 링크로 카카오톡이나 X에 공유할 수 있게 했습니다.'
    ],
    tech: {
      '화면': ['React', 'TypeScript', 'React Router', 'Vite', 'SCSS', 'Axios', 'SVG'],
      '명식·천체 계산': ['lunar-typescript', 'korean-lunar-calendar', 'astronomy-engine', '@js-temporal/polyfill'],
      '서버·테스트': ['Node.js', 'Vercel Functions', 'OpenAI API', 'Vitest', 'Testing Library']
    },
    links: {'서비스 보기':'https://chat-astrology.vercel.app', 'GitHub':'https://github.com/Ina-dang/chat-astrology'}
  },
  {
    name: 'OTT JUMP', team: 1, tag: 'Chrome 확장 프로그램', tile: 5,
    areas: ['자동화'], status: '운영 중',
    screens: [['ott.png', '서비스별 재생 설정']],
    summary: '오프닝을 건너뛰고 다음 회차를 재생하는 크롬 확장 프로그램',
    story: '웨이브, 티빙, 넷플릭스에서 오프닝을 건너뛰고 다음 회차로 넘어가는 동작을 자동화했습니다. 서비스마다 자동화를 켜거나 끌 수 있습니다.',
    work: [
      '서비스마다 다른 플레이어 화면에서 오프닝 건너뛰기와 다음 회차 버튼이 나타나는 시점을 감지했습니다.',
      '현재 회차와 최근 재생 기록, 남은 시간을 비교해 다음 회차로 넘어갈지 결정했습니다.',
      '버튼을 누르기 직전에 회차와 저장된 설정을 다시 확인해, 사용자가 영상을 바꾸거나 자동화를 끈 뒤 이전 동작이 실행되지 않도록 했습니다.'
    ],
    tech: {
      '확장 프로그램': ['Chrome Extensions (Manifest V3)', 'JavaScript', 'HTML', 'CSS'],
      '재생 감지·설정': ['MutationObserver', 'Chrome Storage API']
    },
    links: {'Chrome 웹 스토어':'https://chromewebstore.google.com/detail/ott-jump/bfinfconkbehonefppgjgimmeichocig?hl=ko', 'GitHub':'https://github.com/Ina-dang/javascript/tree/master/ott-jump'}
  },
  {
    name: 'Pixel Agents', tag: 'Windows', tile: 14, areas: ['AI·데이터', '데스크톱'], status: '오픈소스 확장',
    summary: 'Pixel Agents를 확장해 여러 Codex 대화의 진행 상황을 한눈에 보여주는 Windows 앱',
    story: '오픈소스 Pixel Agents의 포크를 기반으로, Codex 데스크톱에서 동시에 진행하는 작업을 Windows 창 하나에서 확인할 수 있게 확장했습니다.',
    sources: [
      { label: '원본', name: 'pixel-agents-hq/pixel-agents', url: 'https://github.com/pixel-agents-hq/pixel-agents',
        description: 'AI 에이전트의 활동을 픽셀 사무실의 캐릭터로 표현합니다.' },
      { label: '기준 포크', name: 'josephndex/pixel-agents · 6218b69', url: 'https://github.com/josephndex/pixel-agents/commit/6218b69ca0307dfdba48cda2ebc43255c25a6d96',
        description: '이 버전에서 이미 Codex CLI와 Hermes Agent를 지원했습니다.' }
    ],
    workTitle: '포크에서 직접 변경한 부분',
    work: [
      '기존 JSONL 로그에 작업 기록이 늦게 남을 때도 시작과 종료를 감지하도록 Codex 데스크톱의 SQLite 상태를 함께 읽었습니다.',
      '각 캐릭터의 말풍선에 프로젝트 폴더명과 대화 제목을 표시해 동시에 실행 중인 작업을 구분할 수 있게 했습니다.',
      '앱을 켤 때 이미 끝난 작업이 진행 중으로 표시되지 않도록 이전 로그를 구분하고, 자동 검토용 세션은 목록에서 제외했습니다.',
      '사무실 전체를 창 크기에 맞추는 ‘전체 보기’와 캐릭터를 선택해도 화면이 따라가지 않는 ‘맵 고정’을 추가했습니다.',
      'PowerShell로 로컬 서버를 실행하고 C#과 WebView2로 사무실을 별도 Windows 창에 띄우는 실행기를 만들었습니다.',
      '서버 접속을 로컬로 제한하고 WebSocket 연결 시 요청 출처와 인증 토큰을 확인하도록 변경했습니다.'
    ],
    tech: {
      '화면': ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Canvas API'],
      '로컬 서버': ['Node.js', 'Fastify', 'WebSocket', 'SQLite'],
      'Windows 실행기': ['C#', 'WinForms', 'WebView2', 'PowerShell'],
      '테스트': ['Vitest', 'Playwright']
    },
    screens: [['pixel-office.png', '픽셀 사무실', 'wide'], ['pixel-task.png', '프로젝트와 대화 정보', 'wide']]
  },
  {
    name: '물 마시기 알림 코스터', tag: 'Arduino · 하드웨어', tile: 12, areas: ['자동화'], status: '제작 완료',
    summary: '컵의 무게가 30분 동안 거의 변하지 않으면 소리로 물 마실 시간을 알려주는 컵 받침',
    story: '컵을 잠깐 들었다 놓기만 해도 알림이 미뤄지는 문제를 줄이고 싶었습니다. 타이머를 시작할 때의 무게를 기준으로, 컵을 다시 놓았을 때 무게가 얼마나 달라졌는지 확인합니다.',
    workTitle: '무게로 알림을 제어하는 방법',
    work: [
      '빈 받침대에서 측정값 10개의 평균으로 영점을 맞추고, 컵을 놓은 뒤 무게가 안정되면 기준 무게를 저장하고 타이머를 시작합니다.',
      '컵을 올렸을 때와 들었을 때의 무게 기준을 다르게 설정해 센서 값이 조금 흔들려도 상태가 자주 바뀌지 않도록 했습니다.',
      '30분 동안 무게 변화가 기준치보다 작으면 부저가 짧게 두 번씩 반복해서 울립니다. 컵을 들면 소리가 멈춥니다.',
      '다시 놓은 컵이 기준 무게와 비슷하면 기존 타이머를 유지합니다. 무게가 기준치 이상 늘거나 줄면 기준 무게를 갱신하고 30분을 새로 셉니다.'
    ],
    tech: {
      '제어 프로그램': ['C++', 'Arduino IDE', 'HX711 라이브러리'],
      '하드웨어': ['Arduino UNO', 'HX711', '로드셀', '부저']
    },
    links: {'블로그 글 보기':'https://h-owo-ld.tistory.com/384', 'GitHub':'https://github.com/Ina-dang/Arduino', '코드 보기':'https://github.com/Ina-dang/Arduino/blob/main/Hydration_Coster/Hydration_Coster.ino'}
  },
  {
    name: '농글', tag: '이미지 분석', tile: 13, areas: ['AI·데이터'], status: '기술 실험',
    summary: '토마토 사진에서 빨간색과 주황색이 차지하는 비율을 따로 측정하는 실험',
    story: '배경과 꼭지의 색이 측정값에 얼마나 영향을 주는지 살펴보기 위해 사진 전체와 직접 선택한 열매 영역을 각각 분석할 수 있게 했습니다.',
    workTitle: '실험 방법',
    work: [
      '사진 위에 열매의 윤곽을 직접 그려 분석할 영역을 표시하는 마스크를 만들었습니다.',
      '사진을 HSV 색 공간으로 변환한 뒤 분석 영역의 전체 픽셀 중 빨간색과 주황색에 해당하는 픽셀의 비율을 각각 계산했습니다.',
      '색상별로 검출한 영역을 원본 사진 위에 겹쳐 표시해 어떤 부분이 계산에 포함됐는지 확인했습니다.'
    ],
    tech: {
      '이미지 분석': ['Python', 'OpenCV', 'NumPy']
    },
    links: {'프로젝트 소개':'https://github.com/Ina-dang/nonggeul'},
    galleryTitle: '분석 예시',
    screens: [['tomato.png', '입력 사진', 'square'], ['tomato-mask.png', '열매 영역', 'square']]
  }
];

const portfolio = document.querySelector('#portfolio');
const filters = document.querySelector('.filters');
const statusFilters = document.querySelector('.status-filters');
const dialog = document.querySelector('#project');
const detail = document.querySelector('#detail');
const projectNav = dialog.querySelector('.project-nav');
const projectPosition = projectNav.querySelector('.project-position');
let visibleProjects = [];
function projectStage(p) {
  if (p.status === '운영 중' || p.status === '로컬 운영 중') return 'live';
  if (p.status === '개발 중') return 'dev';
  return 'other';
}

function projectLabel(p) {
  const team = p.team === 1 ? '개인' : p.team ? p.team + '인 팀' : '';
  const meta = [team, p.tag].filter(Boolean).join(' · ');
  const tone = ['해커톤 출품작', '프로토타입', '기술 실험'].includes(p.status) ? 'prototype' : projectStage(p);
  return `<span class="project-status" data-tone="${tone}">${p.status}</span><span>${meta}</span>`;
}
const cover = p => drawSticker(p.tile);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;

const viewer = document.querySelector('#viewer');
const viewport = viewer.querySelector('.viewport');
const image = viewport.querySelector('img');
const zoom = viewer.querySelector('.zoom');
const navigation = viewer.querySelector('.viewer-nav');
let currentProject;
let currentIndex;

function setZoom(expanded) {
  viewport.classList.toggle('expanded', expanded);
  zoom.setAttribute('aria-pressed', String(expanded));
  zoom.textContent = expanded ? '축소' : '확대';
  viewport.scrollTo(0, 0);
}

function showScreen(index) {
  const { screens, name } = currentProject;
  currentIndex = (index + screens.length) % screens.length;
  const [file, caption, shape] = screens[currentIndex];
  viewer.classList.toggle('wide', shape === 'wide' || Boolean(currentProject.landscape));
  viewer.querySelector('#screen-caption').textContent = name + ' · ' + caption;
  navigation.hidden = screens.length === 1;
  navigation.querySelector('span').textContent = `사진 ${currentIndex + 1} / ${screens.length}`;
  image.alt = name + ' ' + caption + ' 화면';
  image.src = './assets/screens/' + file;
  setZoom(false);
  if (!viewer.open) viewer.showModal();
}

function toggleZoom() {
  const expanded = !viewport.classList.contains('expanded');
  setZoom(expanded);
  if (expanded) viewport.focus({ preventScroll: true });
}

zoom.addEventListener('click', toggleZoom);
image.addEventListener('click', toggleZoom);
navigation.firstElementChild.addEventListener('click', () => showScreen(currentIndex - 1));
navigation.lastElementChild.addEventListener('click', () => showScreen(currentIndex + 1));
viewer.addEventListener('keydown', event => {
  if (viewport.classList.contains('expanded') || navigation.hidden) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showScreen(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});
viewer.querySelector('.dismiss').addEventListener('click', () => viewer.close());

function gallery(project) {
  if (!project.screens?.length) return '';
  const title = project.galleryTitle || '실제 화면';
  const shapes = project.screens.map(([, , shape]) => shape || (project.landscape ? 'wide' : 'portrait'));
  const layout = new Set(shapes).size === 1 ? shapes[0] : 'mixed';
  return `<section class="screens" aria-label="${title}">
    <div class="screen-heading"><h3>${title}</h3><span>눌러서 확대</span></div>
    <div class="thumbnails ${layout}">
      ${project.screens.map(([file, caption], index) => `
        <button class="${shapes[index]}" aria-haspopup="dialog" aria-label="${caption} 크게 보기">
          <img src="./assets/screens/${file}" alt="">
          ${caption}
        </button>`).join('')}
    </div>
    ${project.note ? `<p>${project.note}</p>` : ''}
  </section>`;
}

function techStack(groups) {
  return `<h3>사용 기술</h3>
    <dl class="project-tech">${Object.entries(groups).map(([label, items]) => `
      <div>
        <dt>${label}</dt>
        <dd class="stack">${items.map(item => `<span>${item}</span>`).join('')}</dd>
      </div>`).join('')}
    </dl>`;
}

function showProject(project, direction = 0) {
  const restoreFocus = detail.contains(document.activeElement);
  currentProject = project;
  projectNav.hidden = visibleProjects.length < 2;
  projectPosition.innerHTML = `<span>${project.name} · </span>${visibleProjects.indexOf(project) + 1} / ${visibleProjects.length}`;
  if (direction) detail.dataset.direction = direction > 0 ? 'next' : 'previous';
  else delete detail.dataset.direction;
  detail.innerHTML = `${cover(project)}
    <div class="detail-body" role="region" aria-labelledby="project-title" tabindex="0" autofocus>
      <small class="project-meta">${projectLabel(project)}</small>
      <h2 id="project-title">${project.name}</h2>
      <p>${project.story}</p>
        ${project.sources ? `<dl class="project-sources">${project.sources.map(source => `
          <dt>${source.label}</dt>
          <dd><a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.name}${icon('external')}</a>
            <p>${source.description}</p></dd>`).join('')}</dl>` : ''}
      <h3>${project.workTitle || (project.team ? '담당한 일' : '구현한 기능')}</h3>
      <ul>${project.work.map(item => `<li>${item}</li>`).join('')}</ul>
      ${techStack(project.tech)}
      ${project.planned ? `<h3>다음 단계</h3><ul>${project.planned.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
      <div class="links">${Object.entries(project.links || {}).map(([title, url]) =>
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}${icon('external')}</a>`).join('')}</div>
      ${project.linkNote ? `<p class="link-note">${project.linkNote}</p>` : ''}
      ${gallery(project)}
    </div>`;
  detail.querySelectorAll('.thumbnails button').forEach((button, i) => {
    button.addEventListener('click', () => showScreen(i));
  });
  if (!dialog.open) dialog.showModal();
  else if (restoreFocus) detail.querySelector('.detail-body').focus({ preventScroll: true });
}

function moveProject(step) {
  if (projectNav.hidden || viewer.open) return;
  const count = visibleProjects.length;
  const next = (visibleProjects.indexOf(currentProject) + step + count) % count;
  showProject(visibleProjects[next], step);
}

projectNav.querySelector('button:first-child').addEventListener('click', () => moveProject(-1));
projectNav.querySelector('button:last-child').addEventListener('click', () => moveProject(1));
dialog.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || projectNav.hidden) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  moveProject(event.key === 'ArrowLeft' ? -1 : 1);
});

let swipeStart;
detail.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
detail.addEventListener('touchcancel', () => { swipeStart = null; });
detail.addEventListener('touchend', event => {
  if (!swipeStart) return;
  const dx = event.changedTouches[0].clientX - swipeStart.clientX;
  const dy = event.changedTouches[0].clientY - swipeStart.clientY;
  swipeStart = null;
  if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.5) moveProject(dx < 0 ? 1 : -1);
}, { passive: true });

function render() {
  const filter = filters.querySelector('[aria-pressed=true]').textContent;
  const stage = statusFilters.querySelector('[aria-pressed=true]').dataset.stage;
  const byType = projects.filter(p => filter === '전체' || p.areas.includes(filter));
  visibleProjects = byType.filter(p => stage === 'all' || projectStage(p) === stage);
  if (!visibleProjects.length) {
    portfolio.innerHTML = '<p class="empty-projects">선택한 조건에 맞는 프로젝트가 없어요. <button>전체 프로젝트 보기</button></p>';
    portfolio.querySelector('button').addEventListener('click', () => {
      for (const group of [filters, statusFilters]) selectFilter(group, group.querySelector('button'));
      render();
      statusFilters.querySelector('button').focus();
    });
    return;
  }
  portfolio.replaceChildren(...visibleProjects.map(p => {
    const button = document.createElement('button');
    button.className = 'card';
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = `<span class="frame">${cover(p)}</span>
      <small class="project-meta">${projectLabel(p)}</small>
      <strong>${p.name}${icon('arrow')}</strong>
      <span class="summary">${p.summary}</span>`;
    button.addEventListener('click', () => showProject(p));
    return button;
  }));
}

function selectFilter(group, button) {
  group.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
}

for (const group of [filters, statusFilters]) {
  group.hidden = false;
  group.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      selectFilter(group, button);
      render();
    });
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
for (const modal of [dialog, viewer]) {
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
  });
}
render();
