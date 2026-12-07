import type { LabTrack, Locale } from '../types/lab';

type LocalizedText = Record<Locale, string>;

function pick(locale: Locale, text: LocalizedText): string {
  return text[locale] || text.en;
}

export function getAdminTrack(locale: Locale): LabTrack {
  const L = (text: LocalizedText) => pick(locale, text);

  return {
    id: 'admin',
    badgeLabel: L({
      en: 'Looker Admins & Platform Setup',
      ko: 'Looker 관리자 & 플랫폼 설정',
      th: 'ผู้ดูแลระบบ Looker และการตั้งค่าแพลตฟอร์ม',
    }),
    sectionLabel: L({
      en: 'LOOKER ADMINS',
      ko: 'LOOKER 관리자 트랙',
      th: 'ผู้ดูแลระบบ LOOKER',
    }),
    durationLabel: L({ en: '60 mins', ko: '60분', th: '60 นาที' }),
    audienceLabel: L({
      en: 'Looker Admins, Cloud Architects & Platform Engineers',
      ko: 'Looker 관리자, 클라우드 아키텍트 및 플랫폼 엔지니어',
      th: 'ผู้ดูแลระบบ Looker, Cloud Architect และ Platform Engineer',
    }),
    title: L({
      en: 'Looker Admins: Instance Security, Connections, RBAC & Governance',
      ko: 'Looker 관리자: 인스턴스 보안, BigQuery 연결, 권한(RBAC) & 거버넌스',
      th: 'ผู้ดูแลระบบ Looker: ความปลอดภัย การเชื่อมต่อ BigQuery สิทธิ์ RBAC และธรรมาภิบาล',
    }),
    subtitle: L({
      en: 'Self-Paced Admin Track · BigQuery & OAuth Connections, Users & Roles, User Attributes (RLS/CLS), Conversational Analytics & Extensions',
      ko: '단계별 관리자 트랙 · BigQuery & OAuth 연결, 사용자·역할·모델셋, User Attributes(RLS/CLS), AI 활성화 & 마켓플레이스 확장앱',
      th: 'แทร็กผู้ดูแลระบบ · เชื่อมต่อ BigQuery & OAuth, ผู้ใช้และบทบาท, User Attributes (RLS/CLS), เปิดใช้ AI และ Extensions',
    }),
    description: L({
      en: 'Configure a secure, enterprise-ready Looker instance from day one: BigQuery & OAuth viewer credentials, least-privilege Roles, User Attributes for Row/Column security, Conversational Analytics, and Marketplace Extensions.',
      ko: '엔터프라이즈 환경에 맞는 Looker 인스턴스를 처음부터 안전하게 구성합니다. BigQuery/OAuth 연결, 최소 권한 역할(Role), 행·열 보안용 User Attributes, Conversational Analytics 및 마켓플레이스 확장앱 관리까지 다룹니다.',
      th: 'ตั้งค่าอินสแตนซ์ Looker ระดับองค์กรให้ปลอดภัยตั้งแต่วันแรก ทั้งการเชื่อมต่อ BigQuery & OAuth, สิทธิ์ตามบทบาท (Roles), User Attributes สำหรับ RLS/CLS, Conversational Analytics และ Extensions',
    }),
    totalPoints: 100,
    accentColor: 'emerald',
    parts: [
      {
        id: 'admin-1',
        trackId: 'admin',
        shortLabel: 'PART 1',
        sidebarTitle: L({
          en: 'Part 1: Instance Architecture & BigQuery Connection Security',
          ko: 'Part 1: 인스턴스 아키텍처 & BigQuery 연결 보안',
          th: 'Part 1: สถาปัตยกรรมอินสแตนซ์และความปลอดภัยการเชื่อมต่อ BigQuery',
        }),
        title: L({
          en: 'Instance Architecture, BigQuery Connections & OAuth Viewer Credentials',
          ko: 'Looker Core 인스턴스 구성, BigQuery 연결 및 OAuth 뷰어 인증',
          th: 'โครงสร้าง Looker Core, การเชื่อมต่อ BigQuery และ OAuth Viewer Credentials',
        }),
        durationMins: 15,
        points: 25,
        summary: L({
          en: 'Understand how Looker Core connects to BigQuery (billing project vs. data project), compare Service Account vs. OAuth Viewer Credentials, and verify your database connections using SQL Runner.',
          ko: 'Looker Core와 BigQuery 간 연결 구조(과금 프로젝트 vs 데이터 프로젝트)를 이해하고, 서비스 계정(Service Account)과 사용자별 OAuth 인증의 차이를 파악한 뒤 SQL Runner로 연결을 검증합니다.',
          th: 'ทำความเข้าใจการเชื่อมต่อ Looker Core กับ BigQuery (Billing Project vs Data Project) เปรียบเทียบ Service Account กับ OAuth และทดสอบผ่าน SQL Runner',
        }),
        goalHeading: L({
          en: 'Admin Goal: Secure, Auditable Warehouse Connectivity From Day One',
          ko: '관리자 목표: 첫날부터 안전하고 감사 가능한 웨어하우스 연결 구성',
          th: 'เป้าหมายผู้ดูแลระบบ: เชื่อมต่อคลังข้อมูลอย่างปลอดภัยและตรวจสอบได้ตั้งแต่วันแรก',
        }),
        goalBody: L({
          en: 'In Looker + BigQuery architectures, you can route queries through a shared Service Account (simplest for PDTs and caching) or per-user OAuth Viewer Credentials (so BigQuery enforces each user’s own IAM & row-level policies natively).',
          ko: 'Looker + BigQuery 연동 시 공용 서비스 계정(PDT와 캐싱에 최적) 또는 사용자별 OAuth 인증(BigQuery IAM·행 수준 정책을 사용자 단위로 그대로 적용) 방식을 목적에 맞게 선택할 수 있습니다.',
          th: 'ในการเชื่อมต่อ Looker กับ BigQuery คุณสามารถเลือกใช้ Service Account กลาง (เหมาะกับ PDT และแคช) หรือ OAuth รายบุคคล (ให้ BigQuery บังคับใช้สิทธิ์ IAM ของผู้ใช้แต่ละคนโดยตรง)',
        }),
        conceptVisual: {
          title: L({
            en: 'Looker Admin Governance Stack: Connections -> Identity -> Security -> Platform',
            ko: 'Looker 관리자 거버넌스 스택: 연결 → 사용자/역할 → 보안 → 플랫폼 운영',
            th: 'โครงสร้างการดูแลระบบ Looker: การเชื่อมต่อ → สิทธิ์ผู้ใช้ → ความปลอดภัย → แพลตฟอร์ม',
          }),
          stages: [
            {
              stepNumber: '1',
              eyebrow: L({ en: 'WAREHOUSE', ko: '웨어하우스 연결', th: 'เชื่อมต่อคลังข้อมูล' }),
              title: 'Connections & OAuth',
              bullets: [
                L({ en: 'BigQuery Billing + Data project separation', ko: 'BigQuery 과금 프로젝트와 데이터 프로젝트 분리', th: 'แยก Billing Project และ Data Project ใน BigQuery' }),
                L({ en: 'Service Account or Per-User OAuth credentials', ko: '서비스 계정 또는 사용자별 OAuth 인증 선택', th: 'เลือกใช้ Service Account หรือ OAuth รายบุคคล' }),
              ],
              accent: 'slate',
            },
            {
              stepNumber: '2',
              eyebrow: L({ en: 'ACCESS CONTROL', ko: '접근 제어', th: 'ควบคุมสิทธิ์' }),
              title: 'Groups & Roles',
              bullets: [
                L({ en: 'Role = Permission Set + Model Set', ko: 'Role = Permission Set(기능) + Model Set(데이터)', th: 'Role = Permission Set + Model Set' }),
                L({ en: 'Assign roles to Groups (IdP/SSO), not individuals', ko: '개별 사용자 대신 SSO/IdP 그룹 단위로 역할 부여', th: 'กำหนด Role ให้ Group (SSO/IdP) แทนรายบุคคล' }),
              ],
              accent: 'blue',
            },
            {
              stepNumber: '3',
              eyebrow: L({ en: 'DATA SECURITY', ko: '데이터 보안', th: 'ความปลอดภัยข้อมูล' }),
              title: 'RLS, CLS & Multi-Tenant',
              bullets: [
                L({ en: 'User Attributes drive access_filter (RLS)', ko: 'User Attributes로 행 수준 보안(RLS) 제어', th: 'ใช้ User Attributes ควบคุม Row-Level Security' }),
                L({ en: 'access_grant protects sensitive PII columns (CLS)', ko: 'access_grant로 민감 컬럼(CLS) 보호', th: 'ใช้ access_grant ปกป้องคอลัมน์ข้อมูลสำคัญ (CLS)' }),
              ],
              accent: 'indigo',
            },
            {
              stepNumber: '4',
              eyebrow: L({ en: 'OPERATIONS', ko: '플랫폼 운영', th: 'การบริหารแพลตฟอร์ม' }),
              title: 'AI, Extensions & Audit',
              bullets: [
                L({ en: 'Enable Conversational Analytics & permissions', ko: 'Conversational Analytics 활성화 및 권한 설정', th: 'เปิดใช้ Conversational Analytics และกำหนดสิทธิ์' }),
                L({ en: 'Marketplace Extensions + System Activity monitoring', ko: '마켓플레이스 확장앱 설치 & System Activity 모니터링', th: 'ติดตั้ง Extensions และติดตามผ่าน System Activity' }),
              ],
              accent: 'emerald',
            },
          ],
          footnote: L({
            en: 'Best practice: Always bind Roles and User Attributes to Groups synced from your Identity Provider (Google Workspace, Okta, Entra ID) so onboarding and offboarding happen automatically.',
            ko: '권장 원칙: Role과 User Attribute는 개별 계정이 아닌 IdP(Google Workspace, Okta, Entra ID 등)와 동기화된 그룹(Group)에 할당해야 입·퇴사 시 권한 관리가 자동화됩니다.',
            th: 'แนวทางปฏิบัติที่ดี: ผูก Role และ User Attribute เข้ากับ Group จาก IdP (Google Workspace, Okta, Entra ID) เพื่อให้จัดการสิทธิ์พนักงานเข้า-ออกอัตโนมัติ',
          }),
        },
        quickReference: {
          title: L({
            en: 'BigQuery Connection Options Comparison',
            ko: 'BigQuery 연결 인증 방식 비교',
            th: 'เปรียบเทียบวิธีเชื่อมต่อ BigQuery',
          }),
          headers: [
            L({ en: 'Auth Mode', ko: '인증 방식', th: 'รูปแบบการยืนยันตัวตน' }),
            L({ en: 'How It Works', ko: '동작 방식', th: 'หลักการทำงาน' }),
            L({ en: 'Best For', ko: '적합한 경우', th: 'เหมาะสำหรับ' }),
          ],
          rows: [
            {
              objectName: 'Service Account',
              whatItIs: L({
                en: 'All Looker queries run under one GCP Service Account with dedicated BigQuery IAM roles.',
                ko: '모든 Looker 쿼리가 지정된 단일 GCP 서비스 계정 권한으로 실행됩니다.',
                th: 'คิวรีทั้งหมดรันผ่าน GCP Service Account กลางชุดเดียว',
              }),
              whenToUseIt: L({
                en: 'Standard BI workloads, PDT builds, Aggregate Tables, and scheduled deliveries.',
                ko: '일반 BI 워크로드, PDT 빌드, Aggregate Table, 정기 스케줄 발송.',
                th: 'งาน BI ทั่วไป, การสร้าง PDT, Aggregate Table และการตั้งเวลาส่งรายงาน',
              }),
            },
            {
              objectName: 'OAuth (Viewer Credentials)',
              whatItIs: L({
                en: 'Each Looker user authenticates with their own Google identity; BigQuery enforces per-user IAM.',
                ko: '각 사용자가 본인 Google 계정으로 인증하며 BigQuery가 사용자별 IAM 권한을 직접 적용합니다.',
                th: 'ผู้ใช้แต่ละคนยืนยันตัวตนด้วยบัญชี Google ของตนเอง ให้ BigQuery คุมสิทธิ์รายคน',
              }),
              whenToUseIt: L({
                en: 'Strict BigQuery-native row/column governance where every query must carry the end user’s identity.',
                ko: 'BigQuery 자체 행·열 보안 정책과 사용자별 쿼리 감사 로그가 필수인 환경.',
                th: 'องค์กรที่ต้องการคุมสิทธิ์ระดับแถว/คอลัมน์บน BigQuery ตามตัวตนผู้ใช้จริง',
              }),
            },
          ],
        },
        resources: [
          {
            kind: 'video',
            title: L({
              en: 'Create a Looker Core Instance with Public IP',
              ko: 'Public IP로 Looker Core 인스턴스 생성하기',
              th: 'การสร้าง Looker Core Instance แบบ Public IP',
            }),
            url: 'https://youtu.be/2pai5XI_sEA',
            source: '@emea-looker-ce',
          },
          {
            kind: 'video',
            title: L({
              en: 'Create a BigQuery Connection (Billing, Data & SQL Test)',
              ko: 'BigQuery 연결 구성 (과금/데이터 프로젝트 & SQL 테스트)',
              th: 'การเชื่อมต่อ BigQuery (Billing, Data และทดสอบ SQL)',
            }),
            url: 'https://youtu.be/rUMKzlFlXjM',
            source: '@emea-looker-ce',
          },
          {
            kind: 'video',
            title: L({
              en: 'Looker Viewer Credentials (OAuth Setup for BigQuery)',
              ko: 'BigQuery OAuth 뷰어 인증 설정 가이드',
              th: 'การตั้งค่า OAuth Viewer Credentials สำหรับ BigQuery',
            }),
            url: 'https://youtu.be/uDGGgsnegqA',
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
        verificationRule: 'admin_has_connection',
        verificationHint: L({
          en: 'Sync Status checks the Looker API (`all_connections`) to verify at least 1 database connection is configured.',
          ko: 'Looker API(`all_connections`)로 데이터베이스 연결이 1개 이상 구성되어 있는지 자동 확인합니다.',
          th: 'ระบบจะตรวจสอบผ่าน Looker API (`all_connections`) ว่ามีการเชื่อมต่อฐานข้อมูลอย่างน้อย 1 รายการ',
        }),
        buildActions: () => [
          {
            label: L({ en: 'Open Admin -> Connections', ko: 'Admin → DB 연결 관리 열기', th: 'เปิด Admin → Connections' }),
            path: '/admin/connections',
            variant: 'primary',
          },
          {
            label: L({ en: 'Open SQL Runner', ko: 'SQL Runner 열기', th: 'เปิด SQL Runner' }),
            path: '/sql',
            variant: 'secondary',
          },
        ],
        buildWalkthrough: () => [
          {
            title: L({
              en: 'Audit Existing Connections & PDT Temp Dataset',
              ko: '기존 DB 연결 및 PDT 임시 데이터셋 점검',
              th: 'ตรวจสอบการเชื่อมต่อที่มีอยู่และ PDT Temp Dataset',
            }),
            body: L({
              en: 'Open "Admin -> Connections" and click "Test" on your BigQuery connection. Verify that "Persistent Derived Tables" (PDT) is enabled with a dedicated scratch dataset if developers will build PDTs or Aggregate Tables.',
              ko: '"Admin → Connections"에서 BigQuery 연결의 "Test" 버튼을 눌러 모든 항목이 통과하는지 확인하세요. 개발자가 PDT나 Aggregate Table을 사용할 예정이라면 전용 Temp Dataset과 함께 PDT 옵션이 켜져 있는지 점검하세요.',
              th: 'เปิด "Admin → Connections" แล้วกด "Test" บน BigQuery Connection ตรวจสอบว่าเปิดใช้งาน Persistent Derived Tables (PDT) พร้อมกำหนด Temp Dataset แล้วหากนักพัฒนาจะสร้าง PDT หรือ Aggregate Table',
            }),
          },
          {
            title: L({
              en: 'Verify Query Execution in SQL Runner',
              ko: 'SQL Runner에서 라이브 쿼리 실행 테스트',
              th: 'ทดสอบรันคิวรีจริงใน SQL Runner',
            }),
            body: L({
              en: 'Open SQL Runner (/sql), pick your connection, and run a lightweight metadata query (e.g., `SELECT 1`) to confirm latency and permissions end to end.',
              ko: 'SQL Runner(/sql)에서 연결을 선택하고 가벼운 테스트 쿼리(`SELECT 1`)를 실행해 응답 속도와 권한을 최종 확인하세요.',
              th: 'เปิด SQL Runner (/sql) เลือก Connection ของคุณแล้วรันคำสั่ง `SELECT 1` เพื่อยืนยันการเชื่อมต่อและสิทธิ์การใช้งาน',
            }),
          },
        ],
      },
      {
        id: 'admin-2',
        trackId: 'admin',
        shortLabel: 'PART 2',
        sidebarTitle: L({
          en: 'Part 2: Users, Groups, Roles & Model Sets (RBAC)',
          ko: 'Part 2: 사용자, 그룹, 역할(Roles) & 모델셋 구성',
          th: 'Part 2: ผู้ใช้ กลุ่ม บทบาท (Roles) และ Model Sets',
        }),
        title: L({
          en: 'Looker Core User Management, Roles, Permission Sets & Model Sets',
          ko: '사용자 온보딩 및 최소 권한 기반 Role(Permission Set + Model Set) 설계',
          th: 'การจัดการผู้ใช้, Permission Sets, Model Sets และ Roles',
        }),
        durationMins: 15,
        points: 25,
        summary: L({
          en: 'Design clean Role-Based Access Control (RBAC): separate Viewers, Explorers, LookML Developers, and Admins by combining Permission Sets with Model Sets and assigning them to Groups.',
          ko: 'Viewer, Explorer, LookML Developer, Admin 페르소나별로 기능 권한(Permission Set)과 데이터 범위(Model Set)를 조합해 깔끔한 RBAC 체계를 구성합니다.',
          th: 'ออกแบบระบบควบคุมสิทธิ์ (RBAC) แยกตามกลุ่มผู้ใช้ (Viewer, Explorer, Developer, Admin) โดยผสาน Permission Set เข้ากับ Model Set และกำหนดให้ Group',
        }),
        goalHeading: L({
          en: 'Admin Goal: Least-Privilege Access Without Permission Sprawl',
          ko: '관리자 목표: 권한 남용 없는 깔끔한 최소 권한 체계 구축',
          th: 'เป้าหมายผู้ดูแลระบบ: กำหนดสิทธิ์เท่าที่จำเป็นอย่างเป็นระบบ',
        }),
        goalBody: L({
          en: 'In Looker, a Role pairs WHAT a user can do (Permission Set: e.g., `explore`, `save_content`, `develop`) with WHICH data models they can touch (Model Set). Always assign Roles to Groups rather than individual users.',
          ko: 'Looker에서 Role은 사용자가 할 수 있는 행동(Permission Set: `explore`, `save_content`, `develop` 등)과 접근 가능한 데이터 모델(Model Set)의 조합입니다. 항상 개별 계정이 아닌 Group에 Role을 부여하세요.',
          th: 'ใน Looker หนึ่ง Role คือการจับคู่ "สิ่งที่ทำได้" (Permission Set) กับ "โมเดลข้อมูลที่เข้าถึงได้" (Model Set) ควรมอบ Role ให้ Group เสมอแทนการมอบให้รายบุคคล',
        }),
        resources: [
          {
            kind: 'video',
            title: L({
              en: 'Looker Core — User Management Overview',
              ko: 'Looker Core 사용자 관리 개요 영상',
              th: 'ภาพรวมการจัดการผู้ใช้บน Looker Core',
            }),
            url: 'https://youtu.be/wWsG6FRIoYg',
            source: '@emea-looker-ce',
          },
          {
            kind: 'video',
            title: L({
              en: 'Roles, Permission Sets & Model Sets Explained',
              ko: 'Looker Roles, Permission Sets & Model Sets 완벽 가이드',
              th: 'อธิบาย Roles, Permission Sets และ Model Sets',
            }),
            url: 'https://youtu.be/yYtDVg0RMzc',
            source: '@emea-looker-ce',
          },
          {
            kind: 'video',
            title: L({
              en: 'Onboard & Create Users for a POC',
              ko: 'POC용 사용자 생성 및 온보딩 가이드',
              th: 'การสร้างและเพิ่มผู้ใช้สำหรับการทำ POC',
            }),
            url: 'https://youtu.be/P6QXazvKVGg',
            source: '@emea-looker-ce',
          },
          {
            kind: 'doc',
            title: L({
              en: 'Admin Settings — Roles & Permissions',
              ko: 'Looker 역할 및 권한 공식 문서',
              th: 'เอกสารทางการ: Roles และ Permissions ใน Looker',
            }),
            url: 'https://cloud.google.com/looker/docs/admin-panel-users-roles',
            source: 'Google Cloud Docs',
          },
        ],
        verificationRule: 'admin_has_roles_and_users',
        verificationHint: L({
          en: 'Sync Status checks the Looker API (`all_roles`) to confirm Roles & Permission Sets are configured.',
          ko: 'Looker API(`all_roles`)로 인스턴스에 Role이 정상 구성되어 있는지 확인합니다.',
          th: 'ระบบจะตรวจสอบผ่าน Looker API (`all_roles`) เพื่อยืนยันการตั้งค่า Roles',
        }),
        buildActions: () => [
          {
            label: L({ en: 'Open Admin -> Roles', ko: 'Admin → Roles 열기', th: 'เปิด Admin → Roles' }),
            path: '/admin/roles',
            variant: 'primary',
          },
          {
            label: L({ en: 'Open Admin -> Groups', ko: 'Admin → Groups 열기', th: 'เปิด Admin → Groups' }),
            path: '/admin/groups',
            variant: 'secondary',
          },
          {
            label: L({ en: 'Open Admin -> Users', ko: 'Admin → Users 열기', th: 'เปิด Admin → Users' }),
            path: '/admin/users',
            variant: 'secondary',
          },
        ],
        buildWalkthrough: () => [
          {
            title: L({
              en: 'Review Permission Sets vs. Model Sets',
              ko: 'Permission Set과 Model Set 구조 점검',
              th: 'ตรวจสอบ Permission Sets และ Model Sets',
            }),
            body: L({
              en: 'Open "Admin -> Roles" and inspect how default roles combine a Permission Set (e.g., Viewer vs. User vs. Developer) with a Model Set. Notice that granting `develop` without restricting the Model Set lets a user edit every model.',
              ko: '"Admin → Roles"에서 기존 Role들이 어떤 Permission Set(Viewer / User / Developer)과 Model Set을 조합하고 있는지 확인하세요. Model Set을 제한하지 않고 `develop` 권한을 주면 모든 모델에 접근할 수 있으므로 도메인별 Model Set 분리가 중요합니다.',
              th: 'เปิด "Admin → Roles" เพื่อดูวิธีจับคู่ Permission Set (Viewer/User/Developer) กับ Model Set ควรแยก Model Set ตามโดเมนเพื่อไม่ให้สิทธิ์ `develop` เข้าถึงทุกโปรเจกต์โดยไม่จำเป็น',
            }),
          },
          {
            title: L({
              en: 'Create Persona Groups & Bind Roles',
              ko: '페르소나별 Group 생성 및 Role 연결',
              th: 'สร้าง Group ตามบทบาทและผูก Role',
            }),
            body: L({
              en: 'Open "Admin -> Groups" and verify you have clear groups (e.g., `BI_Viewers`, `BI_Explorers`, `LookML_Developers`). Assign Roles to these Groups so new users inherit exact permissions automatically.',
              ko: '"Admin → Groups"에서 `BI_Viewers`, `BI_Explorers`, `LookML_Developers` 같은 역할별 그룹이 구성되어 있는지 확인하고, Role을 해당 그룹에 할당하세요.',
              th: 'เปิด "Admin → Groups" สร้างกลุ่มให้ชัดเจน (เช่น `BI_Viewers`, `BI_Explorers`, `LookML_Developers`) แล้วมอบ Role ให้กลุ่มเหล่านี้',
            }),
          },
        ],
      },
      {
        id: 'admin-3',
        trackId: 'admin',
        shortLabel: 'PART 3',
        sidebarTitle: L({
          en: 'Part 3: User Attributes, SSO Sync & Multi-Tenant Architecture',
          ko: 'Part 3: User Attributes, SSO 속성 동기화 & 멀티테넌트 운영',
          th: 'Part 3: User Attributes, การซิงค์ SSO และสถาปัตยกรรม Multi-Tenant',
        }),
        title: L({
          en: 'User Attributes, Group Precedence & Multi-Tenant Governance',
          ko: 'User Attributes 관리, 그룹 우선순위 & 멀티테넌트 아키텍처 운영',
          th: 'การจัดการ User Attributes, ลำดับกลุ่ม และ Multi-Tenant Governance',
        }),
        durationMins: 15,
        points: 25,
        summary: L({
          en: 'Create and govern User Attributes in Admin (group precedence, User Access restrictions, and SAML/OIDC IdP attribute mapping) and configure Closed System / Folder isolation for multi-tenant deployments. (LookML `access_filter`/`access_grant` implementation is covered in the Developer Track.)',
          ko: 'Admin 패널에서 User Attribute를 생성·관리(그룹 우선순위, 사용자 수정 차단, SAML/OIDC IdP 속성 매핑)하고, 멀티테넌트 환경을 위한 Closed System 및 폴더 격리 정책을 구성합니다. (LookML 코드 수준의 RLS/CLS 구현은 Developer 트랙에서 다룹니다.)',
          th: 'สร้างและควบคุม User Attributes ในหน้า Admin (ลำดับความสำคัญของกลุ่ม, การล็อกสิทธิ์แก้ไข และการซิงค์จาก SAML/OIDC) พร้อมตั้งค่า Closed System และแยกโฟลเดอร์สำหรับ Multi-Tenant (การเขียน LookML RLS/CLS อยู่ในแทร็ก Developer)',
        }),
        goalHeading: L({
          en: 'Admin Goal: Centralize Identity Attributes & Tenant Isolation Without Manual Overrides',
          ko: '관리자 목표: 수동 예외 없이 중앙화된 사용자 속성 및 테넌트 격리 운영',
          th: 'เป้าหมายผู้ดูแลระบบ: รวมศูนย์แอตทริบิวต์ผู้ใช้และแยกข้อมูลแต่ละ Tenant อัตโนมัติ',
        }),
        goalBody: L({
          en: 'Admins own the identity layer: defining User Attributes, locking User Access to View/None so end users cannot tamper with security values, syncing values from your IdP, and isolating tenant folders.',
          ko: '관리자의 핵심 역할은 신원(Identity) 계층 관리입니다. User Attribute를 정의하고 보안 속성의 User Access를 View/None으로 잠그며, IdP(SSO)에서 자동으로 값을 받아오고 테넌트별 폴더 접근을 격리합니다.',
          th: 'ผู้ดูแลระบบดูแลชั้น Identity โดยกำหนด User Attributes ล็อก User Access เป็น View/None เพื่อป้องกันการแก้ไขเอง ซิงค์ค่าจาก IdP และแยกสิทธิ์โฟลเดอร์ของแต่ละ Tenant',
        }),
        resources: [
          {
            kind: 'video',
            title: L({
              en: 'User Attributes in Looker (Group Precedence & SSO)',
              ko: 'Looker User Attributes 완벽 정리 영상',
              th: 'การใช้งาน User Attributes ใน Looker',
            }),
            url: 'https://youtu.be/VB0GbuxXiQU',
            source: '@emea-looker-ce',
          },
          {
            kind: 'video',
            title: L({
              en: 'Work with Multi-Tenant Data Architectures',
              ko: '멀티테넌트 데이터 아키텍처 설계 영상',
              th: 'สถาปัตยกรรมข้อมูลแบบ Multi-Tenant ใน Looker',
            }),
            url: 'https://youtu.be/zB-gn0vpqfQ',
            source: '@emea-looker-ce',
          },
          {
            kind: 'doc',
            title: L({
              en: 'User Attributes Official Documentation',
              ko: 'User Attributes 공식 문서',
              th: 'เอกสารทางการ: User Attributes',
            }),
            url: 'https://cloud.google.com/looker/docs/admin-panel-users-user-attributes',
            source: 'Google Cloud Docs',
          },
          {
            kind: 'doc',
            title: L({
              en: 'Closed System & Multi-Tenant Content Access',
              ko: 'Closed System 및 콘텐츠 접근 격리 문서',
              th: 'เอกสารทางการ: Closed System และ Content Access',
            }),
            url: 'https://cloud.google.com/looker/docs/admin-panel-general-settings#closed_system',
            source: 'Google Cloud Docs',
          },
        ],
        verificationRule: 'admin_has_user_attributes',
        verificationHint: L({
          en: 'Sync Status checks the Looker API (`all_user_attributes`) to inspect configured User Attributes.',
          ko: 'Looker API(`all_user_attributes`)로 User Attribute 설정 상태를 확인합니다.',
          th: 'ระบบจะตรวจสอบผ่าน Looker API (`all_user_attributes`) เพื่อดู User Attributes ที่ตั้งค่าไว้',
        }),
        buildActions: () => [
          {
            label: L({ en: 'Open Admin -> User Attributes', ko: 'Admin → User Attributes 열기', th: 'เปิด Admin → User Attributes' }),
            path: '/admin/user_attributes',
            variant: 'primary',
          },
          {
            label: L({ en: 'Open Admin -> Content Access', ko: 'Admin → Content Access 열기', th: 'เปิด Admin → Content Access' }),
            path: '/admin/content_access',
            variant: 'secondary',
          },
        ],
        buildWalkthrough: () => [
          {
            title: L({
              en: 'Configure User Attributes & Group Precedence',
              ko: 'User Attribute 생성 및 그룹 우선순위 설정',
              th: 'ตั้งค่า User Attributes และลำดับความสำคัญของกลุ่ม',
            }),
            body: L({
              en: 'Open "Admin -> User Attributes". Create or inspect a governance attribute (e.g., `allowed_region` or `tenant_id`), lock "User Access" to "View" or "None" (never "Edit"!), and configure Group Values with clear priority order.',
              ko: '"Admin → User Attributes"에서 거버넌스용 속성(예: `allowed_region`, `tenant_id`)을 확인하거나 생성하세요. 보안 속성은 반드시 User Access를 "View" 또는 "None"으로 잠그고, 그룹별 값과 우선순위를 지정합니다.',
              th: 'เปิด "Admin → User Attributes" สร้างหรือตรวจแอตทริบิวต์ (เช่น `allowed_region`, `tenant_id`) ล็อก User Access เป็น "View" หรือ "None" แล้วกำหนดค่าตาม Group พร้อมลำดับความสำคัญ',
            }),
          },
          {
            title: L({
              en: 'Audit Folder & Multi-Tenant Content Isolation',
              ko: '폴더 권한 및 멀티테넌트 콘텐츠 격리 점검',
              th: 'ตรวจสอบสิทธิ์โฟลเดอร์และการแยกคอนเทนต์แบบ Multi-Tenant',
            }),
            body: L({
              en: 'Open "Admin -> Content Access" to review top-level Shared folder permissions. For external/multi-tenant portals, confirm whether Closed System mode is enabled so groups cannot see other tenants’ folders or users.',
              ko: '"Admin → Content Access"에서 최상위 Shared 폴더 권한을 점검하세요. 외부 고객용 멀티테넌트 환경이라면 서로 다른 테넌트의 폴더·사용자가 보이지 않도록 Closed System 설정 여부를 확인합니다.',
              th: 'เปิด "Admin → Content Access" เพื่อตรวจสิทธิ์โฟลเดอร์ Shared และสำหรับระบบ Multi-Tenant ให้ตรวจสอบการตั้งค่า Closed System เพื่อไม่ให้แต่ละ Tenant เห็นโฟลเดอร์หรือผู้ใช้ของกันและกัน',
            }),
          },
        ],
      },
      {
        id: 'admin-4',
        trackId: 'admin',
        shortLabel: 'PART 4',
        sidebarTitle: L({
          en: 'Part 4: Conversational Analytics, Extensions & System Activity',
          ko: 'Part 4: AI(CA) 활성화, 마켓플레이스 확장앱 & System Activity',
          th: 'Part 4: เปิดใช้ Conversational Analytics, Extensions และ System Activity',
        }),
        title: L({
          en: 'Enabling Conversational Analytics, Marketplace Extensions & Usage Monitoring',
          ko: 'Conversational Analytics 권한 활성화, 마켓플레이스 확장앱 설치 및 운영 모니터링',
          th: 'เปิดใช้งาน Conversational Analytics, ติดตั้ง Extensions และติดตามระบบด้วย System Activity',
        }),
        durationMins: 15,
        points: 25,
        summary: L({
          en: 'Activate Conversational Analytics and grant AI permissions safely, install essential Looker Marketplace extensions (API Explorer, Data Dictionary, LookML Diagram), and monitor platform health via System Activity.',
          ko: 'Conversational Analytics 기능을 안전하게 활성화하고, 필수 마켓플레이스 확장앱(API Explorer, Data Dictionary, LookML Diagram)을 설치한 뒤 System Activity로 인스턴스 활용도와 성능을 모니터링합니다.',
          th: 'เปิดใช้งาน Conversational Analytics และกำหนดสิทธิ์ AI ติดตั้งส่วนขยายสำคัญจาก Marketplace (API Explorer, Data Dictionary, LookML Diagram) และติดตามการใช้งานด้วย System Activity',
        }),
        goalHeading: L({
          en: 'Admin Goal: Empower Self-Service AI & Developer Productivity with Visibility',
          ko: '관리자 목표: AI·확장앱으로 생산성을 높이고 사용 현황을 투명하게 관리',
          th: 'เป้าหมายผู้ดูแลระบบ: เสริมพลัง AI และเครื่องมือเสริมพร้อมการมองเห็นการใช้งานทั้งระบบ',
        }),
        goalBody: L({
          en: 'Looker’s built-in Marketplace Extensions (like Data Dictionary and LookML Diagram) and Conversational Analytics dramatically accelerate adoption—while System Activity gives Admins complete visibility into adoption, slow queries, and content certification.',
          ko: 'Looker 마켓플레이스 확장앱(Data Dictionary, LookML Diagram, API Explorer)과 Conversational Analytics는 전사 도입 속도를 크게 높여주며, System Activity를 통해 활용도·느린 쿼리·콘텐츠 인증 상태를 한눈에 관리할 수 있습니다.',
          th: 'Extensions จาก Looker Marketplace (เช่น Data Dictionary, LookML Diagram) และ Conversational Analytics ช่วยเร่งการใช้งานทั่วองค์กร ขณะที่ System Activity ช่วยให้ผู้ดูแลตรวจสอบประสิทธิภาพและอัตราการใช้งานได้ครบถ้วน',
        }),
        resources: [
          {
            kind: 'video',
            title: L({
              en: 'Activate Conversational Analytics & Manage Permissions',
              ko: 'Conversational Analytics 활성화 및 권한 관리 영상',
              th: 'การเปิดใช้ Conversational Analytics และจัดการสิทธิ์',
            }),
            url: 'https://youtu.be/zM7oU7biahk',
            source: '@emea-looker-ce',
          },
          {
            kind: 'video',
            title: L({
              en: 'Install API Explorer & Common Extensions',
              ko: 'API Explorer 및 필수 Looker 확장앱 설치 가이드',
              th: 'การติดตั้ง API Explorer และ Extensions ยอดนิยม',
            }),
            url: 'https://youtu.be/_qou7wffw9g',
            source: '@emea-looker-ce',
          },
          {
            kind: 'video',
            title: L({
              en: 'Content Certification in Looker',
              ko: 'Looker 콘텐츠 인증(Content Certification) 운영 가이드',
              th: 'การรับรองคอนเทนต์ (Content Certification) ใน Looker',
            }),
            url: 'https://youtu.be/zPxc8LXxKMk',
            source: '@emea-looker-ce',
          },
          {
            kind: 'doc',
            title: L({
              en: 'System Activity Dashboards & Usage Monitoring',
              ko: 'System Activity 대시보드 및 사용량 모니터링 문서',
              th: 'เอกสารทางการ: System Activity Dashboards',
            }),
            url: 'https://cloud.google.com/looker/docs/system-activity-pages',
            source: 'Google Cloud Docs',
          },
        ],
        verificationRule: 'manual_only',
        verificationHint: L({
          en: 'Review Platform Labs/Extensions and inspect System Activity in Split-Screen, then mark complete to finish the Admin Track (100/100 pts)!',
          ko: 'Labs/Marketplace 설정과 System Activity 화면을 점검한 뒤 아래 완료 버튼을 눌러 관리자 트랙 100점을 완성하세요!',
          th: 'ตรวจสอบหน้า Labs/Marketplace และ System Activity แบบ Split-Screen แล้วกดทำเครื่องหมายเสร็จสิ้นเพื่อจบแทร็ก Admin (100/100 คะแนน)!',
        }),
        buildActions: () => [
          {
            label: L({ en: 'Open Admin -> Labs', ko: 'Admin → Labs 설정 열기', th: 'เปิด Admin → Labs' }),
            path: '/admin/labs',
            variant: 'secondary',
          },
          {
            label: L({ en: 'Open Looker Marketplace', ko: 'Looker 마켓플레이스 열기', th: 'เปิด Looker Marketplace' }),
            path: '/marketplace',
            variant: 'secondary',
          },
          {
            label: L({
              en: 'Inspect System Activity (Split-Screen)',
              ko: 'System Activity 확인 (Split-Screen)',
              th: 'เปิด System Activity (Split-Screen)',
            }),
            path: '/explore/system__activity/history',
            variant: 'primary',
          },
        ],
        buildWalkthrough: () => [
          {
            title: L({
              en: 'Enable Extension Framework & Conversational Analytics',
              ko: 'Extension Framework 및 Conversational Analytics 활성화 확인',
              th: 'ตรวจสอบการเปิดใช้งาน Extension Framework และ Conversational Analytics',
            }),
            body: L({
              en: 'Open "Admin -> Labs" (and "Admin -> Platform -> Gemini in Looker" if available) to confirm Extension Framework and Conversational Analytics are enabled, and verify which Roles carry the `gemini_in_looker` / CA permissions.',
              ko: '"Admin → Labs"(및 Gemini in Looker 설정)에서 Extension Framework와 Conversational Analytics가 켜져 있는지 확인하고, 허용할 Role에 AI 권한이 부여되었는지 점검하세요.',
              th: 'เปิด "Admin → Labs" (และ Gemini in Looker) เพื่อยืนยันว่าเปิดใช้งาน Extension Framework และ Conversational Analytics แล้ว รวมถึงตรวจสอบสิทธิ์ใน Role',
            }),
          },
          {
            title: L({
              en: 'Install Essential Marketplace Extensions',
              ko: '필수 마켓플레이스 확장앱 설치 (Data Dictionary, LookML Diagram, API Explorer)',
              th: 'ติดตั้ง Extensions ที่จำเป็นจาก Marketplace',
            }),
            body: L({
              en: 'Open Looker Marketplace (/marketplace) and install **Data Dictionary** (for Explorers), **LookML Diagram** (for Developers), and **API Explorer** (for Developers & Admins).',
              ko: 'Looker Marketplace(/marketplace)에서 비즈니스 사용자용 **Data Dictionary**, 개발자용 **LookML Diagram**, 관리자/개발자용 **API Explorer** 설치를 권장합니다.',
              th: 'เปิด Looker Marketplace (/marketplace) แล้วติดตั้ง **Data Dictionary**, **LookML Diagram** และ **API Explorer** เพื่อช่วยเพิ่มประสิทธิภาพทั้งทีม',
            }),
          },
          {
            title: L({
              en: 'Monitor Adoption & Performance in System Activity',
              ko: 'System Activity에서 사용자 활성화 & 쿼리 성능 점검',
              th: 'ติดตามการใช้งานและประสิทธิภาพใน System Activity',
            }),
            body: L({
              en: 'Click "Inspect System Activity (Split-Screen)" above to explore live instance query history—check active users, cache hit ratios, and any failing scheduled deliveries.',
              ko: '위 "System Activity 확인 (Split-Screen)" 버튼을 눌러 실시간 인스턴스 쿼리 이력, 활성 사용자 추이, 캐시 적중률 및 스케줄 오류 여부를 확인해 보세요.',
              th: 'คลิก "เปิด System Activity (Split-Screen)" ด้านบนเพื่อดูประวัติคิวรีจริง ผู้ใช้งานที่แอคทีฟ อัตรา Cache Hit และสถานะ Schedule',
            }),
          },
        ],
      },
    ],
  };
}
