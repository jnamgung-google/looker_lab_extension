import type { LabTrack, Locale, SelectedAssets, TrackId } from '../types/lab';
import { getAdminTrack } from './adminTrack';

type LocalizedText = Record<Locale, string>;

function pick(locale: Locale, text: LocalizedText): string {
  return text[locale] || text.en;
}

// Formats a field the exact way business users see & search it in Looker's Explore picker:
// e.g. "Basic Order Items > # of Order Items"
function uiFieldLabel(assets: SelectedAssets, kind: 'dim' | 'meas', idx: number, fallback: string): string {
  const refs = kind === 'dim' ? assets.sampleDimensionRefs : assets.sampleMeasureRefs;
  const ref = refs?.[idx];
  if (ref) {
    return `${ref.viewLabel} > ${ref.labelShort}`;
  }
  const raw = (kind === 'dim' ? assets.sampleDimensions[idx] : assets.sampleMeasures[idx]) || fallback;
  const parts = raw.split('.');
  const fmt = (s: string) => s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return parts.length === 2 ? `${fmt(parts[0])} > ${fmt(parts[1])}` : fmt(raw);
}

export function getLabTracks(locale: Locale): LabTrack[] {
  const L = (text: LocalizedText) => pick(locale, text);

  return [
    {
      id: 'explorer',
      badgeLabel: L({
        en: 'Data Consumers & Explorers',
        ko: '데이터 사용자 & Explorer',
        th: 'ผู้ใช้งานข้อมูลและ Explorer',
      }),
      sectionLabel: L({
        en: 'DATA CONSUMERS & EXPLORERS',
        ko: '데이터 사용자 & EXPLORER',
        th: 'ผู้ใช้งานข้อมูลและ EXPLORER',
      }),
      durationLabel: L({ en: '60 mins', ko: '60분', th: '60 นาที' }),
      audienceLabel: L({
        en: 'Business Users, Analysts & All Attendees',
        ko: '비즈니스 사용자, 데이터 분석가 및 전체 참가자',
        th: 'ผู้ใช้งานธุรกิจ นักวิเคราะห์ และผู้เข้าร่วมทุกคน',
      }),
      title: L({
        en: 'Data Consumers & Explorers: Dashboards, Boards, Explores & AI',
        ko: '데이터 사용자 & Explorer: 대시보드, 보드, Explore 및 AI 활용',
        th: 'ผู้ใช้งานข้อมูลและ Explorer: แดชบอร์ด บอร์ด Explore และ AI',
      }),
      subtitle: L({
        en: 'Sequential Hands-On Track · Curated Boards, Certified Dashboards, Explore Interface, Build Your Own Dashboard & Data Agents',
        ko: '단계별 실습 트랙 · 큐레이션 보드, 공식 대시보드, Explore 인터페이스, 나만의 대시보드 구축 & Conversational Analytics',
        th: 'แทร็กปฏิบัติจริงทีละขั้น · บอร์ดที่คัดสรร แดชบอร์ดมาตรฐาน อินเทอร์เฟซ Explore สร้างแดชบอร์ดเอง และ AI',
      }),
      description: L({
        en: 'Learn how to navigate certified dashboards, organize your own Boards, build ad-hoc insights in Explore using your live data, and assemble a custom dashboard from scratch.',
        ko: '공식 대시보드 탐색부터 나만의 보드 구성, 실제 데이터 기반 Explore 분석, 대시보드 직접 제작과 알림 설정까지 단계별로 익힙니다.',
        th: 'เรียนรู้การใช้งานแดชบอร์ดมาตรฐาน จัดระเบียบบอร์ดส่วนตัว วิเคราะห์ข้อมูลสดใน Explore และสร้างแดชบอร์ดด้วยตนเองตั้งแต่เริ่มต้น',
      }),
      totalPoints: 100,
      accentColor: 'blue',
      parts: [
        {
          id: 'explorer-1a',
          trackId: 'explorer',
          shortLabel: 'PART 1A',
          sidebarTitle: L({
            en: 'Part 1A: Goals, Looker Content Types & Interactive Dashboards',
            ko: 'Part 1A: 목표, Looker 콘텐츠 구조 & 인터랙티브 대시보드',
            th: 'Part 1A: เป้าหมาย โครงสร้างคอนเทนต์ Looker และแดชบอร์ดแบบโต้ตอบ',
          }),
          title: L({
            en: 'Goals, Looker Content Types & Interactive Dashboards',
            ko: '목표, Looker 콘텐츠 유형 이해 & 인터랙티브 대시보드 실습',
            th: 'เป้าหมาย ประเภทคอนเทนต์ Looker และแดชบอร์ดแบบโต้ตอบ',
          }),
          durationMins: 12,
          points: 20,
          summary: L({
            en: 'Understand how Looker connects live cloud database tables to Boards, Dashboards, Looks, and Explores, then practice Linked Filters, Cross-Filtering, Downloads, and Alerts on your live dashboard.',
            ko: 'Looker가 실시간 클라우드 DB 테이블을 Board, Dashboard, Look, Explore로 연결하는 구조를 이해하고, 내 대시보드에서 필터·교차 필터링·다운로드·알림을 실습합니다.',
            th: 'ทำความเข้าใจวิธีที่ Looker เชื่อมต่อตารางฐานข้อมูลสดเข้ากับ Board, Dashboard, Look และ Explore พร้อมฝึกใช้ฟิลเตอร์ การกรองข้ามกราฟ การดาวน์โหลด และการแจ้งเตือน',
          }),
          goalHeading: L({
            en: 'Workshop Goal: From Consuming Certified Dashboards to Building Your Own Insights',
            ko: '실습 목표: 공식 대시보드 소비에서 나만의 인사이트 구축으로',
            th: 'เป้าหมายเวิร์กชอป: จากการใช้งานแดชบอร์ดมาตรฐานสู่การสร้างอินไซต์ด้วยตนเอง',
          }),
          goalBody: L({
            en: 'Unlike BI tools that rely on stale desktop extracts, Looker queries your live cloud warehouse through a governed semantic layer—ensuring every Dashboard tile, Saved Look, Board shortcut, and Conversational Analytics answer shares one trusted source of truth.',
            ko: '오래된 로컬 추출 파일에 의존하는 기존 BI 도구와 달리, Looker는 거버넌스된 시맨틱 레이어를 통해 클라우드 웨어하우스를 실시간으로 조회합니다. 덕분에 모든 대시보드, Look, 보드, AI 응답이 동일한 단일 지표 정의를 공유합니다.',
            th: 'ต่างจากเครื่องมือ BI ที่ต้องดึงไฟล์ข้อมูลมาเก็บไว้ Looker คิวรีคลังข้อมูลบนคลาวด์แบบสดผ่าน Semantic Layer ที่ควบคุมมาตรฐาน ทำให้ทุกแดชบอร์ด Look บอร์ด และคำตอบจาก AI ใช้ความจริงชุดเดียวกัน',
          }),
          conceptVisual: {
            title: L({
              en: 'Looker Content Hierarchy: From Live Tables to Dashboards, Boards & AI',
              ko: 'Looker 콘텐츠 계층 구조: 실시간 DB 테이블에서 대시보드, 보드, AI까지',
              th: 'โครงสร้างคอนเทนต์ Looker: จากตารางสดสู่แดชบอร์ด บอร์ด และ AI',
            }),
            stages: [
              {
                stepNumber: '1',
                eyebrow: L({ en: 'CLOUD DATABASE', ko: '클라우드 DB', th: 'ฐานข้อมูลคลาวด์' }),
                title: L({ en: 'Live Warehouse Tables', ko: '실시간 웨어하우스 테이블', th: 'ตารางคลังข้อมูลสด' }),
                bullets: [
                  L({
                    en: 'Source tables stay live in BigQuery / Snowflake / SQL DB',
                    ko: '원본 테이블이 BigQuery / Snowflake 등에 실시간 유지',
                    th: 'ข้อมูลต้นทางอยู่บน BigQuery / Snowflake แบบเรียลไทม์',
                  }),
                  L({
                    en: 'No stale desktop extracts or manual refreshes',
                    ko: '수동 추출이나 오래된 로컬 사본 불필요',
                    th: 'ไม่ต้องดึงไฟล์แยกหรือรีเฟรชข้อมูลด้วยตนเอง',
                  }),
                ],
                accent: 'slate',
              },
              {
                stepNumber: '2',
                eyebrow: L({ en: 'GOVERNED EXPLORE', ko: '거버넌스 EXPLORE', th: 'EXPLORE มาตรฐาน' }),
                title: L({ en: 'Semantic Query Engine', ko: '시맨틱 쿼리 엔진', th: 'เครื่องมือคิวรีเชิงความหมาย' }),
                bullets: [
                  L({
                    en: 'Predefined join patterns, trusted metrics, and filters',
                    ko: '사전 정의된 조인 규칙, 검증된 KPI 지표 및 필터',
                    th: 'รูปแบบการ Join ตัวชี้วัด และฟิลเตอร์ที่กำหนดมาตรฐานไว้แล้ว',
                  }),
                  L({
                    en: 'Dynamically generates SQL joining only needed tables',
                    ko: '필요한 테이블만 동적으로 조인하는 SQL 자동 생성',
                    th: 'สร้าง SQL อัตโนมัติโดย Join เฉพาะตารางที่จำเป็น',
                  }),
                ],
                accent: 'blue',
              },
              {
                stepNumber: '3',
                eyebrow: L({ en: 'SAVED CONTENT', ko: '저장된 콘텐츠', th: 'คอนเทนต์ที่บันทึกไว้' }),
                title: L({ en: 'Looks & Dashboards', ko: 'Look & 대시보드', th: 'Look และแดชบอร์ด' }),
                bullets: [
                  L({ en: 'Looks (1 saved chart or table)', ko: 'Look (저장된 단일 차트/테이블)', th: 'Look (กราฟหรือตารางเดี่ยวที่บันทึกไว้)' }),
                  L({ en: 'Dashboards (multi-tile interactive canvas)', ko: 'Dashboard (다중 타일 인터랙티브 화면)', th: 'Dashboard (หน้ารวมหลายกราฟแบบโต้ตอบ)' }),
                  L({ en: 'Stored & governed inside Folders', ko: 'Folder 내부에 저장 및 권한 관리', th: 'จัดเก็บและคุมสิทธิ์ภายในโฟลเดอร์' }),
                ],
                accent: 'indigo',
              },
              {
                stepNumber: '4',
                eyebrow: L({ en: 'SHARE & ACT', ko: '공유 및 실행', th: 'แชร์และลงมือทำ' }),
                title: L({ en: 'Boards, Alerts & AI', ko: '보드, 알림 & AI', th: 'บอร์ด การแจ้งเตือน และ AI' }),
                bullets: [
                  L({ en: 'Boards (curated hubs & filtered pins)', ko: 'Board (큐레이션 허브 & 즐겨찾기)', th: 'Board (ศูนย์รวมคอนเทนต์ที่คัดสรร)' }),
                  L({ en: 'Threshold Alerts & Scheduled Deliveries', ko: '임계값 알림 및 정기 리포트 발송', th: 'การแจ้งเตือนตามเกณฑ์และส่งรายงานอัตโนมัติ' }),
                  L({ en: 'Conversational Analytics & Data Agents', ko: '자연어 기반 Conversational Analytics', th: 'ถาม-ตอบข้อมูลด้วยภาษาธรรมชาติ (AI)' }),
                ],
                accent: 'emerald',
              },
            ],
            footnote: L({
              en: 'Permissions live on Folders (where Looks and Dashboards are stored). Boards sit on top as curated hubs so teams can bundle content across folders without duplicating anything.',
              ko: '접근 권한은 Folder(Look과 Dashboard가 저장되는 곳)에서 관리되며, Board는 콘텐츠를 복제하지 않고 여러 폴더의 자산을 한곳에 모아 보여주는 큐레이션 허브입니다.',
              th: 'สิทธิ์การเข้าถึงถูกควบคุมที่ระดับ Folder ส่วน Board ทำหน้าที่เป็นหน้าศูนย์รวมที่นำคอนเทนต์จากหลายโฟลเดอร์มาจัดหมวดหมู่โดยไม่ต้องทำสำเนาซ้ำ',
            }),
          },
          quickReference: {
            title: L({
              en: 'Quick Reference: Looker Content Building Blocks',
              ko: '핵심 요약: Looker 주요 구성 요소',
              th: 'สรุปย่อ: องค์ประกอบหลักของคอนเทนต์ใน Looker',
            }),
            headers: [
              L({ en: 'Looker Object', ko: 'Looker 오브젝트', th: 'องค์ประกอบ Looker' }),
              L({ en: 'What It Is', ko: '설명', th: 'คืออะไร' }),
              L({ en: 'When You Use It', ko: '사용 시점', th: 'ใช้เมื่อไหร่' }),
            ],
            rows: [
              {
                objectName: 'Explore',
                whatItIs: L({
                  en: 'Interactive query builder backed by predefined joins and governed metrics.',
                  ko: '사전 정의된 조인과 검증된 지표를 바탕으로 SQL을 자동 생성하는 탐색기입니다.',
                  th: 'เครื่องมือสร้างคิวรีแบบโต้ตอบที่ใช้ Join และตัวชี้วัดมาตรฐานที่เตรียมไว้',
                }),
                whenToUseIt: L({
                  en: 'Answer ad-hoc questions, inspect live SQL, and build new charts.',
                  ko: '비정형(Ad-hoc) 질문 분석, SQL 확인, 새 차트 제작 시 사용합니다.',
                  th: 'ใช้ตอบคำถามเฉพาะกิจ ตรวจสอบ SQL สด และสร้างกราฟใหม่',
                }),
              },
              {
                objectName: 'Look',
                whatItIs: L({
                  en: 'A single saved Explore query + visualization stored inside a Folder.',
                  ko: '폴더에 저장된 단일 Explore 쿼리와 시각화 결과물입니다.',
                  th: 'คิวรี Explore และกราฟเดี่ยวที่บันทึกเก็บไว้ในโฟลเดอร์',
                }),
                whenToUseIt: L({
                  en: 'Save a specific chart you want to revisit, schedule, or pin on a Board.',
                  ko: '자주 확인하거나 정기 발송·보드에 고정할 특정 차트를 저장할 때 사용합니다.',
                  th: 'บันทึกกราฟเฉพาะที่ต้องการกลับมาดู ตั้งเวลาส่ง หรือปักหมุดบนบอร์ด',
                }),
              },
              {
                objectName: 'Dashboard',
                whatItIs: L({
                  en: 'A multi-tile canvas combining charts, KPI cards, text, and shared filters.',
                  ko: '여러 차트, KPI 카드, 텍스트, 공유 필터를 조합한 종합 대시보드입니다.',
                  th: 'หน้ากระดานรวมหลายกราฟ การ์ด KPI ข้อความ และฟิลเตอร์ร่วมกัน',
                }),
                whenToUseIt: L({
                  en: 'Monitor KPIs across teams with shared filters and cross-filtering.',
                  ko: '팀 전체 KPI 모니터링, 교차 필터링, 정기 리포트 배포에 사용합니다.',
                  th: 'ใช้ติดตาม KPI ร่วมกันทั้งทีมพร้อมฟิลเตอร์และการกรองข้ามกราฟ',
                }),
              },
              {
                objectName: 'Folder vs. Board',
                whatItIs: L({
                  en: 'Folders store content & control permissions; Boards curate mixed assets across Folders.',
                  ko: 'Folder는 파일 저장 및 권한 제어, Board는 여러 폴더의 콘텐츠를 묶어 보여주는 포털입니다.',
                  th: 'Folder จัดเก็บไฟล์และคุมสิทธิ์ ส่วน Board ใช้จัดรวมคอนเทนต์ข้ามโฟลเดอร์',
                }),
                whenToUseIt: L({
                  en: 'Store personal work in your Personal Folder; organize team portals on Boards.',
                  ko: '개인 작업은 개인 폴더에 저장하고, 팀/개인 포털은 보드로 구성하세요.',
                  th: 'เก็บงานส่วนตัวไว้ในโฟลเดอร์ส่วนตัว และจัดหน้าพอร์ทัลทีมบนบอร์ด',
                }),
              },
            ],
          },
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Viewing & Interacting with Dashboards',
                ko: '대시보드 조회 및 인터랙티브 기능 가이드',
                th: 'การใช้งานและโต้ตอบกับแดชบอร์ด Looker',
              }),
              url: 'https://cloud.google.com/looker/docs/viewing-dashboards',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Organizing Content with Folders & Boards',
                ko: '폴더 및 보드 콘텐츠 구성 가이드',
                th: 'การจัดระเบียบคอนเทนต์ด้วย Folder และ Board',
              }),
              url: 'https://cloud.google.com/looker/docs/presenting-content-with-boards',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Dashboard Walkthrough',
                ko: 'Looker 대시보드 둘러보기 영상',
                th: 'วิดีโอแนะนำการใช้งานแดชบอร์ด Looker',
              }),
              url: 'https://www.youtube.com/watch?v=AxbmNobnaGc',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'manual_only',
          verificationHint: L({
            en: 'Complete the interactive exploration steps in Tab 2, then click "Mark Step Complete" to claim 20 pts.',
            ko: '2번 탭에서 대시보드 인터랙션 실습을 마친 뒤 아래 "단계 완료 표시"를 눌러 20점을 획득하세요.',
            th: 'ทำตามขั้นตอนสำรวจแดชบอร์ดในแท็บที่ 2 ให้ครบ แล้วคลิก "ทำเครื่องหมายว่าเสร็จสิ้น" เพื่อรับ 20 คะแนน',
          }),
          buildActions: (assets) => {
            const actions = [];
            if (assets.boardId) {
              actions.push({
                label: L({
                  en: `Open Curated Board: ${assets.boardTitle}`,
                  ko: `큐레이션 보드 열기: ${assets.boardTitle}`,
                  th: `เปิดบอร์ดที่คัดสรร: ${assets.boardTitle}`,
                }),
                path: `/boards/${assets.boardId}`,
                variant: 'secondary' as const,
              });
            }
            if (assets.dashboardId) {
              actions.push({
                label: L({
                  en: `Open Dashboard: ${assets.dashboardTitle}`,
                  ko: `대시보드 열기: ${assets.dashboardTitle}`,
                  th: `เปิดแดชบอร์ด: ${assets.dashboardTitle}`,
                }),
                path: `/dashboards/${assets.dashboardId}`,
                variant: 'primary' as const,
              });
            }
            return actions;
          },
          buildWalkthrough: (assets, user) => [
            {
              title: L({
                en: 'Tour a Curated Board',
                ko: '큐레이션 보드 둘러보기',
                th: 'สำรวจบอร์ดที่คัดสรร',
              }),
              body: assets.boardId
                ? L({
                    en: `Open "${assets.boardTitle}" (/boards/${assets.boardId}) in Browser Tab 2. Notice how a single Board curates certified Dashboards, Saved Looks, and Explore links across sections without duplicating content.`,
                    ko: `2번 탭에서 "${assets.boardTitle}" (/boards/${assets.boardId}) 보드를 열어보세요. 하나의 보드 안에 공식 대시보드, 저장된 Look, Explore 링크가 복제 없이 깔끔하게 정리되어 있는 것을 확인할 수 있습니다.`,
                    th: `เปิด "${assets.boardTitle}" (/boards/${assets.boardId}) ในแท็บที่ 2 สังเกตว่าบอร์ดเดียวสามารถรวบรวมทั้งแดชบอร์ดมาตรฐาน Look และลิงก์ Explore ไว้ด้วยกันโดยไม่ต้องทำสำเนา`,
                  })
                : L({
                    en: 'Open Boards from Looker’s left navigation bar in Tab 2 and observe how Boards organize Dashboards and Looks into sections.',
                    ko: '2번 탭에서 Looker 좌측 메뉴의 Boards를 열어 대시보드와 Look이 섹션별로 어떻게 정리되는지 확인하세요.',
                    th: 'เปิดเมนู Boards จากแถบด้านซ้ายของ Looker ในแท็บที่ 2 เพื่อดูการจัดกลุ่มแดชบอร์ดและ Look',
                  }),
            },
            {
              title: L({
                en: 'Test Interactive Filters, Cross-Filtering & Cache Refresh',
                ko: '인터랙티브 필터, 교차 필터링 & 캐시 새로고침 테스트',
                th: 'ทดสอบฟิลเตอร์ การกรองข้ามกราฟ และ Clear Cache & Refresh',
              }),
              body: L({
                en: `Click "Open Dashboard: ${assets.dashboardTitle}" above to launch it right next to this guide in Split-Screen! Change at least two top-bar filters and click Reload. Also open the dashboard three-dot menu to find "Clear Cache & Refresh" — use it whenever you need fresh warehouse results bypassing cached queries.`,
                ko: `위 "대시보드 열기: ${assets.dashboardTitle}"를 눌러 Split-Screen에서 바로 열어보세요! 상단 필터를 2개 이상 바꾸고 새로고침(Reload)을 눌러보세요. 우측 상단 메뉴(⋮)의 "Clear Cache & Refresh"를 사용하면 캐시를 우회해 DB에서 최신 데이터를 즉시 다시 조회할 수 있습니다.`,
                th: `คลิก "เปิดแดชบอร์ด: ${assets.dashboardTitle}" ด้านบนเพื่อเปิดแบบ Split-Screen ข้างคู่มือนี้! ลองเปลี่ยนฟิลเตอร์อย่างน้อย 2 ตัวแล้วกด Reload และดูเมนูจุดสามจุดเพื่อรู้จักปุ่ม "Clear Cache & Refresh" สำหรับดึงข้อมูลสดจากคลังข้อมูลโดยไม่ใช้แคช`,
              }),
            },
            {
              title: L({
                en: 'Inspect Tile Options, Downloads & Alerts',
                ko: '타일 메뉴, 데이터 다운로드 및 알림(Alert) 확인',
                th: 'ตรวจสอบเมนูกราฟ การดาวน์โหลด และการตั้งค่า Alert',
              }),
              body: L({
                en: `Hover over any tile on "${assets.dashboardTitle}", open the three-dot menu, and inspect "Explore from Here", "Download data", and the bell icon for threshold Alerts.`,
                ko: `"${assets.dashboardTitle}"의 임의 타일에 마우스를 올려 점 세 개(⋮) 메뉴를 열고 "여기서 탐색(Explore from Here)", "데이터 다운로드", 그리고 종(🔔) 아이콘의 알림 설정 화면을 확인해 보세요.`,
                th: `วางเมาส์บนกราฟใดก็ได้ใน "${assets.dashboardTitle}" คลิกเมนูจุดสามจุดเพื่อดู "Explore from Here", "Download data" และไอคอนกระดิ่งสำหรับตั้งค่า Alert`,
              }),
              tip: L({
                en: `Your Personal Folder is #${user.personalFolderId || 'Personal'}. You will save your own Looks and Dashboards there in the next parts.`,
                ko: `현재 계정의 개인 폴더 ID는 #${user.personalFolderId || 'Personal'}입니다. 다음 파트부터 만든 Look과 대시보드를 이곳에 저장하게 됩니다.`,
                th: `โฟลเดอร์ส่วนตัวของคุณคือ #${user.personalFolderId || 'Personal'} ซึ่งคุณจะใช้บันทึก Look และแดชบอร์ดในบทถัดไป`,
              }),
            },
          ],
        },
        {
          id: 'explorer-1b',
          trackId: 'explorer',
          shortLabel: 'PART 1B',
          sidebarTitle: L({
            en: 'Part 1B: Saving Filtered Dashboard Views to Your Own Board',
            ko: 'Part 1B: 필터링된 뷰를 나만의 보드에 저장하기',
            th: 'Part 1B: บันทึกมุมมองที่กรองแล้วลงในบอร์ดส่วนตัว',
          }),
          title: L({
            en: 'Saving Filtered Dashboard Views to Your Own Board',
            ko: '나만의 보드를 만들고 필터링된 대시보드 뷰 고정하기',
            th: 'สร้างบอร์ดส่วนตัวและปักหมุดมุมมองแดชบอร์ดที่กรองแล้ว',
          }),
          durationMins: 10,
          points: 20,
          summary: L({
            en: 'Create your own personal Board in Looker, organize sections for your daily workflow, and pin your Dashboard or a filtered view so you never have to re-apply the same filters twice.',
            ko: 'Looker에서 개인 보드를 생성하고 업무별 섹션을 만든 뒤, 자주 보는 대시보드나 필터링된 뷰를 고정해 두는 방법을 익힙니다.',
            th: 'สร้างบอร์ดส่วนตัวใน Looker จัดหมวดหมู่ตามงานประจำวัน และปักหมุดแดชบอร์ดหรือมุมมองที่ตั้งฟิลเตอร์ไว้แล้วเพื่อเรียกดูได้ทันที',
          }),
          goalHeading: L({
            en: 'Build a Personal Command Hub Without Duplicating Content',
            ko: '콘텐츠 복제 없이 나만의 분석 포털 구축하기',
            th: 'สร้างศูนย์รวมข้อมูลส่วนตัวโดยไม่ต้องทำสำเนาไฟล์ซ้ำ',
          }),
          goalBody: L({
            en: 'Boards let you bookmark certified Dashboards and Looks from across your organization into one clean workspace—while inheriting automatic updates from the source folder.',
            ko: '보드는 조직 곳곳의 공식 대시보드와 Look을 한 화면에 모아두는 북마크 허브입니다. 원본이 업데이트되면 보드에도 자동으로 최신 내용이 반영됩니다.',
            th: 'บอร์ดช่วยให้คุณรวมแดชบอร์ดมาตรฐานและ Look จากทั่วองค์กรไว้ในที่เดียว โดยยังคงรับการอัปเดตอัตโนมัติจากต้นฉบับ',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Creating & Managing Looker Boards',
                ko: 'Looker 보드 생성 및 관리 공식 문서',
                th: 'การสร้างและจัดการ Looker Boards',
              }),
              url: 'https://cloud.google.com/looker/docs/presenting-content-with-boards',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Managing Folders & Personal Content',
                ko: '폴더 및 개인 콘텐츠 관리 가이드',
                th: 'การจัดการโฟลเดอร์และคอนเทนต์ส่วนตัว',
              }),
              url: 'https://cloud.google.com/looker/docs/organizing-spaces',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Dashboard Filters Walkthrough',
                ko: 'Looker 대시보드 필터 활용 영상',
                th: 'วิดีโอการใช้งานฟิลเตอร์บนแดชบอร์ด Looker',
              }),
              url: 'https://www.youtube.com/watch?v=gdLFSRuzJco',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'personal_board_or_look',
          verificationHint: L({
            en: 'Sync Status checks the Looker API for a Board you created (or a Look saved to your Personal Folder).',
            ko: '상태 동기화를 누르면 Looker API로 내가 만든 보드(또는 개인 폴더의 Look)가 있는지 자동 확인합니다.',
            th: 'ปุ่มซิงค์สถานะจะตรวจสอบผ่าน Looker API ว่าคุณสร้างบอร์ดส่วนตัวหรือบันทึก Look เรียบร้อยแล้วหรือยัง',
          }),
          buildActions: (assets, user) => [
            {
              label: L({ en: 'Open Boards Directory', ko: '보드 목록 열기', th: 'เปิดหน้าบอร์ดทั้งหมด' }),
              path: '/boards',
              variant: 'primary',
            },
            ...(assets.dashboardId
              ? [
                  {
                    label: L({
                      en: `Open Dashboard: ${assets.dashboardTitle}`,
                      ko: `대시보드 열기: ${assets.dashboardTitle}`,
                      th: `เปิดแดชบอร์ด: ${assets.dashboardTitle}`,
                    }),
                    path: `/dashboards/${assets.dashboardId}`,
                    variant: 'secondary' as const,
                  },
                ]
              : []),
            ...(user.personalFolderId
              ? [
                  {
                    label: L({
                      en: `Open Personal Folder #${user.personalFolderId}`,
                      ko: `개인 폴더 열기 #${user.personalFolderId}`,
                      th: `เปิดโฟลเดอร์ส่วนตัว #${user.personalFolderId}`,
                    }),
                    path: `/folders/${user.personalFolderId}`,
                    variant: 'secondary' as const,
                  },
                ]
              : []),
          ],
          buildWalkthrough: (assets, user) => [
            {
              title: L({ en: 'Create Your Personal Board', ko: '개인 보드 생성하기', th: 'สร้างบอร์ดส่วนตัวของคุณ' }),
              body: L({
                en: 'Click "Open Boards Directory" above, then click "+ Create Board". Name it "My Daily Analytics Hub" and add a short description.',
                ko: '위 "보드 목록 열기"를 클릭한 뒤 "+ Create Board"를 누르세요. 이름은 "나의 데일리 분석 허브" 등으로 지정하고 간단한 설명을 입력하세요.',
                th: 'คลิก "เปิดหน้าบอร์ดทั้งหมด" ด้านบน แล้วกด "+ Create Board" ตั้งชื่อว่า "My Daily Analytics Hub" พร้อมคำอธิบายสั้นๆ',
              }),
            },
            {
              title: L({ en: 'Add a Section & Pin Your Dashboard', ko: '섹션 추가 및 대시보드 고정', th: 'เพิ่มหมวดหมู่และปักหมุดแดชบอร์ด' }),
              body: L({
                en: `Inside your new Board, add a section called "Key Dashboards" and pin "${assets.dashboardTitle}"${assets.dashboardId ? ` (#${assets.dashboardId})` : ''} using "+ Add Content".`,
                ko: `새 보드 안에 "주요 대시보드" 섹션을 만들고 "+ Add Content"를 눌러 "${assets.dashboardTitle}"${assets.dashboardId ? ` (#${assets.dashboardId})` : ''} 대시보드를 고정하세요.`,
                th: `ภายในบอร์ดใหม่ ให้สร้างส่วนชื่อ "Key Dashboards" แล้วกด "+ Add Content" เพื่อปักหมุด "${assets.dashboardTitle}"${assets.dashboardId ? ` (#${assets.dashboardId})` : ''}`,
              }),
            },
            {
              title: L({
                en: 'Save a Filtered Shortcut or Look',
                ko: '필터링된 링크 또는 Look 저장하기',
                th: 'บันทึกลิงก์ที่กรองแล้วหรือบันทึกเป็น Look',
              }),
              body: L({
                en: `Open "${assets.dashboardTitle}", apply filters relevant to your team, and add the filtered URL as a Board Link—or click "Explore from Here" on a tile and save a filtered Look to Personal Folder #${user.personalFolderId}.`,
                ko: `"${assets.dashboardTitle}"에서 자주 쓰는 필터를 적용한 뒤 해당 URL을 보드 링크로 추가하거나, 타일의 "여기서 탐색"으로 들어가 개인 폴더(#${user.personalFolderId})에 Look으로 저장하세요.`,
                th: `เปิด "${assets.dashboardTitle}" ตั้งค่าฟิลเตอร์ที่ใช้ประจำ แล้วเพิ่ม URL ลงในบอร์ด หรือคลิก "Explore from Here" เพื่อบันทึกเป็น Look ในโฟลเดอร์ส่วนตัว #${user.personalFolderId}`,
              }),
              tip: L({
                en: 'Click "Verify via Looker API" below to automatically detect your new Board!',
                ko: '작업 후 아래 "Looker API로 자동 검증" 버튼을 누르면 새 보드가 즉시 확인됩니다!',
                th: 'เมื่อเสร็จแล้ว คลิก "ตรวจสอบผ่าน Looker API" ด้านล่างเพื่อยืนยันผลอัตโนมัติ!',
              }),
            },
          ],
        },
        {
          id: 'explorer-2',
          trackId: 'explorer',
          shortLabel: 'PART 2',
          sidebarTitle: L({
            en: "Part 2: Looker's Explore Interface & Insight Building",
            ko: 'Part 2: Looker Explore 인터페이스 & 첫 Look 만들기',
            th: 'Part 2: อินเทอร์เฟซ Explore และการสร้าง Look แรกของคุณ',
          }),
          title: L({
            en: "Looker's Explore Interface & Building a Governed Look",
            ko: 'Looker Explore에서 직접 분석하고 검증된 Look 저장하기',
            th: 'ใช้งาน Looker Explore และบันทึก Look ที่ได้มาตรฐาน',
          }),
          durationMins: 15,
          points: 25,
          summary: L({
            en: 'Step into your live Explore interface to pick dimensions and measures, apply filters, inspect generated SQL, style a visualization, and save your first Look.',
            ko: '실제 Explore 화면에서 Dimension과 Measure를 선택하고, 필터 적용 및 자동 생성된 SQL을 확인한 뒤 시각화 차트를 개인 폴더에 Look으로 저장합니다.',
            th: 'เปิดหน้า Explore จริง เลือก Dimension และ Measure ตั้งฟิลเตอร์ ตรวจสอบ SQL ที่ระบบสร้างให้อัตโนมัติ ปรับแต่งกราฟ และบันทึกเป็น Look แรกของคุณ',
          }),
          goalHeading: L({
            en: 'Self-Service Exploration Backed by Trusted Metrics',
            ko: '검증된 지표 위에서 자유롭게 셀프서비스 데이터 탐색하기',
            th: 'วิเคราะห์ข้อมูลด้วยตนเองอย่างมั่นใจบนตัวชี้วัดมาตรฐาน',
          }),
          goalBody: L({
            en: 'Every field in the left Explore field picker is defined in LookML—so you can slice and dice freely without worrying about wrong JOINs or inconsistent KPI formulas.',
            ko: '좌측 필드 피커의 모든 항목은 LookML로 정의되어 있어, SQL 조인 오류나 지표 계산 불일치 걱정 없이 클릭만으로 안전하게 데이터를 탐색할 수 있습니다.',
            th: 'ทุกฟิลด์ในแถบด้านซ้ายถูกนิยามไว้ใน LookML อย่างเป็นมาตรฐาน ทำให้คุณเลือกดูข้อมูลได้อิสระโดยไม่ต้องกังวลเรื่องการเขียน JOIN ผิดหรือสูตร KPI ไม่ตรงกัน',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Exploring Data in Looker (Complete Guide)',
                ko: 'Looker Explore 데이터 탐색 공식 가이드',
                th: 'คู่มือการสำรวจข้อมูลใน Looker Explore',
              }),
              url: 'https://cloud.google.com/looker/docs/exploring-data',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Creating Visualizations & Saving Looks',
                ko: '시각화 구성 및 Look 저장하기',
                th: 'การสร้างกราฟและการบันทึก Look',
              }),
              url: 'https://cloud.google.com/looker/docs/creating-visualizations',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Self-Service Layer Walkthrough (Explore Menu)',
                ko: 'Looker 셀프서비스 Explore 인터페이스 둘러보기',
                th: 'วิดีโอแนะนำหน้า Explore ใน Looker',
              }),
              url: 'https://www.youtube.com/watch?v=Kd1Hv6Gtci0',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Custom Fields in Looker Explore',
                ko: 'Explore 커스텀 필드(Custom Fields) 활용하기',
                th: 'การใช้งาน Custom Fields ใน Looker',
              }),
              url: 'https://www.youtube.com/watch?v=VMWmy9MzFCk',
              source: '@emea-looker-ce',
            },
            {
              kind: 'course',
              title: L({
                en: 'Analyze and Visualize Looker Data (Cloud Skills Boost)',
                ko: 'Looker 데이터 분석 및 시각화 실습 과정 (Cloud Skills Boost)',
                th: 'หลักสูตรวิเคราะห์และสร้างภาพข้อมูลด้วย Looker (Cloud Skills Boost)',
              }),
              url: 'https://www.cloudskillsboost.google/course_templates/332',
              source: 'Google Cloud Skills Boost',
            },
          ],
          verificationRule: 'personal_folder_has_look',
          verificationHint: L({
            en: 'Sync Status checks your Personal Folder via the Looker API to confirm at least 1 saved Look exists.',
            ko: 'Looker API로 개인 폴더에 저장된 Look이 1개 이상 있는지 자동 확인합니다.',
            th: 'ระบบจะตรวจสอบโฟลเดอร์ส่วนตัวผ่าน Looker API เพื่อยืนยันว่ามี Look ที่บันทึกไว้อย่างน้อย 1 รายการ',
          }),
          buildActions: (assets, user) => [
            {
              label: L({
                en: `Open Explore: ${assets.exploreLabel}`,
                ko: `Explore 열기: ${assets.exploreLabel}`,
                th: `เปิด Explore: ${assets.exploreLabel}`,
              }),
              path: `/explore/${assets.modelName}/${assets.exploreName}`,
              variant: 'primary',
            },
            ...(user.personalFolderId
              ? [
                  {
                    label: L({
                      en: `Open Personal Folder #${user.personalFolderId}`,
                      ko: `개인 폴더 열기 #${user.personalFolderId}`,
                      th: `เปิดโฟลเดอร์ส่วนตัว #${user.personalFolderId}`,
                    }),
                    path: `/folders/${user.personalFolderId}`,
                    variant: 'secondary' as const,
                  },
                ]
              : []),
          ],
          buildWalkthrough: (assets, user) => {
            const dim1 = uiFieldLabel(assets, 'dim', 0, `${assets.baseView}.created_month`);
            const dim2 = uiFieldLabel(assets, 'dim', 1, `${assets.baseView}.category`);
            const meas1 = uiFieldLabel(assets, 'meas', 0, `${assets.baseView}.count`);
            return [
              {
                title: L({
                  en: `Launch the "${assets.exploreLabel}" Explore`,
                  ko: `"${assets.exploreLabel}" Explore 실행하기`,
                  th: `เปิดหน้า Explore "${assets.exploreLabel}"`,
                }),
                body: L({
                  en: `Click "Open Explore: ${assets.exploreLabel}" above (/explore/${assets.modelName}/${assets.exploreName}). Notice Dimensions (attributes to group by) vs. orange Measures (aggregations like counts & sums).`,
                  ko: `위 "Explore 열기: ${assets.exploreLabel}" 버튼을 클릭하세요 (/explore/${assets.modelName}/${assets.exploreName}). 좌측 필드 피커에서 그룹화 기준인 Dimension(어두운 색)과 집계 지표인 Measure(주황색)의 차이를 확인하세요.`,
                  th: `คลิก "เปิด Explore: ${assets.exploreLabel}" ด้านบน (/explore/${assets.modelName}/${assets.exploreName}) สังเกตความต่างระหว่าง Dimension (กลุ่มข้อมูล) และ Measure (ตัวชี้วัดสีส้ม)`,
                }),
              },
              {
                title: L({
                  en: 'Select Live Dimensions & Measures',
                  ko: '실제 Dimension과 Measure 선택 후 실행',
                  th: 'เลือก Dimension และ Measure จริงแล้วกด Run',
                }),
                body: L({
                  en: `Select "${dim1}" (or "${dim2}") along with "${meas1}", then click "Run" in the top right to execute a live query against your warehouse.`,
                  ko: `필드 피커에서 "${dim1}"(또는 "${dim2}")과 "${meas1}"을 선택한 뒤 우측 상단 "Run" 버튼을 눌러 실시간 쿼리를 실행하세요.`,
                  th: `เลือก "${dim1}" (หรือ "${dim2}") คู่กับ "${meas1}" แล้วคลิกปุ่ม "Run" มุมขวาบนเพื่อรันคิวรีสดจากฐานข้อมูล`,
                }),
              },
              {
                title: L({
                  en: 'Inspect Generated SQL & Apply a Filter',
                  ko: '자동 생성된 SQL 확인 및 필터 추가',
                  th: 'ตรวจสอบ SQL ที่สร้างอัตโนมัติและเพิ่มฟิลเตอร์',
                }),
                body: L({
                  en: `Expand the "Data" bar and click the "SQL" tab to inspect the exact SQL Looker generated. Hover over "${dim2}" and click the Filter icon to narrow results.`,
                  ko: `"Data" 영역의 "SQL" 탭을 클릭해 Looker가 자동 작성한 SQL을 확인해 보세요. 그다음 "${dim2}" 위에 마우스를 올려 필터 아이콘을 클릭해 원하는 조건만 필터링해 보세요.`,
                  th: `เปิดแถบ "Data" แล้วคลิกแท็บ "SQL" เพื่อดูคำสั่ง SQL ที่ Looker สร้างให้ จากนั้นวางเมาส์ที่ "${dim2}" แล้วกดไอคอนฟิลเตอร์เพื่อกรองข้อมูล`,
                }),
              },
              {
                title: L({
                  en: 'Pivot a Dimension & Add a Table Calculation (or Custom Field)',
                  ko: 'Dimension 피벗(Pivot) 및 Table Calculation / Custom Field 추가',
                  th: 'ทำ Pivot Dimension และเพิ่ม Table Calculation / Custom Field',
                }),
                body: L({
                  en: `Hover over "${dim2}" in the field picker and click the Pivot icon (columns) to break "${meas1}" across columns. Then click "Add calculation" in the Data bar to create a quick "% of Total" formula (e.g., \`\${field} / sum(\${field})\`) — or use "+ Add" under Custom Fields to build ad-hoc metrics without waiting on a LookML developer.`,
                  ko: `필드 피커에서 "${dim2}" 위에 마우스를 올려 피벗(Pivot) 아이콘을 클릭해 "${meas1}"을 열(Column) 기준으로 펼쳐보세요. 그다음 Data 바의 "Add calculation"으로 비중(% of Total) 같은 즉석 계산을 만들거나, 좌측 Custom Fields("+ Add")로 LookML 수정 없이도 임시 지표를 추가해 볼 수 있습니다.`,
                  th: `วางเมาส์บน "${dim2}" แล้วกดไอคอน Pivot เพื่อแยกคอลัมน์ จากนั้นคลิก "Add calculation" ในแถบ Data เพื่อสร้างสูตรคำนวณอย่างรวดเร็ว (เช่น % of Total) หรือใช้ "+ Add" ใน Custom Fields เพื่อสร้างฟิลด์วิเคราะห์เฉพาะกิจได้ทันที`,
                }),
              },
              {
                title: L({
                  en: 'Style Visualization & Save as a Look',
                  ko: '시각화 설정 후 개인 폴더에 Look으로 저장',
                  th: 'ปรับแต่งกราฟและบันทึกเป็น Look ในโฟลเดอร์ส่วนตัว',
                }),
                body: L({
                  en: `Open the "Visualization" panel, choose a Column, Line, or Bar chart, then click Gear -> "Save" -> "As a Look" into Personal Folder #${user.personalFolderId}.`,
                  ko: `"Visualization" 패널을 펼쳐 막대/선 차트를 선택하고, 우측 상단 톱니바퀴(⚙) → "Save" → "As a Look"을 눌러 개인 폴더(#${user.personalFolderId})에 저장하세요.`,
                  th: `เปิดแผง "Visualization" เลือกกราฟแท่งหรือกราฟเส้น จากนั้นคลิกไอคอนฟันเฟือง → "Save" → "As a Look" ลงในโฟลเดอร์ส่วนตัว #${user.personalFolderId}`,
                }),
              },
            ];
          },
        },
        {
          id: 'explorer-3',
          trackId: 'explorer',
          shortLabel: 'PART 3',
          sidebarTitle: L({
            en: 'Part 3: Building & Customizing a Dashboard From Scratch',
            ko: 'Part 3: 처음부터 나만의 대시보드 만들기',
            th: 'Part 3: สร้างและปรับแต่งแดชบอร์ดตั้งแต่เริ่มต้น',
          }),
          title: L({
            en: 'Building & Customizing a Dashboard From Scratch',
            ko: '개인 폴더에 다중 타일 인터랙티브 대시보드 직접 제작하기',
            th: 'สร้างแดชบอร์ดหลายกราฟพร้อมฟิลเตอร์ในโฟลเดอร์ส่วนตัว',
          }),
          durationMins: 14,
          points: 20,
          summary: L({
            en: 'Combine KPI single-value cards, trend/breakdown charts, and shared interactive dashboard filters into an executive-ready Dashboard inside your Personal Folder.',
            ko: 'KPI 단일 값 카드, 추이/분포 차트, 공유 대시보드 필터를 조합해 실무에 바로 쓸 수 있는 대시보드를 개인 폴더에 직접 구축합니다.',
            th: 'ผสมผสานการ์ด KPI กราฟแนวโน้ม กราฟเปรียบเทียบ และฟิลเตอร์ร่วม เพื่อสร้างแดชบอร์ดระดับผู้บริหารในโฟลเดอร์ส่วนตัวของคุณ',
          }),
          goalHeading: L({
            en: 'Tell a Cohesive Story with Multi-Tile Dashboards',
            ko: '여러 타일과 필터로 스토리텔링 대시보드 완성하기',
            th: 'เล่าเรื่องด้วยข้อมูลผ่านแดชบอร์ดหลายกราฟที่เชื่อมโยงกัน',
          }),
          goalBody: L({
            en: 'A strong dashboard pairs top-row KPI summary cards with trend and breakdown charts—all wired to shared filters so stakeholders can slice the entire view in one click.',
            ko: '좋은 대시보드는 상단 핵심 KPI 요약 카드와 하단 추이·세부 분석 차트를 배치하고, 하나의 공통 필터로 모든 타일이 동시에 반응하도록 연결합니다.',
            th: 'แดชบอร์ดที่ดีจะวางการ์ด KPI สำคัญไว้ด้านบนคู่กับกราฟแนวโน้มและรายละเอียดด้านล่าง โดยเชื่อมทุกกราฟเข้ากับฟิลเตอร์ร่วม',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Creating User-Defined Dashboards',
                ko: '사용자 정의 대시보드 생성 가이드',
                th: 'การสร้างแดชบอร์ดใน Looker',
              }),
              url: 'https://cloud.google.com/looker/docs/creating-user-defined-dashboards',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Adding & Editing Dashboard Filters',
                ko: '대시보드 필터 추가 및 타일 연결 방법',
                th: 'การเพิ่มและเชื่อมต่อฟิลเตอร์แดชบอร์ด',
              }),
              url: 'https://cloud.google.com/looker/docs/adding-and-editing-user-defined-dashboard-filters',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Creating Dashboards in Looker',
                ko: 'Looker 대시보드 만들기 실습 영상',
                th: 'วิดีโอสอนการสร้างแดชบอร์ดใน Looker',
              }),
              url: 'https://youtu.be/AJOe4MZqi0g',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Tabbed Dashboards',
                ko: 'Looker 탭 대시보드(Tabbed Dashboards) 구성하기',
                th: 'การสร้าง Tabbed Dashboards ใน Looker',
              }),
              url: 'https://youtu.be/Y799u2FWyCc',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'LookML vs. User-Defined Dashboards',
                ko: 'LookML 대시보드 vs 사용자 정의 대시보드 비교',
                th: 'เปรียบเทียบ LookML Dashboard และ User-Defined Dashboard',
              }),
              url: 'https://www.youtube.com/watch?v=aT3Nw9lqPoE',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'personal_folder_has_dashboard',
          verificationHint: L({
            en: 'Sync Status checks your Personal Folder via the Looker API to confirm at least 1 Dashboard exists.',
            ko: 'Looker API로 개인 폴더에 새 대시보드가 1개 이상 있는지 자동 확인합니다.',
            th: 'ระบบจะตรวจสอบโฟลเดอร์ส่วนตัวผ่าน Looker API ว่ามีแดชบอร์ดอย่างน้อย 1 รายการ',
          }),
          buildActions: (assets, user) => [
            ...(user.personalFolderId
              ? [
                  {
                    label: L({
                      en: `Open Personal Folder #${user.personalFolderId}`,
                      ko: `개인 폴더 열기 #${user.personalFolderId}`,
                      th: `เปิดโฟลเดอร์ส่วนตัว #${user.personalFolderId}`,
                    }),
                    path: `/folders/${user.personalFolderId}`,
                    variant: 'primary' as const,
                  },
                ]
              : []),
            {
              label: L({
                en: `Explore: ${assets.exploreLabel}`,
                ko: `Explore 열기: ${assets.exploreLabel}`,
                th: `เปิด Explore: ${assets.exploreLabel}`,
              }),
              path: `/explore/${assets.modelName}/${assets.exploreName}`,
              variant: 'secondary',
            },
          ],
          buildWalkthrough: (assets, user) => {
            const meas1 = uiFieldLabel(assets, 'meas', 0, `${assets.baseView}.count`);
            const dim1 = uiFieldLabel(assets, 'dim', 0, `${assets.baseView}.created_month`);
            const dim2 = uiFieldLabel(assets, 'dim', 1, `${assets.baseView}.category`);
            return [
              {
                title: L({
                  en: 'Create a New Dashboard in Your Personal Folder',
                  ko: '개인 폴더에서 새 대시보드 생성',
                  th: 'สร้างแดชบอร์ดใหม่ในโฟลเดอร์ส่วนตัว',
                }),
                body: L({
                  en: `Open Personal Folder #${user.personalFolderId}, click "+ New" -> "Dashboard", and name it "${assets.exploreLabel} — Executive View".`,
                  ko: `개인 폴더(#${user.personalFolderId})에서 "+ New" → "Dashboard"를 누르고 이름을 "${assets.exploreLabel} — Executive View"로 지정하세요.`,
                  th: `เปิดโฟลเดอร์ส่วนตัว #${user.personalFolderId} คลิก "+ New" → "Dashboard" แล้วตั้งชื่อว่า "${assets.exploreLabel} — Executive View"`,
                }),
              },
              {
                title: L({
                  en: 'Add a Top-Row Single Value KPI Tile',
                  ko: '상단 Single Value KPI 카드 타일 추가',
                  th: 'เพิ่มการ์ด KPI แบบ Single Value ด้านบน',
                }),
                body: L({
                  en: `Click "Add Tile" -> "Visualization", pick "${assets.exploreLabel}", select "${meas1}" with no dimensions, choose Single Value visualization, and save.`,
                  ko: `"Add Tile" → "Visualization"에서 "${assets.exploreLabel}"을 고르고 Dimension 없이 "${meas1}"만 선택한 뒤 Single Value 차트로 저장하세요.`,
                  th: `คลิก "Add Tile" → "Visualization" เลือก "${assets.exploreLabel}" เลือกเฉพาะ "${meas1}" โดยไม่ใส่ Dimension แล้วเลือกกราฟแบบ Single Value`,
                }),
              },
              {
                title: L({
                  en: 'Add Trend & Breakdown Tiles + Dashboard Filter',
                  ko: '추이/분포 차트 타일 및 공통 필터 연결 후 저장',
                  th: 'เพิ่มกราฟแนวโน้ม/เปรียบเทียบ และเชื่อมต่อฟิลเตอร์ร่วม',
                }),
                body: L({
                  en: `Add a Line chart ("${dim1}" vs "${meas1}") and a Bar chart ("${dim2}" vs "${meas1}"). Then click "Filters" -> "Add Filter" on "${dim2}", wire it to all tiles under "Tiles to Update", and click "Save".`,
                  ko: `"${dim1}" 기준 선 차트와 "${dim2}" 기준 막대 차트를 추가하세요. 그다음 "Filters" → "Add Filter"에서 "${dim2}" 필터를 추가해 모든 타일에 연결하고 "Save"를 누르세요.`,
                  th: `เพิ่มกราฟเส้น ("${dim1}" กับ "${meas1}") และกราฟแท่ง ("${dim2}" กับ "${meas1}") จากนั้นคลิก "Filters" → "Add Filter" สำหรับ "${dim2}" เชื่อมไปยังทุกกราฟแล้วกด "Save"`,
                }),
              },
            ];
          },
        },
        {
          id: 'explorer-4',
          trackId: 'explorer',
          shortLabel: 'PART 4',
          sidebarTitle: L({
            en: 'Part 4: Conversational Analytics, Alerts & Scheduling',
            ko: 'Part 4: Conversational Analytics, 알림 & 정기 배포',
            th: 'Part 4: Conversational Analytics การแจ้งเตือน และการตั้งเวลาส่ง',
          }),
          title: L({
            en: 'Conversational Analytics, Alerts & Operationalizing Insights',
            ko: '자연어 AI 질의(Conversational Analytics), 알림 및 리포트 자동화',
            th: 'ถามข้อมูลด้วย AI (Conversational Analytics), Alert และส่งรายงานอัตโนมัติ',
          }),
          durationMins: 10,
          points: 15,
          summary: L({
            en: 'Ask natural-language questions grounded in your governed Explore using Conversational Analytics, and configure an automated Alert or Scheduled Delivery.',
            ko: 'LookML 시맨틱 레이어에 기반한 Conversational Analytics로 자연어 질문을 던지고, 임계값 알림과 정기 리포트 발송을 설정합니다.',
            th: 'ตั้งคำถามด้วยภาษาธรรมชาติผ่าน Conversational Analytics ที่อ้างอิงจาก Explore มาตรฐาน พร้อมตั้งค่า Alert และการส่งรายงานตามรอบเวลา',
          }),
          goalHeading: L({
            en: 'Move from Passive Reporting to Proactive, AI-Assisted Decisions',
            ko: '수동 리포트 조회에서 능동적인 AI 기반 의사결정으로',
            th: 'ยกระดับจากการเปิดดูรายงานสู่การตัดสินใจเชิงรุกด้วย AI',
          }),
          goalBody: L({
            en: 'Because Looker grounds Conversational Analytics in your LookML semantic layer, AI answers use the exact same certified metric definitions as your dashboards—eliminating inconsistent SQL formulas.',
            ko: 'Looker의 Conversational Analytics는 LookML 시맨틱 레이어를 그대로 참조하므로, AI가 생성하는 답변도 공식 대시보드와 100% 동일한 지표 정의를 따릅니다.',
            th: 'เพราะ Conversational Analytics อ้างอิงจาก LookML Semantic Layer โดยตรง คำตอบจาก AI จึงใช้สูตรตัวชี้วัดเดียวกับแดชบอร์ดมาตรฐาน 100%',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Conversational Analytics in Looker',
                ko: 'Looker Conversational Analytics 공식 문서',
                th: 'การใช้งาน Conversational Analytics ใน Looker',
              }),
              url: 'https://cloud.google.com/looker/docs/conversational-analytics',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Creating Alerts & Scheduling Deliveries',
                ko: '알림(Alert) 및 정기 리포트 스케줄링 가이드',
                th: 'การสร้าง Alert และการตั้งเวลาส่งรายงาน',
              }),
              url: 'https://cloud.google.com/looker/docs/creating-alerts',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Getting Started With Conversational Analytics',
                ko: 'Conversational Analytics 시작하기',
                th: 'เริ่มต้นใช้งาน Conversational Analytics',
              }),
              url: 'https://youtu.be/1Bb1OzNzowc',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Create & Manage Conversational Analytics Agents',
                ko: 'Conversational Analytics 에이전트 생성 및 관리',
                th: 'การสร้างและจัดการ Conversational Analytics Agents',
              }),
              url: 'https://youtu.be/6nEoZ1plamc',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Conversational Analytics Agentic Workflows',
                ko: 'Looker Conversational Analytics 에이전트 워크플로우',
                th: 'วิดีโอ Looker Conversational Analytics Agentic Workflows',
              }),
              url: 'https://www.youtube.com/watch?v=gljrhdm_Jto',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Dashboard Agents',
                ko: 'Looker 대시보드 에이전트 소개',
                th: 'วิดีโอแนะนำ Looker Dashboard Agents',
              }),
              url: 'https://www.youtube.com/watch?v=mmlFWmdslUA',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'manual_only',
          verificationHint: L({
            en: 'Complete the AI exploration & scheduling walkthrough, then mark this final part complete to reach 100/100 pts!',
            ko: 'AI 질의 및 알림/스케줄 실습을 마친 뒤 아래 완료 버튼을 눌러 100/100점을 달성하세요!',
            th: 'ทำตามขั้นตอน AI และการตั้งเวลาส่งให้ครบ แล้วกดทำเครื่องหมายเสร็จสิ้นเพื่อรับคะแนนเต็ม 100/100!',
          }),
          buildActions: (assets, user) => [
            {
              label: L({
                en: 'Open Conversational Analytics',
                ko: 'Conversational Analytics 열기',
                th: 'เปิด Conversational Analytics',
              }),
              path: '/conversations',
              variant: 'primary',
            },
            ...(assets.dashboardId
              ? [
                  {
                    label: L({
                      en: `Open Dashboard: ${assets.dashboardTitle}`,
                      ko: `대시보드 열기: ${assets.dashboardTitle}`,
                      th: `เปิดแดชบอร์ด: ${assets.dashboardTitle}`,
                    }),
                    path: `/dashboards/${assets.dashboardId}`,
                    variant: 'secondary' as const,
                  },
                ]
              : []),
            ...(user.personalFolderId
              ? [
                  {
                    label: L({
                      en: `Open Personal Folder #${user.personalFolderId}`,
                      ko: `개인 폴더 열기 #${user.personalFolderId}`,
                      th: `เปิดโฟลเดอร์ส่วนตัว #${user.personalFolderId}`,
                    }),
                    path: `/folders/${user.personalFolderId}`,
                    variant: 'secondary' as const,
                  },
                ]
              : []),
          ],
          buildWalkthrough: (assets) => {
            const meas1 = uiFieldLabel(assets, 'meas', 0, `${assets.baseView}.count`);
            const dim2 = uiFieldLabel(assets, 'dim', 1, `${assets.baseView}.category`);
            return [
              {
                title: L({
                  en: 'Ask a Grounded Question in Conversational Analytics',
                  ko: 'Conversational Analytics에서 내 Explore 기반 자연어 질문하기',
                  th: 'ตั้งคำถามด้วยภาษาธรรมชาติใน Conversational Analytics',
                }),
                body: L({
                  en: `Click "Open Conversational Analytics" (/conversations) above, choose "${assets.exploreLabel}" as your data source (or Data Agent), and ask: "Show me top 5 ${dim2} by ${meas1} over the last 90 days".`,
                  ko: `위 "Conversational Analytics 열기"(/conversations) 버튼을 클릭하고 데이터 소스(또는 Data Agent)로 "${assets.exploreLabel}"을 선택한 뒤 "최근 90일간 ${meas1} 기준 상위 5개 ${dim2}를 보여줘"라고 질문해 보세요.`,
                  th: `คลิก "เปิด Conversational Analytics" (/conversations) ด้านบน เลือก "${assets.exploreLabel}" เป็นแหล่งข้อมูล แล้วถามว่า "Show me top 5 ${dim2} by ${meas1} over the last 90 days"`,
                }),
              },
              {
                title: L({
                  en: 'Summarize & Q&A with Dashboard Agents',
                  ko: '대시보드 에이전트(Dashboard Agents)로 요약 및 후속 질문하기',
                  th: 'สรุปผลและถามต่อยอดด้วย Dashboard Agents',
                }),
                body: L({
                  en: assets.dashboardId
                    ? `Click "Open Dashboard: ${assets.dashboardTitle}" above (opens in Split-Screen!) and open the Dashboard Agent / AI summary panel if enabled on your instance to summarize trends across all tiles and ask follow-up questions in context.`
                    : 'Open a Dashboard from your Personal Folder and try the Dashboard Agent / AI summary panel (if enabled) to summarize key trends across tiles.',
                  ko: assets.dashboardId
                    ? `위 "대시보드 열기: ${assets.dashboardTitle}" 버튼을 눌러(Split-Screen으로 바로 열립니다!) 대시보드 에이전트(AI 요약) 패널을 열고, 여러 타일의 핵심 트렌드 요약과 맥락 기반 후속 질문을 테스트해 보세요.`
                    : '개인 폴더의 대시보드를 열고 대시보드 에이전트(AI 요약) 기능으로 타일 전반의 핵심 트렌드를 요약해 보세요.',
                  th: assets.dashboardId
                    ? `คลิก "เปิดแดชบอร์ด: ${assets.dashboardTitle}" ด้านบน (เปิดแบบแบ่งหน้าจอทันที) แล้วลองใช้แผง Dashboard Agent เพื่อสรุปแนวโน้มสำคัญและถามคำถามต่อยอดจากกราฟทั้งหมด`
                    : 'เปิดแดชบอร์ดจากโฟลเดอร์ส่วนตัวแล้วลองใช้ฟีเจอร์ Dashboard Agent เพื่อสรุปอินไซต์สำคัญ',
                }),
              },
              {
                title: L({
                  en: 'Configure a Schedule or Threshold Alert',
                  ko: '정기 리포트 스케줄 또는 임계값 알림(Alert) 설정',
                  th: 'ตั้งค่าตารางส่งรายงานหรือการแจ้งเตือนตามเกณฑ์ (Alert)',
                }),
                body: L({
                  en: 'On your Part 3 Dashboard (in Personal Folder) or Reference Dashboard, open the three-dot menu -> "Schedule delivery" for recurring emails/Slack digests, or click the bell icon on any KPI tile to create a threshold Alert.',
                  ko: 'Part 3에서 만든 대시보드(개인 폴더) 또는 참고 대시보드에서 우측 상단 메뉴(⋮) → "Schedule delivery"로 정기 발송을 예약하거나, KPI 타일의 종(🔔) 아이콘을 눌러 임계값 알림을 설정해 보세요.',
                  th: 'บนแดชบอร์ดจาก Part 3 (ในโฟลเดอร์ส่วนตัว) หรือแดชบอร์ดอ้างอิง คลิกเมนูจุดสามจุด → "Schedule delivery" เพื่อตั้งเวลาส่งอัตโนมัติ หรือกดไอคอนกระดิ่งบนการ์ด KPI เพื่อสร้าง Alert',
                }),
              },
            ];
          },
        },
      ],
    },
    {
      id: 'developer',
      badgeLabel: L({
        en: 'LookML Developers & Builders',
        ko: 'LookML 개발자 & 모델러',
        th: 'นักพัฒนา LookML และผู้สร้างโมเดล',
      }),
      sectionLabel: L({
        en: 'LOOKML DEVELOPERS',
        ko: 'LOOKML 개발자 트랙',
        th: 'สายนักพัฒนา LOOKML',
      }),
      durationLabel: L({ en: '100 mins', ko: '100분', th: '100 นาที' }),
      audienceLabel: L({
        en: 'Analytics Engineers, BI Developers & Data Engineers',
        ko: '애널리틱스 엔지니어, BI 개발자 및 데이터 엔지니어',
        th: 'Analytics Engineer, นักพัฒนา BI และ Data Engineer',
      }),
      title: L({
        en: 'LookML Developers: From DB Setup to Production Semantic Models',
        ko: 'LookML 개발자: DB 연결부터 프로덕션 시맨틱 모델 배포까지',
        th: 'นักพัฒนา LookML: ตั้งแต่เชื่อมต่อ DB จนถึงการ Deploy สู่ Production',
      }),
      subtitle: L({
        en: 'End-to-End Self-Paced Track · DB Setup, Dev Mode & Git, Views & PKs, Governed Measures, Joins & RLS, BQ Cost/Speed Optimization & CI/CD',
        ko: '처음부터 끝까지 셀프 실습 · DB 연결, Dev Mode & Git, View & PK, 거버넌스 지표, Join & RLS, BigQuery 비용·성능 최적화 & 배포',
        th: 'แทร็กปฏิบัติจริงครบวงจร · เชื่อมต่อ DB, Dev Mode & Git, View & PK, ตัวชี้วัด, Join & RLS, ปรับแต่งต้นทุน/ความเร็ว BQ และ Deploy',
      }),
      description: L({
        en: 'Build a production-grade LookML semantic layer on your own Looker instance—even starting from a brand-new empty instance with zero existing projects.',
        ko: '아무 프로젝트도 없는 신규 인스턴스에서도 시작할 수 있도록 DB 연결·첫 LookML 프로젝트 자동 생성부터 View/Measure/Join 모델링과 프로덕션 검증까지 완벽히 안내합니다.',
        th: 'สร้าง Semantic Layer ด้วย LookML ระดับ Production บนอินสแตนซ์ของคุณเอง เริ่มได้ตั้งแต่อินสแตนซ์ใหม่ที่ยังไม่มีโปรเจกต์ใดๆ จนถึงการ Deploy จริง',
      }),
      totalPoints: 100,
      accentColor: 'indigo',
      parts: [
        {
          id: 'dev-0',
          trackId: 'developer',
          shortLabel: 'PART 0',
          sidebarTitle: L({
            en: 'Part 0: Connect Database & Generate Your First LookML Project',
            ko: 'Part 0: DB 연결 및 첫 LookML 프로젝트 자동 생성 (신규 인스턴스)',
            th: 'Part 0: เชื่อมต่อฐานข้อมูลและสร้างโปรเจกต์ LookML แรก (สำหรับอินสแตนซ์ใหม่)',
          }),
          title: L({
            en: 'Connect Database & Generate Your First LookML Project',
            ko: 'DB Connection 연결 및 첫 LookML 프로젝트/View 자동 생성',
            th: 'เชื่อมต่อฐานข้อมูลและสร้างโปรเจกต์ LookML แรกอัตโนมัติ',
          }),
          durationMins: 10,
          points: 10,
          summary: L({
            en: 'Starting from a fresh Looker instance? Connect your BigQuery or cloud SQL warehouse, create a new LookML project, and auto-generate starter View and Model files from your tables. Already have a project? Verify in one click and move straight to Part 1!',
            ko: '신규 Looker 인스턴스에서 시작하시나요? BigQuery 등 클라우드 DB를 연결하고 새 LookML 프로젝트를 만들어 테이블에서 View/Model 파일을 자동 생성합니다. 이미 프로젝트가 있다면 자동 검증으로 바로 15점을 받고 Part 1로 넘어가세요!',
            th: 'เริ่มจากอินสแตนซ์ Looker ใหม่ใช่ไหม? เชื่อมต่อ BigQuery หรือฐานข้อมูลคลาวด์ สร้างโปรเจกต์ LookML ใหม่ และให้ระบบสร้างไฟล์ View/Model เริ่มต้นจากตารางของคุณอัตโนมัติ (หากมีโปรเจกต์อยู่แล้ว กดยืนยันเพื่อรับ 15 คะแนนแล้วไป Part 1 ได้เลย)',
          }),
          goalHeading: L({
            en: 'Day-0 Bootstrap: Zero to Live LookML Project in Under 10 Minutes',
            ko: 'Day-0 부트스트랩: 10분 만에 DB 연결부터 첫 LookML 프로젝트까지',
            th: 'เริ่มต้นจากศูนย์สู่โปรเจกต์ LookML จริงภายใน 10 นาที',
          }),
          goalBody: L({
            en: 'Looker’s built-in "Generate Model from Database Schema" wizard inspects your warehouse tables and writes starter `.view.lkml` and `.model.lkml` files for you automatically—no manual boilerplate required.',
            ko: 'Looker의 "Generate Model from Database Schema" 마법사를 사용하면 웨어하우스 테이블 스키마를 읽어 기본 `.view.lkml`과 `.model.lkml` 파일을 자동으로 생성해 줍니다.',
            th: 'วิซาร์ด "Generate Model from Database Schema" ของ Looker จะอ่านสกีมาตารางในคลังข้อมูลและสร้างไฟล์ `.view.lkml` และ `.model.lkml` เริ่มต้นให้คุณโดยอัตโนมัติ',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Connecting Looker to Google BigQuery',
                ko: 'Looker와 Google BigQuery 연결 가이드',
                th: 'การเชื่อมต่อ Looker เข้ากับ Google BigQuery',
              }),
              url: 'https://cloud.google.com/looker/docs/db-config-google-bigquery',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Creating a New LookML Project & Generating Views',
                ko: '새 LookML 프로젝트 생성 및 View 자동 생성',
                th: 'การสร้างโปรเจกต์ LookML ใหม่และสร้าง View อัตโนมัติ',
              }),
              url: 'https://cloud.google.com/looker/docs/create-projects',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Create a BigQuery Connection (Billing, Data & SQL Test)',
                ko: 'BigQuery 연결 구성 및 SQL 테스트 영상',
                th: 'การเชื่อมต่อ BigQuery และทดสอบ SQL',
              }),
              url: 'https://youtu.be/rUMKzlFlXjM',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Getting Started with LookML (First Table, View & Explore)',
                ko: 'LookML 시작하기 (첫 테이블 임포트, View & Explore 생성)',
                th: 'เริ่มต้นใช้งาน LookML (สร้าง View และ Explore แรก)',
              }),
              url: 'https://youtu.be/RojuKYk6AWY',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Create a Looker Project',
                ko: 'Looker 프로젝트 생성하기 영상',
                th: 'วิดีโอการสร้างโปรเจกต์ Looker',
              }),
              url: 'https://www.youtube.com/watch?v=z4-SURc-jZQ',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'SQL Runner Walkthrough',
                ko: 'SQL Runner 활용 가이드',
                th: 'แนะนำการใช้งาน SQL Runner',
              }),
              url: 'https://youtu.be/4zODiKoNN4k',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'has_connection_and_project',
          verificationHint: L({
            en: 'Sync Status checks the Looker API for at least 1 Database Connection and 1 LookML Project on your instance.',
            ko: 'Looker API로 인스턴스에 DB Connection 1개 이상과 LookML 프로젝트 1개 이상이 존재하는지 자동 확인합니다.',
            th: 'ระบบจะตรวจสอบผ่าน Looker API ว่ามีการเชื่อมต่อฐานข้อมูลอย่างน้อย 1 รายการและโปรเจกต์ LookML อย่างน้อย 1 โปรเจกต์',
          }),
          buildActions: () => [
            {
              label: L({ en: 'Open Admin -> Connections', ko: 'Admin → DB 연결 설정 열기', th: 'เปิด Admin → Connections' }),
              path: '/admin/connections',
              variant: 'secondary',
            },
            {
              label: L({ en: 'Open Develop -> Projects', ko: 'Develop → LookML 프로젝트 열기', th: 'เปิด Develop → Projects' }),
              path: '/projects',
              variant: 'primary',
            },
          ],
          buildWalkthrough: (assets) => [
            {
              title: L({
                en: 'Verify or Add a Database Connection',
                ko: 'DB Connection 확인 또는 새로 추가하기',
                th: 'ตรวจสอบหรือเพิ่มการเชื่อมต่อฐานข้อมูล',
              }),
              body: L({
                en: 'Open "Admin -> Connections" in Tab 2. If you already see your BigQuery/SQL connection, click "Test" to confirm it passes. Otherwise click "Add Connection", select your dialect (e.g., Google BigQuery Standard SQL), attach your Service Account/OAuth credentials, and save.',
                ko: '2번 탭에서 "Admin → Connections"를 여세요. 이미 BigQuery/SQL 연결이 있다면 "Test"를 눌러 정상 연결을 확인하세요. 없다면 "Add Connection"을 눌러 BigQuery Standard SQL 등을 선택하고 서비스 계정 인증 정보를 입력해 저장합니다.',
                th: 'เปิด "Admin → Connections" ในแท็บที่ 2 หากมี Connection อยู่แล้วให้กด "Test" เพื่อตรวจสอบ หากยังไม่มีให้คลิก "Add Connection" เลือก BigQuery Standard SQL ใส่ข้อมูลรับรองแล้วบันทึก',
              }),
            },
            {
              title: L({
                en: 'Create a LookML Project with "Generate Model from Database Schema"',
                ko: '"Generate Model from Database Schema"로 첫 LookML 프로젝트 생성',
                th: 'สร้างโปรเจกต์ LookML ด้วย "Generate Model from Database Schema"',
              }),
              body: L({
                en: assets.projectId
                  ? `You already have "${assets.projectName}" selected! If you want a fresh sandbox, open "Develop -> Projects" -> "New LookML Project", choose "Generate Model from Database Schema", pick your connection & dataset, and click "Create Project".`
                  : 'Open "Develop -> Projects", click "New LookML Project", choose "Generate Model from Database Schema", select your DB connection and target dataset/tables, and click "Create Project".',
                ko: assets.projectId
                  ? `이미 "${assets.projectName}" 프로젝트가 선택되어 있습니다! 새 샌드박스를 만들고 싶다면 "Develop → Projects" → "New LookML Project"에서 "Generate Model from Database Schema"를 선택해 테이블에서 자동 생성할 수 있습니다.`
                  : '"Develop → Projects"에서 "New LookML Project"를 누르고 "Generate Model from Database Schema"를 선택한 뒤 DB 연결과 대상 데이터셋/테이블을 골라 프로젝트를 생성하세요.',
                th: assets.projectId
                  ? `คุณเลือกโปรเจกต์ "${assets.projectName}" ไว้แล้ว! หากต้องการสร้างโปรเจกต์ใหม่ ให้ไปที่ "Develop → Projects" → "New LookML Project" แล้วเลือก "Generate Model from Database Schema"`
                  : 'ไปที่ "Develop → Projects" คลิก "New LookML Project" เลือก "Generate Model from Database Schema" เลือก Connection และตารางเป้าหมายแล้วกดสร้าง',
              }),
              tip: L({
                en: 'After creating a new project, click "Refresh" in the Data Context bar at the top so your new Project and Explore appear in the dropdowns!',
                ko: '새 프로젝트를 만든 뒤 상단 "내 Looker 데이터 컨텍스트" 바의 "새로고침" 버튼을 누르면 방금 만든 프로젝트와 Explore가 드롭다운에 즉시 반영됩니다!',
                th: 'หลังจากสร้างโปรเจกต์ใหม่ ให้กดปุ่ม "รีเฟรช" ที่แถบด้านบนเพื่อให้โปรเจกต์และ Explore ใหม่ปรากฏในตัวเลือก!',
              }),
            },
          ],
        },
        {
          id: 'dev-1',
          trackId: 'developer',
          shortLabel: 'PART 1',
          sidebarTitle: L({
            en: 'Part 1: LookML Architecture, Git Workflow & Dev Mode',
            ko: 'Part 1: LookML 아키텍처, Git 워크플로우 & 개발 모드',
            th: 'Part 1: สถาปัตยกรรม LookML, Git Workflow และ Dev Mode',
          }),
          title: L({
            en: 'LookML Architecture, Git Workflow & Development Mode',
            ko: 'LookML 시맨틱 아키텍처, Git 브랜치 전략 & 개발 모드 전환',
            th: 'สถาปัตยกรรม LookML, การทำงานร่วมกับ Git และ Development Mode',
          }),
          durationMins: 12,
          points: 15,
          summary: L({
            en: 'Understand how LookML compiles Models, Explores, Views, and Refinements into live warehouse SQL, then switch Looker into Development Mode and tour your LookML project IDE.',
            ko: 'LookML이 Model, Explore, View, Refinement를 실시간 SQL로 컴파일하는 원리를 이해하고, 개발 모드(Development Mode)로 전환해 프로젝트 IDE를 살펴봅니다.',
            th: 'ทำความเข้าใจวิธีที่ LookML แปลง Model, Explore, View และ Refinement เป็น SQL สด จากนั้นสลับเข้าสู่ Development Mode และสำรวจ LookML IDE',
          }),
          goalHeading: L({
            en: 'Workshop Goal: Treat BI Logic Like Version-Controlled Software',
            ko: '실습 목표: BI 비즈니스 로직을 버전 관리되는 소프트웨어 코드로 다루기',
            th: 'เป้าหมาย: จัดการตรรกะ BI ให้มีมาตรฐานเหมือนซอฟต์แวร์ที่มี Version Control',
          }),
          goalBody: L({
            en: 'LookML separates physical SQL tables from business definitions. In Development Mode, every developer works on an isolated Git branch—letting you iterate and validate safely without affecting production dashboards.',
            ko: 'LookML은 물리적 테이블과 비즈니스 지표 정의를 분리합니다. 개발 모드에서는 각 개발자가 독립된 Git 브랜치에서 작업하므로 프로덕션 대시보드에 전혀 영향을 주지 않고 안전하게 테스트할 수 있습니다.',
            th: 'LookML แยกตาราง SQL ออกจากนิยามทางธุรกิจ ใน Development Mode นักพัฒนาแต่ละคนจะทำงานบน Git branch ส่วนตัว ทำให้ทดสอบได้อย่างปลอดภัยโดยไม่กระทบแดชบอร์ด Production',
          }),
          conceptVisual: {
            title: L({
              en: 'LookML Semantic Layer Lifecycle: From Warehouse Tables to Production',
              ko: 'LookML 시맨틱 레이어 라이프사이클: 웨어하우스 테이블에서 프로덕션 배포까지',
              th: 'วงจรการพัฒนา LookML Semantic Layer: จากตารางสู่ Production',
            }),
            stages: [
              {
                stepNumber: '1',
                eyebrow: L({ en: 'PHYSICAL LAYER', ko: '물리 테이블', th: 'ชั้นข้อมูลจริง' }),
                title: L({ en: 'Warehouse Tables', ko: '웨어하우스 테이블', th: 'ตารางคลังข้อมูล' }),
                bullets: [
                  L({ en: 'Raw & modeled tables in BigQuery / Snowflake', ko: 'BigQuery / Snowflake의 원본·마트 테이블', th: 'ตารางดิบและตารางที่จัดเตรียมไว้ใน BigQuery' }),
                  L({ en: 'Referenced via sql_table_name or PDTs', ko: 'sql_table_name 또는 파생 테이블로 참조', th: 'อ้างอิงผ่าน sql_table_name หรือ Derived Table' }),
                ],
                accent: 'slate',
              },
              {
                stepNumber: '2',
                eyebrow: L({ en: 'VIEW FILES', ko: 'VIEW 파일', th: 'ไฟล์ VIEW' }),
                title: '.view.lkml',
                bullets: [
                  L({ en: 'Declares primary_key, dimensions, dimension_groups', ko: 'primary_key, dimension, dimension_group 정의', th: 'กำหนด primary_key, dimension และ dimension_group' }),
                  L({ en: 'Defines reusable governed measures & labels', ko: '재사용 가능한 거버넌스 Measure & 라벨 정의', th: 'สร้าง Measure มาตรฐานพร้อมคำอธิบาย' }),
                ],
                accent: 'blue',
              },
              {
                stepNumber: '3',
                eyebrow: L({ en: 'MODEL & EXPLORES', ko: 'MODEL & EXPLORE', th: 'MODEL และ EXPLORE' }),
                title: '.model.lkml',
                bullets: [
                  L({ en: 'Binds DB connection & caching datagroups', ko: 'DB 연결 및 캐싱 Datagroup 지정', th: 'เชื่อมต่อ DB และกำหนดแคชด้วย Datagroup' }),
                  L({ en: 'Joins views with explicit relationship cardinality', ko: '명시적 relationship으로 View 간 조인 정의', th: 'เชื่อม View ต่างๆ พร้อมระบุ relationship ชัดเจน' }),
                ],
                accent: 'indigo',
              },
              {
                stepNumber: '4',
                eyebrow: L({ en: 'GIT & DEPLOY', ko: 'GIT & 배포', th: 'GIT และ DEPLOY' }),
                title: L({ en: 'Validate & Ship', ko: '검증 및 배포', th: 'ตรวจสอบและเผยแพร่' }),
                bullets: [
                  L({ en: 'Personal Git branch in Development Mode', ko: '개발 모드의 개인 Git 브랜치 작업', th: 'ทำงานบน Git branch ส่วนตัวใน Dev Mode' }),
                  L({ en: 'LookML Validator (0 errors) + Content Validator -> Prod', ko: 'LookML 0에러 검증 + Content Validator → 배포', th: 'ผ่าน LookML Validator (0 errors) → Deploy สู่ Prod' }),
                ],
                accent: 'emerald',
              },
            ],
            footnote: L({
              en: 'Every edit in Development Mode stays isolated on your personal Git branch until you commit, push, and deploy to production.',
              ko: '개발 모드에서의 모든 수정 사항은 커밋 및 프로덕션 배포 전까지 개인 Git 브랜치에만 격리되어 안전합니다.',
              th: 'การแก้ไขทั้งหมดใน Development Mode จะถูกแยกไว้ใน Git branch ส่วนตัวจนกว่าคุณจะ Commit และ Deploy ขึ้น Production',
            }),
          },
          quickReference: {
            title: L({
              en: 'Quick Reference: Core LookML File Types',
              ko: '핵심 요약: LookML 주요 파일 유형',
              th: 'สรุปย่อ: ประเภทไฟล์หลักใน LookML',
            }),
            headers: [
              L({ en: 'File / Block', ko: '파일 / 블록', th: 'ไฟล์ / บล็อก' }),
              L({ en: 'Responsibility', ko: '역할', th: 'หน้าที่' }),
              L({ en: 'Best Practice', ko: '권장 패턴', th: 'แนวทางปฏิบัติที่ดี' }),
            ],
            rows: [
              {
                objectName: 'View (.view.lkml)',
                whatItIs: L({
                  en: 'Maps one table or derived table into reusable dimensions and measures.',
                  ko: '단일 테이블이나 파생 테이블을 Dimension과 Measure로 매핑합니다.',
                  th: 'แมปตารางข้อมูลให้เป็น Dimension และ Measure ที่นำกลับมาใช้ซ้ำได้',
                }),
                whenToUseIt: L({
                  en: 'Always declare exactly one `primary_key: yes` and clear `description` metadata.',
                  ko: '반드시 `primary_key: yes` 1개와 명확한 `description`을 작성하세요.',
                  th: 'ประกาศ `primary_key: yes` เสมอ และใส่ `description` ให้ชัดเจน',
                }),
              },
              {
                objectName: 'Model (.model.lkml)',
                whatItIs: L({
                  en: 'Specifies `connection`, `include` paths, datagroups, and `explore` join trees.',
                  ko: 'DB `connection`, `include` 경로, datagroup, `explore` 조인 트리를 선언합니다.',
                  th: 'กำหนด `connection`, `include`, datagroup และโครงสร้าง `explore`',
                }),
                whenToUseIt: L({
                  en: 'Keep field logic in views; use models to define clean star-schema Explores.',
                  ko: '필드 로직은 View에 두고 Model은 깔끔한 Explore 조인 구조에 집중하세요.',
                  th: 'เก็บสูตรฟิลด์ไว้ใน View และใช้ Model จัดโครงสร้าง Explore ให้สะอาด',
                }),
              },
              {
                objectName: 'Refinement (+view)',
                whatItIs: L({
                  en: 'Layers custom fields and labels on top of auto-generated base views.',
                  ko: '자동 생성된 기본 View 위에 커스텀 필드와 라벨을 겹쳐 확장합니다.',
                  th: 'ต่อยอดฟิลด์และคำอธิบายเพิ่มเติมบนไฟล์ View พื้นฐานโดยไม่แก้ไฟล์ต้นฉบับ',
                }),
                whenToUseIt: L({
                  en: 'Keep generated views untouched and place customizations in refinements.',
                  ko: '자동 생성 View는 원본을 유지하고 커스텀 로직은 Refinement 파일로 분리하세요.',
                  th: 'แยกโค้ดปรับแต่งไว้ในไฟล์ Refinement เพื่อให้ง่ายต่อการอัปเดตสกีมาในอนาคต',
                }),
              },
            ],
          },
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'LookML Terms & Concepts',
                ko: 'LookML 기본 용어 및 개념 공식 문서',
                th: 'คำศัพท์และแนวคิดพื้นฐานของ LookML',
              }),
              url: 'https://cloud.google.com/looker/docs/lookml-terms-and-concepts',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Using Development Mode & Git Version Control',
                ko: '개발 모드(Development Mode) 및 Git 버전 관리',
                th: 'การใช้งาน Development Mode และ Git ใน Looker',
              }),
              url: 'https://cloud.google.com/looker/docs/version-control-and-deploying-changes',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: "Looker's Semantic Model Walkthrough (Develop Menu)",
                ko: 'Looker 시맨틱 모델(Develop 메뉴) 둘러보기',
                th: 'แนะนำ Semantic Model และเมนู Develop ใน Looker',
              }),
              url: 'https://youtu.be/PxMQAA2SO3g',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Developer Mode Walkthrough',
                ko: 'Looker 개발 모드(Developer Mode) 사용법',
                th: 'การใช้งาน Looker Developer Mode',
              }),
              url: 'https://youtu.be/egeMeA0SAqY',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Configure Git with HTTPS',
                ko: 'HTTPS로 Git 연동 설정하기',
                th: 'การตั้งค่า Git ด้วย HTTPS ใน Looker',
              }),
              url: 'https://www.youtube.com/watch?v=dLpfNMf_VuQ',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Configure Git with SSH',
                ko: 'SSH로 Git 연동 설정하기',
                th: 'การตั้งค่า Git ด้วย SSH ใน Looker',
              }),
              url: 'https://www.youtube.com/watch?v=E6QFu1pi-p8',
              source: '@emea-looker-ce',
            },
            {
              kind: 'course',
              title: L({
                en: 'Develop Data Models with LookML (Cloud Skills Boost)',
                ko: 'LookML 데이터 모델 개발 실습 과정 (Cloud Skills Boost)',
                th: 'หลักสูตรพัฒนา Data Model ด้วย LookML (Cloud Skills Boost)',
              }),
              url: 'https://www.cloudskillsboost.google/course_templates/327',
              source: 'Google Cloud Skills Boost',
            },
          ],
          verificationRule: 'dev_mode_active',
          verificationHint: L({
            en: 'Sync Status queries Looker’s session API to verify your workspace is switched to Development Mode (`workspace_id = "dev"`).',
            ko: 'Looker 세션 API를 조회해 현재 세션이 개발 모드(`workspace_id = "dev"`)로 전환되었는지 자동 확인합니다.',
            th: 'ระบบจะตรวจสอบ Session API ของ Looker เพื่อยืนยันว่าคุณเปิด Development Mode แล้ว (`workspace_id = "dev"`)',
          }),
          buildActions: (assets) => [
            {
              label: assets.projectId
                ? L({
                    en: `Open LookML IDE: ${assets.projectName}`,
                    ko: `LookML IDE 열기: ${assets.projectName}`,
                    th: `เปิด LookML IDE: ${assets.projectName}`,
                  })
                : L({ en: 'Open Develop -> Projects', ko: 'Develop → 프로젝트 열기', th: 'เปิด Develop → Projects' }),
              path: assets.projectId ? `/projects/${assets.projectId}/files` : '/projects',
              variant: 'primary',
            },
            {
              label: L({
                en: `Inspect Explore: ${assets.exploreLabel}`,
                ko: `Explore 확인: ${assets.exploreLabel}`,
                th: `ตรวจสอบ Explore: ${assets.exploreLabel}`,
              }),
              path: `/explore/${assets.modelName}/${assets.exploreName}`,
              variant: 'secondary',
            },
          ],
          buildWalkthrough: (assets) => [
            {
              title: L({ en: 'Enable Development Mode', ko: '개발 모드(Development Mode) 켜기', th: 'เปิดใช้งาน Development Mode' }),
              body: L({
                en: 'In Looker (Tab 2), click the "Development Mode" toggle in the bottom-left navigation bar. The top banner turns purple/dark to confirm you are in your personal sandbox.',
                ko: '2번 탭 Looker 좌측 하단의 "Development Mode" 토글을 켜세요. 상단 배너 색상이 바뀌면 개인 샌드박스 모드가 활성화된 것입니다.',
                th: 'ใน Looker แท็บที่ 2 ให้เปิดสวิตช์ "Development Mode" ที่มุมล่างซ้าย แถบด้านบนจะเปลี่ยนสีเพื่อยืนยันว่าคุณอยู่ในโหมดพัฒนาส่วนตัวแล้ว',
              }),
            },
            {
              title: L({
                en: `Tour Your LookML Project (${assets.projectName})`,
                ko: `내 LookML 프로젝트(${assets.projectName}) 구조 살펴보기`,
                th: `สำรวจไฟล์ในโปรเจกต์ LookML (${assets.projectName})`,
              }),
              body: L({
                en: `Open "${assets.projectName}" in the IDE and locate "${assets.modelName}.model.lkml" and "${assets.baseView}.view.lkml" in the file browser.`,
                ko: `IDE에서 "${assets.projectName}"을 열고 좌측 파일 탐색기에서 "${assets.modelName}.model.lkml"과 "${assets.baseView}.view.lkml" 파일을 찾아 내용을 살펴보세요.`,
                th: `เปิดโปรเจกต์ "${assets.projectName}" ใน IDE แล้วค้นหาไฟล์ "${assets.modelName}.model.lkml" และ "${assets.baseView}.view.lkml" ในแถบไฟล์ด้านซ้าย`,
              }),
            },
            {
              title: L({ en: 'Verify Your Active Dev Session', ko: '개발 모드 자동 검증 실행', th: 'ตรวจสอบสถานะ Dev Mode อัตโนมัติ' }),
              body: L({
                en: 'Return here and click "Verify via Looker API" below to confirm Development Mode and earn 15 pts!',
                ko: '이 탭으로 돌아와 아래 "Looker API로 자동 검증" 버튼을 눌러 15점을 획득하세요!',
                th: 'กลับมาที่แท็บนี้แล้วคลิก "ตรวจสอบผ่าน Looker API" ด้านล่างเพื่อรับ 15 คะแนน!',
              }),
            },
          ],
        },
        {
          id: 'dev-2',
          trackId: 'developer',
          shortLabel: 'PART 2',
          sidebarTitle: L({
            en: 'Part 2: Authoring Views, Primary Keys & Dimensions',
            ko: 'Part 2: View 작성, Primary Key & 커스텀 Dimension',
            th: 'Part 2: การเขียน View, Primary Key และ Dimension',
          }),
          title: L({
            en: 'Authoring Views, Primary Keys & Dimension Groups',
            ko: 'View Primary Key 점검 및 문서화된 커스텀 Dimension 추가하기',
            th: 'ตรวจสอบ Primary Key และสร้าง Dimension ที่มีคำอธิบายมาตรฐาน',
          }),
          durationMins: 15,
          points: 15,
          summary: L({
            en: 'Verify your personal Git branch, confirm `primary_key: yes` on your base view, and author a cleanly documented custom dimension or refinement using your own project’s fields.',
            ko: '개인 Git 브랜치에서 작업 중인지 확인하고, 기본 View의 `primary_key: yes`를 점검한 뒤 실제 프로젝트 필드로 문서화된 커스텀 Dimension(또는 Refinement)을 추가합니다.',
            th: 'ตรวจสอบ Git branch ส่วนตัว ยืนยัน `primary_key: yes` ใน View หลัก และเขียน Dimension หรือ Refinement โดยใช้ฟิลด์จริงจากโปรเจกต์ของคุณ',
          }),
          goalHeading: L({
            en: 'Clean, Self-Documenting Views Power Symmetric Aggregates & AI',
            ko: '정교한 View 설계가 Symmetric Aggregates와 AI 정확도를 결정합니다',
            th: 'View ที่ออกแบบดีคือหัวใจของ Symmetric Aggregates และความแม่นยำของ AI',
          }),
          goalBody: L({
            en: 'Declaring `primary_key: yes` unlocks Looker’s Symmetric Aggregates (preventing double-counted metrics across joins), while clear `label` and `description` metadata makes Explores intuitive for both humans and Conversational Analytics.',
            ko: '`primary_key: yes` 선언은 다대일/일대다 조인 시 지표 중복 집계를 막아주는 Symmetric Aggregates의 필수 조건이며, 명확한 `label`과 `description`은 비즈니스 사용자와 Conversational Analytics 모두의 정확도를 높여줍니다.',
            th: 'การประกาศ `primary_key: yes` ช่วยเปิดใช้งาน Symmetric Aggregates เพื่อป้องกันตัวเลขซ้ำซ้อนเวลา Join ส่วน `label` และ `description` ที่ชัดเจนช่วยให้ทั้งผู้ใช้และ AI เข้าใจข้อมูลได้ถูกต้อง',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Dimensions, Filters & Parameters Reference',
                ko: 'Dimension 및 Dimension Group 공식 레퍼런스',
                th: 'คู่มืออ้างอิง Dimension และ Dimension Group',
              }),
              url: 'https://cloud.google.com/looker/docs/reference/param-field-dimension',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'LookML Refinements (+view) Best Practices',
                ko: 'LookML Refinement (+view) 활용 가이드',
                th: 'แนวทางการใช้ LookML Refinements (+view)',
              }),
              url: 'https://cloud.google.com/looker/docs/lookml-refinements',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'LookML Views, Explores & Joins',
                ko: 'LookML Views, Explores & Joins 핵심 가이드',
                th: 'พื้นฐาน Views, Explores และ Joins ใน LookML',
              }),
              url: 'https://youtu.be/LcX2cyBtpiI',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Drill Downs in LookML',
                ko: 'LookML 드릴다운(Drill Downs) 구성하기',
                th: 'การตั้งค่า Drill Downs ใน LookML',
              }),
              url: 'https://youtu.be/HRGw7AScwqo',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Parameters in LookML',
                ko: 'LookML 파라미터(Parameters) 활용하기',
                th: 'การใช้งาน Parameters ใน LookML',
              }),
              url: 'https://youtu.be/z99k59Jn1vU',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'git_branch_created',
          verificationHint: L({
            en: 'Sync Status checks your selected LookML project via the Looker API for an active personal Git development branch.',
            ko: 'Looker API로 선택한 프로젝트에 개인 개발 Git 브랜치가 활성화되어 있는지 자동 확인합니다.',
            th: 'ระบบจะตรวจสอบผ่าน Looker API ว่ามี Git branch ส่วนตัวในโปรเจกต์ที่คุณเลือกแล้วหรือไม่',
          }),
          buildActions: (assets) => [
            {
              label: assets.projectId
                ? L({ en: `Open IDE: ${assets.projectName}`, ko: `IDE 열기: ${assets.projectName}`, th: `เปิด IDE: ${assets.projectName}` })
                : L({ en: 'Open LookML Projects', ko: 'LookML 프로젝트 열기', th: 'เปิดโปรเจกต์ LookML' }),
              path: assets.projectId ? `/projects/${assets.projectId}/files` : '/projects',
              variant: 'primary',
            },
            {
              label: L({
                en: `Test in Explore: ${assets.exploreLabel}`,
                ko: `Explore에서 테스트: ${assets.exploreLabel}`,
                th: `ทดสอบใน Explore: ${assets.exploreLabel}`,
              }),
              path: `/explore/${assets.modelName}/${assets.exploreName}`,
              variant: 'secondary',
            },
          ],
          buildWalkthrough: (assets) => {
            const pk = assets.primaryKeyField || 'id';
            const baseDim = assets.baseViewDimField || 'status';
            return [
              {
                title: L({
                  en: 'Check Out Your Personal Dev Branch',
                  ko: '개인 개발 Git 브랜치 확인',
                  th: 'ตรวจสอบ Git Branch ส่วนตัวของคุณ',
                }),
                body: L({
                  en: `In the LookML IDE for "${assets.projectName}", open the Git panel in the top-left and verify you are working on a personal branch (not production).`,
                  ko: `"${assets.projectName}" LookML IDE 좌측 상단 Git 메뉴에서 프로덕션이 아닌 개인 개발 브랜치에 있는지 확인하세요.`,
                  th: `ใน LookML IDE ของ "${assets.projectName}" เปิดเมนู Git มุมซ้ายบนเพื่อยืนยันว่าคุณอยู่บน Branch ส่วนตัว`,
                }),
              },
              {
                title: L({
                  en: `Audit Primary Key ("${pk}") & Time Dimension Group in "${assets.baseView}.view.lkml"`,
                  ko: `"${assets.baseView}.view.lkml"의 Primary Key("${pk}") 및 Time Dimension Group 점검`,
                  th: `ตรวจสอบ Primary Key ("${pk}") และ Dimension Group ใน "${assets.baseView}.view.lkml"`,
                }),
                body: L({
                  en: `Open "${assets.baseView}.view.lkml" and confirm that \`${pk}\` declares \`primary_key: yes\`. For timestamp columns, use \`dimension_group\` with \`type: time\` so Looker auto-generates Date, Week, Month, Quarter, and Year timeframes.`,
                  ko: `"${assets.baseView}.view.lkml"을 열어 고유 키 \`${pk}\`에 \`primary_key: yes\`가 선언되어 있는지 확인하세요. 날짜/시간 컬럼은 \`dimension_group\`(\`type: time\`)으로 정의하면 일·주·월·분기·연도 필드가 자동 생성됩니다.`,
                  th: `เปิด "${assets.baseView}.view.lkml" และยืนยันว่า \`${pk}\` มี \`primary_key: yes\` สำหรับคอลัมน์วันที่ให้ใช้ \`dimension_group\` (\`type: time\`) เพื่อให้ Looker สร้าง Date/Week/Month/Quarter/Year ให้อัตโนมัติ`,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.baseView}.view.lkml`,
                  code: `dimension: ${pk} {
  primary_key: yes
  hidden: yes
  type: string
  sql: \${TABLE}.${pk} ;;
}

dimension_group: created {
  type: time
  timeframes: [raw, date, week, month, quarter, year]
  sql: \${TABLE}.created_at ;;
}`,
                },
              },
              {
                title: L({
                  en: 'Add a Documented Custom Dimension via Refinement (+view)',
                  ko: 'Refinement(+view)로 문서화된 커스텀 Dimension 추가',
                  th: 'เพิ่ม Custom Dimension ด้วย Refinement (+view)',
                }),
                body: L({
                  en: `Layer a derived dimension on \`${assets.baseView}\` using a refinement file (always start with \`include:\` pointing to the base view so LookML Validator resolves \`+${assets.baseView}\`). Save and preview it in "${assets.exploreLabel}".`,
                  ko: `별도의 Refinement 파일로 \`${assets.baseView}\`에 파생 Dimension을 추가하세요. 반드시 상단에 원본 View를 가리키는 \`include:\`를 선언해야 LookML 검증이 통과합니다.`,
                  th: `เพิ่ม Dimension ใหม่ผ่านไฟล์ Refinement โดยต้องใส่ \`include:\` ชี้ไปยังไฟล์ View ต้นฉบับไว้ด้านบนเสมอเพื่อให้ LookML Validator ผ่านโดยไม่มีข้อผิดพลาด`,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.baseView}_refinements.lkml`,
                  code: `include: "/views/${assets.baseView}.view.lkml"

view: +${assets.baseView} {
  dimension: ${baseDim}_group {
    label: "${baseDim.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} Group"
    description: "Standardized grouping used for executive rollups and self-service analysis."
    type: string
    sql: COALESCE(CAST(\${${baseDim}} AS STRING), 'Unassigned') ;;
  }
}`,
                },
              },
            ];
          },
        },
        {
          id: 'dev-3',
          trackId: 'developer',
          shortLabel: 'PART 3',
          sidebarTitle: L({
            en: 'Part 3: Governed Measures, Ratios & Filtered KPIs',
            ko: 'Part 3: 거버넌스 Measure, 안전한 비율 & 필터 지표',
            th: 'Part 3: การสร้าง Measure มาตรฐาน อัตราส่วน และ Filtered KPI',
          }),
          title: L({
            en: 'Authoring Governed Measures, Ratios & Filtered KPIs',
            ko: '재사용 가능한 거버넌스 Measure, 필터 지표 및 0-나눗셈 방지 비율 작성',
            th: 'เขียน Measure มาตรฐาน, Filtered KPI และสูตรอัตราส่วนที่ปลอดภัย',
          }),
          durationMins: 15,
          points: 15,
          summary: L({
            en: 'Define reusable, division-by-zero-safe KPI measures and filtered measures in LookML so business users never rebuild formulas in spreadsheets.',
            ko: '비즈니스 사용자가 엑셀에서 수식을 다시 만들지 않도록 LookML에 필터링된 집계 지표와 0으로 나누기 오류를 방지하는 안전한 비율 지표를 정의합니다.',
            th: 'สร้าง KPI แบบ Filtered Measure และสูตรอัตราส่วนที่ป้องกันการหารด้วยศูนย์ไว้ใน LookML เพื่อให้ทุกทีมใช้สูตรเดียวกัน',
          }),
          goalHeading: L({
            en: 'Write Once in LookML, Reuse Across Every Dashboard & API Query',
            ko: 'LookML에 한 번 정의하고 모든 대시보드·Explore·AI에서 일관되게 재사용',
            th: 'เขียนสูตรครั้งเดียวใน LookML แล้วใช้ซ้ำได้ทุกแดชบอร์ดและ API',
          }),
          goalBody: L({
            en: 'Always compute ratios as `type: number` referencing aggregated measures (`1.0 * ${numerator} / NULLIF(${denominator}, 0)`) rather than averaging pre-computed row-level percentages.',
            ko: '비율(Rate/Share) 지표는 행 단위 퍼센트를 평균 내는 대신, 반드시 집계된 Measure를 참조하는 `type: number`와 `NULLIF(..., 0)` 패턴으로 계산해야 모든 드릴다운 레벨에서 정확합니다.',
            th: 'ควรคำนวณอัตราส่วนด้วย `type: number` โดยอ้างอิง Measure ที่รวมค่าแล้ว (`1.0 * ${numerator} / NULLIF(${denominator}, 0)`) แทนการหาค่าเฉลี่ยของเปอร์เซ็นต์รายแถว',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'LookML Measure Types & Filtered Measures',
                ko: 'LookML Measure 유형 및 필터 Measure 공식 문서',
                th: 'ประเภทของ Measure และ Filtered Measures ใน LookML',
              }),
              url: 'https://cloud.google.com/looker/docs/reference/param-measure-types',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Period over Period Measures in LookML',
                ko: 'LookML 기간 대비(Period over Period) 지표 구현하기',
                th: 'การสร้าง Period over Period Measures ใน LookML',
              }),
              url: 'https://youtu.be/bokq3C4r8Mk',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Filter-Only Fields & Templated Filters',
                ko: 'Filter-Only 필드 및 Templated Filters 가이드',
                th: 'การใช้งาน Filter-Only Fields และ Templated Filters',
              }),
              url: 'https://youtu.be/3GOCMUSqrWQ',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Conversational Analytics Best Practices: LookML',
                ko: 'Conversational Analytics를 위한 LookML 작성 베스트 프랙티스',
                th: 'แนวทางเขียน LookML ให้ดีที่สุดสำหรับ Conversational Analytics',
              }),
              url: 'https://youtu.be/26zdnid96lg',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'manual_only',
          verificationHint: L({
            en: 'Test your new measure in Explore and inspect the SQL tab, then click "Mark Step Complete".',
            ko: '새로 만든 Measure를 Explore에서 실행해 SQL 탭을 확인한 뒤 완료 표시를 누르세요.',
            th: 'ทดสอบ Measure ใหม่ในหน้า Explore และดูแท็บ SQL จากนั้นคลิก "ทำเครื่องหมายว่าเสร็จสิ้น"',
          }),
          buildActions: (assets) => [
            {
              label: assets.projectId
                ? L({ en: `Open IDE: ${assets.projectName}`, ko: `IDE 열기: ${assets.projectName}`, th: `เปิด IDE: ${assets.projectName}` })
                : L({ en: 'Open LookML Projects', ko: 'LookML 프로젝트 열기', th: 'เปิดโปรเจกต์ LookML' }),
              path: assets.projectId ? `/projects/${assets.projectId}/files` : '/projects',
              variant: 'primary',
            },
            {
              label: L({
                en: `Verify SQL in Explore: ${assets.exploreLabel}`,
                ko: `Explore에서 SQL 검증: ${assets.exploreLabel}`,
                th: `ตรวจสอบ SQL ใน Explore: ${assets.exploreLabel}`,
              }),
              path: `/explore/${assets.modelName}/${assets.exploreName}`,
              variant: 'secondary',
            },
          ],
          buildWalkthrough: (assets) => {
            const baseDim = assets.baseViewDimField || 'status';
            const baseCount = assets.baseViewCountMeasure || 'count';
            return [
              {
                title: L({ en: 'Author a Filtered Measure', ko: '필터 Measure 작성하기', th: 'เขียน Filtered Measure' }),
                body: L({
                  en: `In "${assets.baseView}.view.lkml" (or your refinement file), add a filtered measure isolating non-null "${baseDim}" records on \`${assets.baseView}\`.`,
                  ko: `"${assets.baseView}.view.lkml"(또는 Refinement 파일)에 \`${assets.baseView}\`의 "${baseDim}" 값이 유효한 레코드만 집계하는 필터 Measure를 추가하세요.`,
                  th: `ในไฟล์ "${assets.baseView}.view.lkml" (หรือไฟล์ Refinement) ให้เพิ่ม Filtered Measure เพื่อนับรายการที่ "${baseDim}" ไม่เป็นค่าว่าง`,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.baseView}.view.lkml`,
                  code: `measure: active_record_count {
  label: "Active Records"
  description: "Count of records with a valid ${baseDim}."
  type: count
  filters: [${baseDim}: "-NULL"]
  value_format_name: decimal_0
}`,
                },
              },
              {
                title: L({ en: 'Build a Division-by-Zero-Safe Ratio Measure', ko: '0-나눗셈 방지 비율 Measure 작성', th: 'สร้าง Measure อัตราส่วนที่ป้องกันการหารด้วย 0' }),
                body: L({
                  en: `Add a \`type: number\` ratio measure referencing your existing \`\${${baseCount}}\` measure with \`NULLIF(..., 0)\` so queries never fail on empty filter slices, then test it in Split-Screen Explore.`,
                  ko: `기존 \`\${${baseCount}}\` Measure를 참조하고 \`NULLIF(..., 0)\`을 적용한 \`type: number\` 비율 Measure를 추가한 뒤 Split-Screen Explore에서 SQL과 결과 포맷을 검증하세요.`,
                  th: `เพิ่ม Measure ประเภท \`type: number\` โดยอ้างอิง \`\${${baseCount}}\` และใช้ \`NULLIF(..., 0)\` เพื่อป้องกันการหารด้วยศูนย์ แล้วทดสอบใน Explore`,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.baseView}.view.lkml`,
                  code: `measure: active_share_pct {
  label: "Active Share (%)"
  description: "Percentage of total records that are active."
  type: number
  sql: 1.0 * \${active_record_count} / NULLIF(\${${baseCount}}, 0) ;;
  value_format_name: percent_1
}`,
                },
              },
            ];
          },
        },
        {
          id: 'dev-4',
          trackId: 'developer',
          shortLabel: 'PART 4',
          sidebarTitle: L({
            en: 'Part 4: Modeling Joins, Symmetric Aggregates & Fan-Traps',
            ko: 'Part 4: 안전한 Join 모델링 & Symmetric Aggregates',
            th: 'Part 4: การทำ Join, Symmetric Aggregates และป้องกัน Fan-Trap',
          }),
          title: L({
            en: 'Modeling Joins, Symmetric Aggregates & Fan-Trap Prevention',
            ko: 'Explore Join 카디널리티 설계 및 Fan-Trap 방지(Symmetric Aggregates)',
            th: 'ออกแบบ Join ใน Explore พร้อม Symmetric Aggregates ป้องกัน Fan-Trap',
          }),
          durationMins: 15,
          points: 15,
          summary: L({
            en: 'Configure Explore joins in your model file with explicit `type` and `relationship` parameters, and verify how Looker protects measures against fan-out inflation.',
            ko: 'Model 파일의 Explore Join에 `type`과 `relationship`을 명시적으로 선언하고, Looker가 팬아웃(Fan-out) 중복 집계를 어떻게 방지하는지 SQL 탭에서 직접 확인합니다.',
            th: 'กำหนด `type` และ `relationship` ให้ชัดเจนในไฟล์ Model และตรวจสอบวิธีที่ Looker ป้องกันตัวเลขเพี้ยนจาก Fan-Trap ผ่านแท็บ SQL',
          }),
          goalHeading: L({
            en: 'Accurate Aggregations Across Multi-Table Star & Snowflake Schemas',
            ko: '복잡한 다중 테이블 조인에서도 흔들리지 않는 정확한 집계',
            th: 'ผลรวมที่แม่นยำแม้ Join หลายตารางแบบ Star และ Snowflake Schema',
          }),
          goalBody: L({
            en: 'When joining one-to-many tables in SQL, naive `SUM()` or `COUNT()` silently inflates metrics. Looker prevents this automatically with Symmetric Aggregates whenever every join specifies accurate `relationship` and every view has a valid `primary_key`.',
            ko: 'SQL에서 일대다(1:N) 테이블을 단순 조인하면 `SUM()`이나 `COUNT()`가 부풀려집니다. Looker는 정확한 `relationship`과 `primary_key`가 선언되어 있으면 Symmetric Aggregates로 자동 보정합니다.',
            th: 'การ Join แบบ one-to-many ใน SQL ทั่วไปอาจทำให้ค่า `SUM()` หรือ `COUNT()` สูงเกินจริง Looker จะป้องกันปัญหานี้อัตโนมัติด้วย Symmetric Aggregates หากคุณระบุ `relationship` และ `primary_key` ถูกต้อง',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Working with Joins in LookML',
                ko: 'LookML Join 작성 가이드',
                th: 'การทำงานกับ Joins ใน LookML',
              }),
              url: 'https://cloud.google.com/looker/docs/working-with-joins-in-lookml',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Understanding Symmetric Aggregates',
                ko: 'Symmetric Aggregates 동작 원리 이해하기',
                th: 'ทำความเข้าใจ Symmetric Aggregates ใน Looker',
              }),
              url: 'https://cloud.google.com/looker/docs/best-practices/understanding-symmetric-aggregates',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Fanout & Symmetric Aggregates Explained',
                ko: 'Fanout 및 Symmetric Aggregates 심화 영상',
                th: 'อธิบาย Fanout และ Symmetric Aggregates',
              }),
              url: 'https://youtu.be/3ztbR9jNYps',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Security: Row-Level (RLS) & Column-Level (CLS)',
                ko: 'Looker 행 수준(RLS) & 열 수준(CLS) 보안 구현',
                th: 'การทำ Row-Level (RLS) และ Column-Level Security (CLS)',
              }),
              url: 'https://youtu.be/uVrCfPqDxT8',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'User Attributes in Looker',
                ko: 'Looker User Attributes 활용하기',
                th: 'การใช้งาน User Attributes ใน Looker',
              }),
              url: 'https://youtu.be/VB0GbuxXiQU',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'manual_only',
          verificationHint: L({
            en: 'Audit an Explore join in your model file and inspect its generated SQL in Explore, then mark this step complete.',
            ko: 'Model 파일의 Join을 점검하고 Explore SQL 탭에서 동적 조인 프루닝을 확인한 뒤 완료 표시를 누르세요.',
            th: 'ตรวจสอบ Join ในไฟล์ Model และดู SQL ในหน้า Explore จากนั้นคลิก "ทำเครื่องหมายว่าเสร็จสิ้น"',
          }),
          buildActions: (assets) => [
            {
              label: assets.projectId
                ? L({ en: `Open Model in IDE: ${assets.modelName}`, ko: `IDE에서 Model 열기: ${assets.modelName}`, th: `เปิด Model ใน IDE: ${assets.modelName}` })
                : L({ en: 'Open LookML Projects', ko: 'LookML 프로젝트 열기', th: 'เปิดโปรเจกต์ LookML' }),
              path: assets.projectId ? `/projects/${assets.projectId}/files` : '/projects',
              variant: 'primary',
            },
            {
              label: L({
                en: `Inspect SQL in Explore: ${assets.exploreLabel}`,
                ko: `Explore SQL 확인: ${assets.exploreLabel}`,
                th: `ตรวจ SQL ใน Explore: ${assets.exploreLabel}`,
              }),
              path: `/explore/${assets.modelName}/${assets.exploreName}`,
              variant: 'secondary',
            },
          ],
          buildWalkthrough: (assets) => {
            const joinName = assets.sampleJoin?.name || 'related_dimension_view';
            const joinType = assets.sampleJoin?.type || 'left_outer';
            const joinRel = assets.sampleJoin?.relationship || 'many_to_one';
            const joinSqlOn =
              assets.sampleJoin?.sqlOn || `\${${assets.baseView}.foreign_key_id} = \${${joinName}.id}`;

            return [
              {
                title: L({
                  en: `Inspect "explore: ${assets.exploreName}" in "${assets.modelName}.model.lkml"`,
                  ko: `"${assets.modelName}.model.lkml"의 "explore: ${assets.exploreName}" 점검`,
                  th: `ตรวจสอบ "explore: ${assets.exploreName}" ใน "${assets.modelName}.model.lkml"`,
                }),
                body: L({
                  en: `Open "${assets.modelName}.model.lkml" and locate \`explore: ${assets.exploreName}\`. Verify every \`join:\` block explicitly declares both \`type\` and \`relationship\`.`,
                  ko: `"${assets.modelName}.model.lkml"을 열어 \`explore: ${assets.exploreName}\` 내부의 모든 \`join:\` 블록에 \`type\`과 \`relationship\`이 명시되어 있는지 확인하세요.`,
                  th: `เปิดไฟล์ "${assets.modelName}.model.lkml" ค้นหา \`explore: ${assets.exploreName}\` และตรวจสอบว่าทุก \`join:\` ระบุทั้ง \`type\` และ \`relationship\` ชัดเจน`,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.modelName}.model.lkml`,
                  code: `explore: ${assets.exploreName} {
  label: "${assets.exploreLabel}"

  join: ${joinName} {
    type: ${joinType}
    relationship: ${joinRel}
    sql_on: ${joinSqlOn} ;;
  }
}`,
                },
              },
              {
                title: L({
                  en: 'Verify Dynamic Join Pruning in the SQL Tab',
                  ko: 'SQL 탭에서 동적 조인 프루닝(Dynamic Join Pruning) 확인',
                  th: 'ตรวจสอบ Dynamic Join Pruning ในแท็บ SQL',
                }),
                body: L({
                  en: `Open "${assets.exploreLabel}" (in Split-Screen!). Run a query using ONLY fields from "${assets.baseView}" and check the SQL tab—Looker omits unused joins automatically! Then add a field from "${joinName}" and watch Looker inject only that join.`,
                  ko: `"${assets.exploreLabel}"을 열고 먼저 "${assets.baseView}"의 필드만 선택해 SQL 탭을 보세요—불필요한 조인이 자동 제외됩니다! 그다음 "${joinName}" 필드를 추가해 해당 조인만 동적으로 추가되는 것을 확인하세요.`,
                  th: `เปิด "${assets.exploreLabel}" แล้วรันคิวรีโดยเลือกเฉพาะฟิลด์จาก "${assets.baseView}" ดูแท็บ SQL จะเห็นว่า Looker ไม่ Join ตารางที่ไม่ใช้ จากนั้นลองเพิ่มฟิลด์จาก "${joinName}" เพื่อดูระบบเพิ่ม Join ให้อัตโนมัติ`,
                }),
              },
              {
                title: L({
                  en: 'Add Caching (datagroup) & Row-Level Governance (access_filter)',
                  ko: '캐싱 정책(datagroup) 및 행 수준 보안(access_filter) 설계',
                  th: 'เพิ่มการแคช (datagroup) และสิทธิ์ระดับแถว (access_filter)',
                }),
                body: L({
                  en: `Control warehouse cost by attaching a \`datagroup\` with \`persist_with:\`, and enforce Row-Level Security (RLS) by binding a Looker \`user_attribute\` to a dimension via \`access_filter:\` inside your Explore.`,
                  ko: `웨어하우스 비용을 최적화하려면 \`datagroup\`과 \`persist_with:\`로 캐시 수명을 제어하고, 행 수준 보안(RLS)이 필요할 때는 \`access_filter:\`로 Looker \`user_attribute\`를 Dimension에 바인딩하세요.`,
                  th: `ควบคุมต้นทุนคลังข้อมูลด้วย \`datagroup\` และ \`persist_with:\` และบังคับใช้ Row-Level Security (RLS) โดยผูก \`user_attribute\` เข้ากับ Dimension ผ่าน \`access_filter:\``,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.modelName}.model.lkml`,
                  code: `datagroup: ${assets.modelName}_default_datagroup {
  max_cache_age: "4 hours"
}

