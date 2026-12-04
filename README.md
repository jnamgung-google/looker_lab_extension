# Looker Lab Companion (Looker Extension)

An interactive, self-paced **Looker Extension** for hands-on customer training with two dedicated tracks:

1. **Data Consumers & Explorers** (60 mins · 100 pts) — Curated Boards, Certified Dashboards, Explore Interface, Building a Dashboard from Scratch, and Conversational Analytics / Alerts.
2. **LookML Developers & Builders** (75 mins · 100 pts) — LookML Architecture & Dev Mode, Views & Primary Keys, Governed Measures & Ratios, Fan-Trap-Free Joins & Symmetric Aggregates, and LookML Validation & Production Deployment.

## Key Capabilities

- **Auto-Discovers Customer's Live Looker Data**: Queries `all_lookml_models`, `lookml_model_explore`, `all_dashboards`, `all_boards`, and `all_projects` via the Looker SDK so each attendee can pick their own Explore, Dashboard, Board, and LookML Project. All walkthrough steps, field references, deep links, and copyable LookML snippets update dynamically.
- **Live Looker API Verification ("Sync Status")**: Checks Personal Folder Looks/Dashboards, Boards, Development Mode session, personal Git branches, and zero-error LookML validation—with a manual completion fallback.
- **Dual Mode (Looker Extension + Local Browser Preview)**: Runs natively inside Looker via `@looker/extension-sdk-react`, and automatically switches to a simulated **Local Browser Preview Mode** when opened directly at `http://localhost:8080`.

---

## Quick Start (Local Browser Preview)

```bash
npm install
npm run dev
```

Open `http://localhost:8080` in your browser. Use the amber **Preview Simulator** bar at the top to toggle simulated Looker actions (Saved Look, Dev Mode, Git Branch, 0 LookML Errors) and test **Sync Status**.

---

## Deploying to Any Looker Instance

1. **Build the single-file production bundle**:
   ```bash
   npm run build
   ```
   This outputs a self-contained `dist/bundle.js`.

2. **Upload to a LookML Project**:
   - In Looker, turn on **Development Mode** and open (or create) a LookML project.
   - Upload `dist/bundle.js` into the root of the project (drag-and-drop into the LookML IDE file browser).
   - Copy the `application: looker_lab_companion { ... }` block from `manifest.lkml` into the project's `manifest.lkml` (or upload `manifest.lkml` directly).
   - Ensure the project has at least one `.model.lkml` file (Looker requires a model in a project that hosts an extension).

3. **Validate & Deploy**:
   - Click **Validate LookML**, commit your changes, and **Deploy to Production**.
   - Launch **Looker Lab Companion** from Looker's left navigation under **Applications**.

## Live Looker Dev Mode (Hot Reload inside Looker)

```bash
npm run dev:looker
```

In your LookML project's `manifest.lkml`, comment out `file: "bundle.js"` and uncomment `url: "https://localhost:8080/bundle.js"`. Accept the self-signed localhost certificate in your browser, then reload the extension inside Looker.
