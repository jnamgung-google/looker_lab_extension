import type { Locale } from '../types/lab';

export const LOCALE_OPTIONS: { code: Locale; shortLabel: string; nativeLabel: string }[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'ko', shortLabel: 'KR', nativeLabel: '한국어' },
  { code: 'th', shortLabel: 'TH', nativeLabel: 'ไทย' },
];

export interface UIStrings {
  appTitle: string;
  scoreSuffix: string;
  sessionLabel: string;
  personalFolder: string;
  openBtn: string;
  labOverview: string;
  howLabsWork: string;
  syncStatus: string;
  syncing: string;
  resetProgress: string;
  resetConfirm: string;
  backToOverview: string;
  dataBarTitle: string;
  simulatedInstance: string;
  liveLookerApi: string;
  refresh: string;
  scanning: string;
  hide: string;
  configureData: string;
  exploreLabel: string;
  dashboardLabel: string;
  boardLabel: string;
  projectLabel: string;
  conceptVisualTag: string;
  walkthroughHeading: string;
  resourcesHeading: string;
  resourceDoc: string;
  resourceVideo: string;
  resourceCourse: string;
  copyLookml: string;
  copied: string;
  verifyApiBtn: string;
  checkingApi: string;
  markComplete: string;
  unmarkComplete: string;
  completedViaApi: string;
  completedManual: string;
  evidenceLabel: string;
  previous: string;
  nextPart: string;
  ptsEarned: string;
  ptsUnit: string;
  minsUnit: string;
  overviewHeroBadge1: string;
  overviewHeroBadge2: string;
  overviewTitle: string;
  overviewBody: string;
  activeExplore: string;
  activeProject: string;
  howVerificationLink: string;
  partsCompleted: string;
  startTrack: string;
  continueTrack: string;
  howTitle: string;
  howIntro: string;
  howSteps: { title: string; body: string }[];
  previewBannerPrefix: string;
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  en: {
    appTitle: 'Looker Lab Companion',
    scoreSuffix: 'SCORE',
    sessionLabel: 'Session',
    personalFolder: 'Personal Folder',
    openBtn: 'Open',
    labOverview: 'Lab Overview',
    howLabsWork: 'How These Labs Work',
    syncStatus: 'Sync Status',
    syncing: 'Syncing...',
    resetProgress: 'Reset Progress',
    resetConfirm: 'Reset all progress across both Explorer and Developer tracks?',
    backToOverview: 'Back to Lab Overview',
    dataBarTitle: 'Your Looker Data Context',
    simulatedInstance: 'Simulated Instance',
    liveLookerApi: 'Live Looker API',
    refresh: 'Refresh',
    scanning: 'Scanning...',
    hide: 'Hide',
    configureData: 'Configure Data',
    exploreLabel: 'Explore (Your Data)',
    dashboardLabel: 'Reference Dashboard',
    boardLabel: 'Curated Board',
    projectLabel: 'LookML Project (Dev Track)',
    conceptVisualTag: 'CONCEPT VISUAL',
    walkthroughHeading: 'Hands-On Walkthrough — Using Your Live Looker Data',
    resourcesHeading: 'Learn More — Official Docs & Video Guides',
    resourceDoc: 'Official Doc',
    resourceVideo: 'Video Guide',
    resourceCourse: 'Learning Path',
    copyLookml: 'Copy LookML',
    copied: 'Copied',
    verifyApiBtn: 'Verify via Looker API',
    checkingApi: 'Checking Looker API...',
    markComplete: 'Mark Step Complete',
    unmarkComplete: 'Unmark Complete',
    completedViaApi: 'Completed (Verified via Looker API)',
    completedManual: 'Completed (Marked Complete)',
    evidenceLabel: 'Evidence',
    previous: 'Previous',
    nextPart: 'Next Part',
    ptsEarned: 'pts earned',
    ptsUnit: 'pts',
    minsUnit: 'mins',
    overviewHeroBadge1: 'Interactive Looker Training',
    overviewHeroBadge2: 'Bound to Your Live Looker Data',
    overviewTitle: 'Welcome to Looker Lab Companion',
    overviewBody:
      'Choose a hands-on track below to learn Looker step by step using your own Models, Explores, Dashboards, and LookML Projects. Every link, walkthrough step, and LookML snippet dynamically adapts to the assets selected in the Data Context bar above.',
    activeExplore: 'Active Explore',
    activeProject: 'Active Project',
    howVerificationLink: 'How verification & two-tab labs work →',
    partsCompleted: 'parts completed',
    startTrack: 'Start Track',
    continueTrack: 'Continue Track',
    howTitle: 'How Looker Lab Companion Works',
    howIntro:
      'Looker Lab Companion runs natively inside your Looker instance as a Looker Extension. It reads your live Looker catalog so teams can learn directly on their own datasets without CE hand-holding.',
    howSteps: [
      {
        title: 'Pick Your Live Looker Assets',
        body: 'Use the "Your Looker Data Context" bar at the top to choose an Explore, Dashboard, Board, and LookML Project from your instance. All instructions, field examples, LookML snippets, and deep links update automatically.',
      },
      {
        title: 'Work Side-by-Side in Two Browser Tabs',
        body: 'Keep Looker Lab Companion open in Tab 1. Clicking any deep-link button opens the target Explore, Dashboard, or LookML IDE in Tab 2 so you never lose your place.',
      },
      {
        title: 'Live Looker API Verification ("Sync Status")',
        body: 'Click "Verify via Looker API" on any step—or "Sync Status" in the bottom-left sidebar—to automatically verify DB connections, Personal Folder Looks/Dashboards, Boards, Dev Mode, Git branches, and zero-error LookML validation.',
      },
      {
        title: 'Docs, Video Guides & Persistent Progress',
        body: 'Need deeper context on any concept? Every step includes official Google Cloud Looker documentation and video links. Progress saves automatically in Looker Extension Context Data and browser storage.',
      },
    ],
    previewBannerPrefix: 'Local Browser Preview Mode — Toggle simulated Looker API state to test "Sync Status":',
  },
  ko: {
    appTitle: 'Looker Lab Companion',
    scoreSuffix: '점수',
    sessionLabel: '세션',
    personalFolder: '개인 폴더',
    openBtn: '열기',
    labOverview: '실습 개요',
    howLabsWork: '실습 진행 방법',
    syncStatus: '상태 동기화',
    syncing: '동기화 중...',
    resetProgress: '진행 초기화',
    resetConfirm: 'Explorer 및 Developer 트랙의 모든 진행 기록을 초기화할까요?',
    backToOverview: '실습 개요로 돌아가기',
    dataBarTitle: '내 Looker 데이터 컨텍스트',
    simulatedInstance: '시뮬레이션 모드',
    liveLookerApi: '실시간 Looker API',
    refresh: '새로고침',
    scanning: '스캔 중...',
    hide: '접기',
    configureData: '데이터 선택',
    exploreLabel: 'Explore (내 데이터)',
    dashboardLabel: '참고 대시보드',
    boardLabel: '큐레이션 보드',
    projectLabel: 'LookML 프로젝트 (개발자 트랙)',
    conceptVisualTag: '개념 도식',
    walkthroughHeading: '단계별 실습 가이드 — 내 Looker 데이터로 직접 해보기',
    resourcesHeading: '더 자세히 알아보기 — 공식 문서 & 영상 가이드',
    resourceDoc: '공식 문서',
    resourceVideo: '영상 가이드',
    resourceCourse: '학습 과정',
    copyLookml: 'LookML 복사',
    copied: '복사됨',
    verifyApiBtn: 'Looker API로 자동 검증',
    checkingApi: 'Looker API 확인 중...',
    markComplete: '단계 완료 표시',
    unmarkComplete: '완료 해제',
    completedViaApi: '완료됨 (Looker API 자동 검증)',
    completedManual: '완료됨 (수동 체크)',
    evidenceLabel: '확인 내역',
    previous: '이전',
    nextPart: '다음 파트',
    ptsEarned: '점 획득',
    ptsUnit: '점',
    minsUnit: '분',
    overviewHeroBadge1: '인터랙티브 Looker 교육',
    overviewHeroBadge2: '실시간 고객 데이터 연동',
    overviewTitle: 'Looker Lab Companion에 오신 것을 환영합니다',
    overviewBody:
      '아래에서 역할에 맞는 실습 트랙을 선택하세요. 상단 "내 Looker 데이터 컨텍스트"에서 선택한 실제 Model, Explore, Dashboard, LookML 프로젝트에 맞춰 모든 가이드, 딥링크, LookML 코드 스니펫이 자동으로 맞춤화됩니다.',
    activeExplore: '선택된 Explore',
    activeProject: '선택된 프로젝트',
    howVerificationLink: '자동 검증 및 2개 탭 실습 방법 보기 →',
    partsCompleted: '개 파트 완료',
    startTrack: '트랙 시작하기',
    continueTrack: '이어서 진행하기',
    howTitle: 'Looker Lab Companion 사용 가이드',
    howIntro:
      'Looker Lab Companion은 Looker 인스턴스 내부에서 네이티브 Extension으로 실행됩니다. 고객의 실제 Looker 카탈로그를 읽어와 CE 도움 없이도 자신의 데이터로 직접 학습하고 빌드할 수 있습니다.',
    howSteps: [
      {
        title: '내 Looker 자산 선택하기',
        body: '상단의 "내 Looker 데이터 컨텍스트" 바에서 실습에 사용할 Explore, Dashboard, Board, LookML Project를 고르세요. 모든 안내 문구, 필드 예시, LookML 코드, 바로가기 링크가 실시간으로 바뀝니다.',
      },
      {
        title: '두 개의 브라우저 탭으로 나란히 실습하기',
        body: '1번 탭에 Looker Lab Companion을 띄워 두고, 각 단계의 바로가기 버튼(Explore 열기, LookML IDE 열기 등)을 누르면 2번 탭에서 작업 화면이 열려 흐름이 끊기지 않습니다.',
      },
      {
        title: '실시간 Looker API 자동 검증 ("상태 동기화")',
        body: '각 단계의 "Looker API로 자동 검증" 또는 좌측 하단 "상태 동기화"를 클릭하면 DB 연결, 개인 폴더의 Look/Dashboard, Board, 개발 모드, Git 브랜치, LookML 0에러 검증 결과를 자동으로 확인합니다.',
      },
      {
        title: '공식 문서·영상 링크 및 진행률 자동 저장',
        body: '더 깊이 학습하고 싶은 개념이 있다면 각 스텝 하단의 공식 Google Cloud Looker 문서와 YouTube/학습 링크를 바로 열 수 있습니다. 진행률은 자동 저장됩니다.',
      },
    ],
    previewBannerPrefix: '로컬 브라우저 프리뷰 모드 — 시뮬레이션 상태를 토글하여 "상태 동기화"를 테스트해 보세요:',
  },
  th: {
    appTitle: 'Looker Lab Companion',
    scoreSuffix: 'คะแนน',
    sessionLabel: 'เวลาใช้งาน',
    personalFolder: 'โฟลเดอร์ส่วนตัว',
    openBtn: 'เปิด',
    labOverview: 'ภาพรวมแล็บ',
    howLabsWork: 'วิธีการใช้งานแล็บ',
    syncStatus: 'ซิงค์สถานะ',
    syncing: 'กำลังซิงค์...',
    resetProgress: 'รีเซ็ตความคืบหน้า',
    resetConfirm: 'ต้องการรีเซ็ตความคืบหน้าทั้งหมดของทั้งสองแทร็กหรือไม่?',
    backToOverview: 'กลับไปยังภาพรวมแล็บ',
    dataBarTitle: 'บริบทข้อมูล Looker ของคุณ',
    simulatedInstance: 'โหมดจำลอง',
    liveLookerApi: 'Looker API จริง',
    refresh: 'รีเฟรช',
    scanning: 'กำลังสแกน...',
    hide: 'ซ่อน',
    configureData: 'เลือกข้อมูล',
    exploreLabel: 'Explore (ข้อมูลของคุณ)',
    dashboardLabel: 'แดชบอร์ดอ้างอิง',
    boardLabel: 'บอร์ดที่คัดสรร',
    projectLabel: 'โปรเจกต์ LookML (สายนักพัฒนา)',
    conceptVisualTag: 'แผนภาพแนวคิด',
    walkthroughHeading: 'ขั้นตอนลงมือปฏิบัติจริง — ใช้ข้อมูล Looker ของคุณเอง',
    resourcesHeading: 'เรียนรู้เพิ่มเติม — เอกสารทางการและวิดีโอแนะนำ',
    resourceDoc: 'เอกสารทางการ',
    resourceVideo: 'วิดีโอแนะนำ',
    resourceCourse: 'หลักสูตรออนไลน์',
    copyLookml: 'คัดลอก LookML',
    copied: 'คัดลอกแล้ว',
    verifyApiBtn: 'ตรวจสอบผ่าน Looker API',
    checkingApi: 'กำลังตรวจสอบ Looker API...',
    markComplete: 'ทำเครื่องหมายว่าเสร็จสิ้น',
    unmarkComplete: 'ยกเลิกเครื่องหมายเสร็จสิ้น',
    completedViaApi: 'เสร็จสิ้นแล้ว (ยืนยันผ่าน Looker API)',
    completedManual: 'เสร็จสิ้นแล้ว (ทำเครื่องหมายด้วยตนเอง)',
    evidenceLabel: 'หลักฐานการตรวจสอบ',
    previous: 'ก่อนหน้า',
    nextPart: 'บทถัดไป',
    ptsEarned: 'คะแนนที่ได้รับ',
    ptsUnit: 'คะแนน',
    minsUnit: 'นาที',
    overviewHeroBadge1: 'การฝึกอบรม Looker แบบโต้ตอบ',
    overviewHeroBadge2: 'เชื่อมต่อข้อมูล Looker จริงของคุณ',
    overviewTitle: 'ยินดีต้อนรับสู่ Looker Lab Companion',
    overviewBody:
      'เลือกแทร็กการเรียนรู้ด้านล่างเพื่อฝึกใช้งาน Looker ทีละขั้นตอนด้วย Model, Explore, Dashboard และโปรเจกต์ LookML ขององค์กรคุณเอง ลิงก์ ขั้นตอน และโค้ด LookML จะปรับตามข้อมูลที่คุณเลือกด้านบนโดยอัตโนมัติ',
    activeExplore: 'Explore ที่เลือก',
    activeProject: 'โปรเจกต์ที่เลือก',
    howVerificationLink: 'ดูวิธีการตรวจสอบอัตโนมัติและการทำงานแบบ 2 แท็บ →',
    partsCompleted: 'บทเรียนที่เสร็จแล้ว',
    startTrack: 'เริ่มแทร็กนี้',
    continueTrack: 'เรียนต่อ',
    howTitle: 'วิธีการทำงานของ Looker Lab Companion',
    howIntro:
      'Looker Lab Companion ทำงานเป็น Extension ภายในอินสแตนซ์ Looker ของคุณโดยตรง โดยอ่านแคตตาล็อกข้อมูลจริงเพื่อให้ทีมของคุณเรียนรู้และสร้างงานได้เองอย่างราบรื่น',
    howSteps: [
      {
        title: 'เลือกข้อมูล Looker จริงของคุณ',
        body: 'ใช้แถบ "บริบทข้อมูล Looker ของคุณ" ด้านบนเพื่อเลือก Explore, Dashboard, Board และโปรเจกต์ LookML คำแนะนำ ฟิลด์ตัวอย่าง โค้ด LookML และปุ่มลิงก์จะอัปเดตให้อัตโนมัติ',
      },
      {
        title: 'ทำงานควบคู่กันใน 2 แท็บเบราว์เซอร์',
        body: 'เปิด Looker Lab Companion ค้างไว้ในแท็บที่ 1 เมื่อคลิกปุ่มลิงก์ (เช่น เปิด Explore หรือเปิด LookML IDE) ระบบจะเปิดหน้าทำงานในแท็บที่ 2 ให้ทันที',
      },
      {
        title: 'ตรวจสอบผลอัตโนมัติผ่าน Looker API ("ซิงค์สถานะ")',
        body: 'คลิก "ตรวจสอบผ่าน Looker API" ในแต่ละบท หรือ "ซิงค์สถานะ" ที่มุมล่างซ้าย เพื่อตรวจสอบการเชื่อมต่อฐานข้อมูล, Look/Dashboard ในโฟลเดอร์ส่วนตัว, Dev Mode, Git branch และการตรวจสอบ LookML แบบไร้ข้อผิดพลาด',
      },
      {
        title: 'เอกสารทางการ วิดีโอ และบันทึกความคืบหน้าอัตโนมัติ',
        body: 'ทุกบทเรียนมีลิงก์เอกสาร Google Cloud Looker อย่างเป็นทางการและวิดีโอแนะนำให้ศึกษาต่อได้ทันที พร้อมบันทึกความคืบหน้าให้อัตโนมัติ',
      },
    ],
    previewBannerPrefix: 'โหมดพรีวิวบนเบราว์เซอร์ — ทดลองสลับสถานะจำลอง Looker API เพื่อทดสอบปุ่ม "ซิงค์สถานะ":',
  },
};
