# Looker Lab Companion — 3-Minute Customer Install Guide (EN / KR / TH)

This folder (`deploy-package/`) contains everything needed to deploy **Looker Lab Companion** into any Looker instance via Git (no Node.js or build step required):

- `bundle.js` — Pre-built single-file Looker Extension bundle
- `manifest.lkml` — Looker Extension registration & minimal API entitlements
- `looker_lab_companion.model.lkml` — Minimal placeholder model (required by Looker for standalone Extension projects)

---

## English — Install via Git (Recommended)
1. Push the contents of this `deploy-package/` folder to a Git repository accessible by your Looker instance (GitHub / GitLab / Cloud Source Repositories).
2. In Looker, turn on **Development Mode** (bottom-left toggle).
3. Go to **Develop → Projects → New LookML Project**, name it `looker_lab_companion`, select **Blank Project**, and click **Create Project**.
4. Click **Configure Git**, paste your Git repository URL, and pull the files.
5. Open `looker_lab_companion.model.lkml` and replace `"default_connection"` with any valid connection name in your Looker instance (from **Admin → Connections**).
6. Click **Validate LookML → Commit → Deploy to Production**.
7. Open **Applications → Looker Lab Companion** from Looker's left navigation!

*(Prerequisite: Ensure **Extension Framework** is enabled under **Admin → Platform → Labs / Extensions**.)*

---

## 한국어 — Git으로 3분 설치하기 (권장)
1. 이 `deploy-package/` 폴더의 파일들을 Looker에서 접근 가능한 Git 리포지토리(GitHub/GitLab 등)에 푸시합니다.
2. Looker 좌측 하단에서 **Development Mode(개발 모드)**를 켭니다.
3. **Develop → Projects → New LookML Project**로 이동해 이름을 `looker_lab_companion`으로 지정하고 **Blank Project**로 생성합니다.
4. **Configure Git**을 눌러 Git 리포지토리 URL을 연결하고 파일을 가져옵니다.
5. `looker_lab_companion.model.lkml`을 열어 `"default_connection"`을 현재 인스턴스에 등록된 DB Connection 이름으로 변경합니다.
6. **Validate LookML → Commit → Deploy to Production**을 클릭합니다.
7. 좌측 메뉴 **Applications → Looker Lab Companion**에서 바로 실행합니다!

---

## ไทย — ติดตั้งผ่าน Git ภายใน 3 นาที (แนะนำ)
1. อัปโหลดไฟล์ในโฟลเดอร์ `deploy-package/` ขึ้น Git Repository ที่ Looker เข้าถึงได้
2. เปิด **Development Mode** ที่มุมล่างซ้ายของ Looker
3. ไปที่ **Develop → Projects → New LookML Project** ตั้งชื่อ `looker_lab_companion` เลือก **Blank Project** แล้วกดสร้าง
4. คลิก **Configure Git** ใส่ URL ของ Git Repository แล้วดึงไฟล์เข้ามา
5. เปิดไฟล์ `looker_lab_companion.model.lkml` แล้วเปลี่ยน `"default_connection"` เป็นชื่อ Connection ที่มีอยู่ในอินสแตนซ์ของคุณ
6. กด **Validate LookML → Commit → Deploy to Production**
7. เปิดใช้งานได้ทันทีที่เมนูด้านซ้าย **Applications → Looker Lab Companion**!