persist_with: ${assets.modelName}_default_datagroup

# Optional Row-Level Security inside explore: ${assets.exploreName}
# access_filter: {
#   field: ${assets.baseView}.${assets.baseViewDimField || 'region'}
#   user_attribute: allowed_region
# }`,
                },
              },
            ];
          },
        },
        {
          id: 'dev-opt',
          trackId: 'developer',
          shortLabel: 'PART 5',
          sidebarTitle: L({
            en: 'Part 5: BigQuery Cost & Query Performance Optimization',
            ko: 'Part 5: BigQuery 비용 절감 & 쿼리 응답 속도 최적화',
            th: 'Part 5: การลดต้นทุน BigQuery และเพิ่มความเร็วคิวรี',
          }),
          title: L({
            en: 'BigQuery Cost & Query Response-Time Optimization',
            ko: 'BigQuery 스캔 비용 최적화 및 대시보드 응답 속도 개선',
            th: 'ลดต้นทุนการสแกน BigQuery และเพิ่มความเร็วการตอบสนองแดชบอร์ด',
          }),
          durationMins: 18,
          points: 15,
          summary: L({
            en: 'Cut BigQuery bytes scanned by 50–95% and accelerate slow dashboards to sub-second response times using Partition Pruning (`always_filter`), ETL-Synced Caching (`datagroup`), Aggregate Awareness (`aggregate_table`), and System Activity performance auditing.',
            ko: '파티션 프루닝(`always_filter`), ETL 연동 캐싱(`datagroup`), Aggregate Awareness(`aggregate_table`), 그리고 System Activity 성능 진단을 활용해 BigQuery 스캔 비용을 50~95% 절감하고 대시보드 응답 속도를 수 초 이내로 단축합니다.',
            th: 'ลดปริมาณข้อมูลที่ BigQuery สแกนลง 50–95% และเร่งความเร็วแดชบอร์ดด้วย Partition Pruning (`always_filter`), การแคชที่ซิงค์กับ ETL (`datagroup`), Aggregate Awareness (`aggregate_table`) และการตรวจสอบผ่าน System Activity',
          }),
          goalHeading: L({
            en: 'Optimization Goal: Scan Fewer Bytes & Serve High-Traffic KPIs Instantly',
            ko: '최적화 목표: 불필요한 풀스캔 차단 & 반복 조회 KPI 초고속 응답',
            th: 'เป้าหมายการปรับแต่ง: ลดการสแกนข้อมูลที่ไม่จำเป็นและตอบสนอง KPI หลักได้ทันที',
          }),
          goalBody: L({
            en: 'In BigQuery, every unpartitioned full-table scan costs both money and seconds. Looker gives you four high-leverage LookML levers—Partition Pruning, Smart Datagroup Caching, Aggregate Awareness, and Clustered PDTs—so dashboards stay fast without rewriting SQL.',
            ko: 'BigQuery에서는 파티션 필터가 없는 풀스캔 한 번이 비용과 지연 시간을 동시에 유발합니다. Looker의 4가지 핵심 최적화 기법(파티션 프루닝, Datagroup 캐싱, Aggregate Awareness, 클러스터링 PDT)을 적용하면 SQL을 다시 쓰지 않고도 비용과 속도를 모두 잡을 수 있습니다.',
            th: 'ใน BigQuery การสแกนทั้งตารางโดยไม่กรอง Partition ทำให้เสียทั้งค่าใช้จ่ายและเวลา Looker มี 4 กลไกหลักใน LookML ได้แก่ Partition Pruning, Datagroup Caching, Aggregate Awareness และ Clustered PDT ที่ช่วยลดต้นทุนและเพิ่มความเร็วโดยไม่ต้องแก้โค้ดแดชบอร์ด',
          }),
          conceptVisual: {
            title: L({
              en: 'Looker + BigQuery Optimization Stack: Cost & Latency Levers',
              ko: 'Looker + BigQuery 최적화 스택: 비용 절감 & 응답 속도 4단계',
              th: 'ลำดับชั้นการปรับแต่ง Looker + BigQuery: ลดต้นทุนและเร่งความเร็ว',
            }),
            stages: [
              {
                stepNumber: '1',
                eyebrow: L({ en: 'SCAN GUARDRAIL', ko: '풀스캔 차단', th: 'ป้องกันการสแกนเกินจำเป็น' }),
                title: 'Partition Pruning',
                bullets: [
                  L({ en: 'Enforce date filter via always_filter / sql_always_where', ko: 'always_filter로 날짜 파티션 필터 기본 강제', th: 'บังคับฟิลเตอร์วันที่ด้วย always_filter' }),
                  L({ en: 'Prevents accidental full-table BigQuery scans', ko: '실수로 전체 테이블을 스캔하는 비용 폭탄 방지', th: 'ป้องกันการสแกนตารางขนาดใหญ่โดยไม่ตั้งใจ' }),
                ],
                accent: 'slate',
              },
              {
                stepNumber: '2',
                eyebrow: L({ en: 'ZERO-COST HITS', ko: '캐시 적중', th: 'ใช้แคชไม่เสียค่าสแกน' }),
                title: 'Datagroup Caching',
                bullets: [
                  L({ en: 'sql_trigger checks warehouse freshness automatically', ko: 'sql_trigger로 ETL 적재 시점에 맞춰 캐시 갱신', th: 'ใช้ sql_trigger รีเฟรชแคชตามรอบ ETL' }),
                  L({ en: 'Repeat dashboard views cost \$0 in BigQuery', ko: '동일 쿼리 재조회 시 BigQuery 비용 0원 · 즉시 응답', th: 'การเปิดดูซ้ำไม่เสียค่าคิวรี BigQuery และโหลดทันที' }),
                ],
                accent: 'blue',
              },
              {
                stepNumber: '3',
                eyebrow: L({ en: 'SUB-SECOND ROLLUPS', ko: '사전 집계 라우팅', th: 'ตารางสรุปอัตโนมัติ' }),
                title: 'Aggregate Awareness',
                bullets: [
                  L({ en: 'Materialize tiny daily/monthly rollup tables in BQ', ko: '일/월 단위 초소형 집계 테이블을 BQ에 자동 생성', th: 'สร้างตารางสรุปรายวัน/เดือนขนาดเล็กใน BQ' }),
                  L({ en: 'Looker auto-routes queries from billions -> thousands of rows', ko: '수억 행 대신 수천 행 요약 테이블로 자동 라우팅', th: 'Looker เปลี่ยนเส้นทางคิวรีไปตารางสรุปอัตโนมัติ' }),
                ],
                accent: 'indigo',
              },
              {
                stepNumber: '4',
                eyebrow: L({ en: 'OBSERVABILITY', ko: '성능 모니터링', th: 'ติดตามประสิทธิภาพ' }),
                title: 'System Activity',
                bullets: [
                  L({ en: 'Audit slow tiles, cache hit rates & heavy schedules', ko: '느린 타일, 캐시 적중률, 무거운 스케줄 진단', th: 'ตรวจสอบกราฟที่ช้า อัตรา Cache Hit และ Schedule' }),
                  L({ en: 'Use BQ cluster_keys & partition_keys on PDTs', ko: 'PDT에 BigQuery partition_keys & cluster_keys 적용', th: 'ใส่ partition_keys และ cluster_keys บน PDT' }),
                ],
                accent: 'emerald',
              },
            ],
            footnote: L({
              en: 'Rule of thumb: Start with Partition Pruning + Datagroup Caching (minutes to add, biggest immediate BQ cost drop), then add Aggregate Awareness for your top 2–3 executive dashboards.',
              ko: '실무 팁: 먼저 Partition Pruning + Datagroup 캐싱으로 즉각적인 비용 절감을 확보한 뒤, 트래픽이 가장 높은 핵심 임원 대시보드 2~3개에 Aggregate Awareness를 추가하는 것이 가장 효율적입니다.',
              th: 'คำแนะนำ: เริ่มจาก Partition Pruning + Datagroup Caching เพื่อลดต้นทุนทันที แล้วค่อยเพิ่ม Aggregate Awareness ให้แดชบอร์ดที่มีคนเปิดดูบ่อยที่สุด 2–3 หน้า',
            }),
          },
          quickReference: {
            title: L({
              en: 'Optimization Cheat Sheet: Cost vs. Response Time',
              ko: '최적화 치트시트: BigQuery 비용 vs 응답 속도',
              th: 'ตารางสรุปเทคนิคปรับแต่ง: ต้นทุน BigQuery vs ความเร็ว',
            }),
            headers: [
              L({ en: 'LookML Technique', ko: 'LookML 기법', th: 'เทคนิค LookML' }),
              L({ en: 'Primary Impact', ko: '핵심 효과', th: 'ผลลัพธ์หลัก' }),
              L({ en: 'When to Apply', ko: '적용 시점', th: 'ควรใช้เมื่อไหร่' }),
            ],
            rows: [
              {
                objectName: 'always_filter',
                whatItIs: L({
                  en: 'Forces a default date filter (e.g., last 90 days) on an Explore to enable BigQuery partition pruning.',
                  ko: 'Explore에 기본 날짜 필터(예: 최근 90일)를 강제해 BigQuery 파티션 프루닝을 보장합니다.',
                  th: 'บังคับฟิลเตอร์วันที่เริ่มต้นบน Explore เพื่อให้ BigQuery ทำ Partition Pruning เสมอ',
                }),
                whenToUseIt: L({
                  en: 'Any large date-partitioned fact table (>10M rows) where unbounded scans are expensive.',
                  ko: '천만 행 이상의 대형 날짜 파티션 테이블에서 풀스캔을 막아야 할 때.',
                  th: 'ตาราง Fact ขนาดใหญ่ที่แบ่ง Partition ตามวันที่เพื่อลดค่าสแกน',
                }),
              },
              {
                objectName: 'datagroup + persist_with',
                whatItIs: L({
                  en: 'Aligns Looker query cache invalidation with your actual ETL load via `sql_trigger` instead of arbitrary timers.',
                  ko: '`sql_trigger`로 실제 ETL 적재 완료 시점에 맞춰 캐시를 갱신해 캐시 적중률을 극대화합니다.',
                  th: 'ซิงค์การล้างแคชกับรอบ ETL จริงด้วย `sql_trigger` เพื่อเพิ่มอัตรา Cache Hit',
                }),
                whenToUseIt: L({
                  en: 'Every production model — eliminates redundant BigQuery queries between ETL runs.',
                  ko: '모든 프로덕션 모델 — ETL 사이에 반복 발생하는 중복 BigQuery 비용을 0으로 줄입니다.',
                  th: 'ทุก Model บน Production เพื่อลดคิวรีซ้ำซ้อนระหว่างรอบ ETL',
                }),
              },
              {
                objectName: 'aggregate_table',
                whatItIs: L({
                  en: 'Pre-aggregates high-traffic dimension/measure combos in BigQuery; Looker transparently rewrites queries to hit it.',
                  ko: '자주 조회되는 Dimension/Measure 조합을 미리 집계해 두고 Looker가 자동으로 경량 테이블을 조회합니다.',
                  th: 'สร้างตารางสรุปล่วงหน้าใน BigQuery และ Looker จะสลับไปใช้ตารางนี้อัตโนมัติ',
                }),
                whenToUseIt: L({
                  en: 'Slow executive dashboards (>5s load) querying granular event/order tables.',
                  ko: '로딩이 5초 이상 걸리는 핵심 대시보드나 억 단위 이벤트/주문 테이블 집계 시.',
                  th: 'แดชบอร์ดผู้บริหารที่โหลดช้า (>5 วินาที) จากตารางข้อมูลดิบขนาดใหญ่',
                }),
              },
              {
                objectName: 'PDT partition_keys & cluster_keys',
                whatItIs: L({
                  en: 'Writes Persistent Derived Tables as native BigQuery partitioned & clustered tables.',
                  ko: 'PDT를 BigQuery 네이티브 파티션·클러스터 테이블로 물리화하여 조인/필터 속도를 높입니다.',
                  th: 'สร้าง PDT เป็นตาราง BigQuery ที่มี Partition และ Cluster เพื่อเร่งความเร็ว',
                }),
                whenToUseIt: L({
                  en: 'Multi-table derived tables or NDT rollups queried across regions/categories.',
                  ko: '복잡한 다중 조인 파생 테이블이나 카테고리/지역별 필터가 잦은 NDT 구축 시.',
                  th: 'Derived Table ที่มีการ Join ซับซ้อนหรือกรองตามหมวดหมู่/ภูมิภาคบ่อยๆ',
                }),
              },
            ],
          },
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Aggregate Awareness in Looker (Cut BQ Scans & Latency)',
                ko: 'Looker Aggregate Awareness 공식 가이드',
                th: 'คู่มือ Aggregate Awareness ใน Looker',
              }),
              url: 'https://cloud.google.com/looker/docs/aggregate_awareness',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Caching Queries & Configuring Datagroups',
                ko: '쿼리 캐싱 및 Datagroup 구성 가이드',
                th: 'การแคชคิวรีและการตั้งค่า Datagroup',
              }),
              url: 'https://cloud.google.com/looker/docs/caching',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Best Practices: Optimizing Looker Performance',
                ko: 'Looker 성능 최적화 베스트 프랙티스',
                th: 'แนวทางปฏิบัติที่ดีในการเพิ่มประสิทธิภาพ Looker',
              }),
              url: 'https://cloud.google.com/looker/docs/best-practices/how-to-optimize-looker-performance',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Caching & Datagroups Deep Dive',
                ko: 'Looker 캐싱 및 Datagroup 심화 영상',
                th: 'เจาะลึก Looker Caching และ Datagroups',
              }),
              url: 'https://youtu.be/xG4Yyfwuf-8',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Aggregate Tables Deep Dive',
                ko: 'Looker Aggregate Tables 심화 가이드',
                th: 'เจาะลึก Looker Aggregate Tables',
              }),
              url: 'https://youtu.be/JXJfmVgcGFQ',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Looker Derived Tables (NDT / SQL DT / PDT) Deep Dive',
                ko: 'Looker Derived Tables(NDT/SQL/PDT) 심화 영상',
                th: 'เจาะลึก Looker Derived Tables (NDT / PDT)',
              }),
              url: 'https://youtu.be/y2d4YCoQcvI',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'manual_only',
          verificationHint: L({
            en: 'Inspect System Activity Query History in Split-Screen and review the LookML optimization patterns, then click "Mark Step Complete".',
            ko: 'Split-Screen에서 System Activity 쿼리 이력을 확인하고 LookML 최적화 패턴을 점검한 뒤 완료 표시를 누르세요.',
            th: 'ตรวจสอบประวัติคิวรีใน System Activity แบบแบ่งหน้าจอและทบทวนโค้ด LookML จากนั้นคลิก "ทำเครื่องหมายว่าเสร็จสิ้น"',
          }),
          buildActions: (assets) => [
            {
              label: L({
                en: 'Audit Slow Queries (System Activity)',
                ko: '느린 쿼리 진단 (System Activity)',
                th: 'ตรวจสอบคิวรีที่ช้า (System Activity)',
              }),
              path: '/explore/system__activity/history',
              variant: 'primary',
            },
            {
              label: assets.projectId
                ? L({ en: `Open IDE: ${assets.projectName}`, ko: `IDE 열기: ${assets.projectName}`, th: `เปิด IDE: ${assets.projectName}` })
                : L({ en: 'Open LookML Projects', ko: 'LookML 프로젝트 열기', th: 'เปิดโปรเจกต์ LookML' }),
              path: assets.projectId ? `/projects/${assets.projectId}/files` : '/projects',
              variant: 'secondary',
            },
          ],
          buildWalkthrough: (assets) => {
            const baseDim = assets.baseViewDimField || 'status';
            const baseCount = assets.baseViewCountMeasure || 'count';
            const timeDimRaw = assets.sampleDimensions[0] || `${assets.baseView}.created_month`;
            return [
              {
                title: L({
                  en: 'Enforce BigQuery Partition Pruning & ETL-Synced Caching',
                  ko: 'BigQuery 파티션 프루닝(`always_filter`) & ETL 연동 `datagroup` 적용',
                  th: 'บังคับ Partition Pruning (`always_filter`) และแคชแบบซิงค์ ETL (`datagroup`)',
                }),
                body: L({
                  en: `In "${assets.modelName}.model.lkml", tie your \`datagroup\` to an actual warehouse freshness check (\`sql_trigger\`) and add \`always_filter\` on \`explore: ${assets.exploreName}\` so users default to a bounded date window instead of scanning the entire table.`,
                  ko: `"${assets.modelName}.model.lkml"에서 \`datagroup\`에 실제 테이블 최신 적재 시각을 확인하는 \`sql_trigger\`를 연결하고, \`explore: ${assets.exploreName}\`에 \`always_filter\`를 추가해 기본 조회 범위를 제한하세요.`,
                  th: `ใน "${assets.modelName}.model.lkml" ให้ผูก \`datagroup\` กับ \`sql_trigger\` เพื่อตรวจความสดใหม่ของตาราง และใส่ \`always_filter\` ใน \`explore: ${assets.exploreName}\` เพื่อป้องกันการสแกนทั้งตาราง`,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.modelName}.model.lkml`,
                  code: `datagroup: ${assets.modelName}_etl_freshness {
  sql_trigger: SELECT MAX(DATE(created_at)) FROM \`your_project.your_dataset.${assets.baseView}\` ;;
  max_cache_age: "24 hours"
}

persist_with: ${assets.modelName}_etl_freshness

explore: ${assets.exploreName} {
  always_filter: {
    filters: [${timeDimRaw}: "90 days"]
  }
}`,
                },
              },
              {
                title: L({
                  en: 'Accelerate Executive Dashboards with Aggregate Awareness',
                  ko: 'Aggregate Awareness(`aggregate_table`)로 핵심 대시보드 초고속화',
                  th: 'เร่งความเร็วแดชบอร์ดหลักด้วย Aggregate Awareness (`aggregate_table`)',
                }),
                body: L({
                  en: `Add an \`aggregate_table\` inside \`explore: ${assets.exploreName}\` (Tip: open any Dashboard -> Gear menu -> "Get LookML" -> "Aggregate Table" and Looker auto-generates this exact block for you!). Combine with BigQuery \`cluster_keys\` for ultra-fast filtered queries.`,
                  ko: `\`explore: ${assets.exploreName}\` 안에 \`aggregate_table\`을 추가하세요. (꿀팁: 대시보드 우측 상단 메뉴(⋮) → "Get LookML" → "Aggregate Table"을 누르면 Looker가 해당 대시보드에 딱 맞는 코드를 자동 생성해 줍니다!)`,
                  th: `เพิ่ม \`aggregate_table\` ใน \`explore: ${assets.exploreName}\` (เคล็ดลับ: เปิดแดชบอร์ด → เมนูจุดสามจุด → "Get LookML" → "Aggregate Table" เพื่อให้ Looker สร้างโค้ดให้โดยอัตโนมัติ!)`,
                }),
                codeSnippet: {
                  language: 'lkml',
                  filename: `${assets.modelName}.model.lkml`,
                  code: `explore: +${assets.exploreName} {
  aggregate_table: rollup_monthly_summary {
    query: {
      dimensions: [${timeDimRaw}, ${assets.baseView}.${baseDim}]
      measures: [${assets.baseView}.${baseCount}]
      timeframe: "12 months"
    }
    materialization: {
      datagroup_trigger: ${assets.modelName}_etl_freshness
      cluster_keys: ["${baseDim}"]
    }
  }
}`,
                },
              },
              {
                title: L({
                  en: 'Audit Real Slow Queries & Cache Hit Rate in System Activity',
                  ko: 'System Activity에서 실제 느린 쿼리 & 캐시 적중률 진단하기',
                  th: 'ตรวจสอบคิวรีที่ช้าและอัตรา Cache Hit จริงใน System Activity',
                }),
                body: L({
                  en: 'Click "Audit Slow Queries (System Activity)" above (opens in Split-Screen!). Select "History > Created Date", "Query > Model", "History > Result Source" (to see Cache vs. Query hits), and "History > Average Runtime in Seconds" to pinpoint which dashboards need caching or aggregate tables most.',
                  ko: '위 "느린 쿼리 진단 (System Activity)" 버튼을 눌러 Split-Screen에서 열어보세요! "History > Created Date", "Query > Model", "History > Result Source"(Cache 적중 vs DB 쿼리 비율 확인), "History > Average Runtime in Seconds"를 선택해 가장 느리고 비용이 큰 대시보드를 바로 찾아낼 수 있습니다.',
                  th: 'คลิก "ตรวจสอบคิวรีที่ช้า (System Activity)" ด้านบน (เปิดแบบ Split-Screen!) เลือก "History > Created Date", "Query > Model", "History > Result Source" (ดูสัดส่วน Cache vs Query) และ "History > Average Runtime in Seconds" เพื่อหาจุดที่ควรปรับปรุงก่อน',
                }),
              },
            ];
          },
        },
        {
          id: 'dev-5',
          trackId: 'developer',
          shortLabel: 'PART 6',
          sidebarTitle: L({
            en: 'Part 6: LookML Validation, Content Validator & Deployment',
            ko: 'Part 6: LookML 0에러 검증, Content Validator & 배포',
            th: 'Part 6: LookML Validation, Content Validator และการ Deploy',
          }),
          title: L({
            en: 'LookML Validation, Content Validator & Deploying to Production',
            ko: 'LookML 0에러 검증, Content Validator 점검 및 프로덕션 배포',
            th: 'ตรวจสอบ LookML ไร้ข้อผิดพลาด, Content Validator และ Deploy สู่ Production',
          }),
          durationMins: 15,
          points: 15,
          summary: L({
            en: 'Run the LookML Validator to confirm zero compiler errors, check downstream dashboards with the Content Validator, and commit/deploy your branch safely.',
            ko: 'LookML Validator로 문법·참조 에러가 0건인지 확인하고, Content Validator로 기존 대시보드 영향도를 점검한 뒤 안전하게 커밋·배포합니다.',
            th: 'รัน LookML Validator เพื่อยืนยันว่าไม่มี Error ตรวจสอบผลกระทบต่อแดชบอร์ดด้วย Content Validator แล้ว Commit และ Deploy อย่างปลอดภัย',
          }),
          goalHeading: L({
            en: 'Ship Zero-Error, Zero-Breakage Semantic Layer Changes',
            ko: '에러 0건, 대시보드 깨짐 0건으로 프로덕션 배포하기',
            th: 'ส่งมอบการเปลี่ยนแปลง Semantic Layer แบบไร้ Error และไม่กระทบแดชบอร์ดเดิม',
          }),
          goalBody: L({
            en: 'Always run both the LookML Validator (syntax & join checks) and Content Validator (checks if any existing Looks/Dashboards break) before deploying to production.',
            ko: '프로덕션 배포 전에는 항상 LookML Validator(코드·조인 검증)와 Content Validator(기존 Look/대시보드 깨짐 여부 확인) 두 가지를 모두 통과시켜야 합니다.',
            th: 'ควรรันทั้ง LookML Validator และ Content Validator ก่อน Deploy ขึ้น Production ทุกครั้ง เพื่อมั่นใจว่าไม่มีกราฟหรือแดชบอร์ดเดิมเสียหาย',
          }),
          resources: [
            {
              kind: 'doc',
              title: L({
                en: 'Validating LookML & Running Content Validator',
                ko: 'LookML 검증 및 Content Validator 사용법',
                th: 'การใช้งาน LookML Validator และ Content Validator',
              }),
              url: 'https://cloud.google.com/looker/docs/content-validation',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'doc',
              title: L({
                en: 'Deploying Changes to Production',
                ko: '프로덕션 배포 및 Git 워크플로우',
                th: 'การ Deploy การเปลี่ยนแปลงขึ้น Production',
              }),
              url: 'https://cloud.google.com/looker/docs/version-control-and-deploying-changes',
              source: 'Google Cloud Docs',
            },
            {
              kind: 'video',
              title: L({
                en: 'Continuous Integration (CI) for LookML',
                ko: 'LookML 지속적 통합(Continuous Integration) 가이드',
                th: 'การทำ Continuous Integration (CI) สำหรับ LookML',
              }),
              url: 'https://youtu.be/Pd77rcA6FfA',
              source: '@emea-looker-ce',
            },
            {
              kind: 'video',
              title: L({
                en: 'Content Certification in Looker',
                ko: 'Looker 콘텐츠 인증(Content Certification) 가이드',
                th: 'การรับรองคอนเทนต์ (Content Certification) ใน Looker',
              }),
              url: 'https://www.youtube.com/watch?v=zPxc8LXxKMk',
              source: '@emea-looker-ce',
            },
          ],
          verificationRule: 'project_validated_zero_errors',
          verificationHint: L({
            en: 'Sync Status runs the Looker `validate_project` API against your selected project and awards 15 pts when 0 errors are returned!',
            ko: 'Looker `validate_project` API를 실행해 선택한 프로젝트의 LookML 에러가 0건이면 자동으로 15점을 부여합니다!',
            th: 'ระบบจะรัน `validate_project` API บนโปรเจกต์ที่คุณเลือก และมอบ 15 คะแนนทันทีเมื่อพบ 0 errors!',
          }),
          buildActions: (assets) => [
            {
              label: assets.projectId
                ? L({ en: `Open IDE: ${assets.projectName}`, ko: `IDE 열기: ${assets.projectName}`, th: `เปิด IDE: ${assets.projectName}` })
                : L({ en: 'Open LookML Projects', ko: 'LookML 프로젝트 열기', th: 'เปิดโปรเจกต์ LookML' }),
              path: assets.projectId ? `/projects/${assets.projectId}/files` : '/projects',
              variant: 'primary',
            },
            {
              label: L({ en: 'Open Content Validator', ko: 'Content Validator 열기', th: 'เปิด Content Validator' }),
              path: '/content_validation',
              variant: 'secondary',
            },
          ],
          buildWalkthrough: (assets) => [
            {
              title: L({
                en: `Run LookML Validator on "${assets.projectName}"`,
                ko: `"${assets.projectName}"에서 LookML Validator 실행`,
                th: `รัน LookML Validator บน "${assets.projectName}"`,
              }),
              body: L({
                en: `In the LookML IDE for "${assets.projectName}", click "Validate LookML" in the top-right panel and resolve any red errors until 0 errors remain.`,
                ko: `"${assets.projectName}" IDE 우측 상단의 "Validate LookML" 버튼을 눌러 빨간색 에러가 0건이 될 때까지 수정하세요.`,
                th: `ใน LookML IDE ของ "${assets.projectName}" คลิก "Validate LookML" มุมขวาบน และแก้ไขข้อผิดพลาดสีแดงทั้งหมดจนเหลือ 0 errors`,
              }),
            },
            {
              title: L({
                en: 'Check Downstream Impact & Commit',
                ko: 'Content Validator 확인 및 Git 커밋',
                th: 'ตรวจ Content Validator และ Commit โค้ด',
              }),
              body: L({
                en: 'Run the Content Validator to verify no existing dashboards broke, commit your changes in Git, then click "Verify via Looker API" below to complete the Developer Track!',
                ko: 'Content Validator로 기존 대시보드에 문제가 없는지 확인하고 Git에 커밋하세요. 그다음 아래 "Looker API로 자동 검증"을 눌러 Developer 트랙을 완주하세요!',
                th: 'รัน Content Validator เพื่อยืนยันว่าไม่มีแดชบอร์ดใดเสียหาย ทำการ Commit ใน Git แล้วคลิก "ตรวจสอบผ่าน Looker API" ด้านล่างเพื่อจบแทร็ก Developer!',
              }),
            },
          ],
        },
      ],
    },
    getAdminTrack(locale),
  ];
}

export function getTrackById(locale: Locale, trackId: TrackId): LabTrack {
  const tracks = getLabTracks(locale);
  return tracks.find((t) => t.id === trackId) ?? tracks[0];
}
