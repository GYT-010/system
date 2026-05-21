# LifePixelLog Development Handoff

> 这是给新 Codex 页面继续开发用的交接文件。继续任何开发前，先阅读 `AGENTS.md`、`codex.md`、`README.md` 和本文件。

## 1. Current State

- Date: 2026-05-21
- Repository: `https://github.com/GYT-010/system`
- Workspace path: `E:\codex_Project\person_system`
- Current branch: `feature/healthkit`
- Current phase: Phase 5 Native iOS / HealthKit Planning
- Phase 4 baseline commit: `92c581a feat: add experiment daily records`
- Current app target: Web/PWA first
- PWA package path: `apps/pwa`
- Root `package.json`: not present
- Native iOS path reserved for later: `apps/ios/LifePixelLog`

The project is currently complete through Phase 5 planning. Phase 5 is documentation-only: it creates the native iOS / HealthKit boundary and keeps PWA behavior unchanged.

## 2. Product Direction

LifePixelLog is a personal life logging app with a warm pixel notebook style. It records study, experiments, diet, travel, video notes, daily notes, and health summaries.

Current priority is an installable PWA for iPhone Safari. Native SwiftUI + SwiftData + HealthKit remains a future migration path, not the current runtime.

Important product constraints:

- Keep PWA-first unless the user explicitly asks to enter native iOS work.
- Do not use Python for app runtime logic.
- Keep data local-first and privacy-first.
- Do not upload, sync, commit, or expose real HealthKit or personal data.

## 3. Completed Phases

### Phase 0: Project Planning

- Created `codex.md`, `README.md`, `AGENTS.md`, `.gitignore`.
- Established monorepo-style structure:
  - `apps/pwa`
  - `apps/ios/LifePixelLog`
  - `docs`
  - `scripts`
  - `assets`
  - `.github/workflows`
- Documented project vision, architecture, data model, UI style, privacy rules, and Git workflow.

### Phase 1: PWA App Skeleton

- Created Vite + React + TypeScript app in `apps/pwa`.
- Added PWA manifest and service worker registration.
- Added base design tokens and global styles.
- Added base components and mock home data.
- Added test setup with Vitest, React Testing Library, and fake IndexedDB.

### Phase 2: Home Dashboard MVP

- Implemented home dashboard in `apps/pwa/src/features/home/HomePage.tsx`.
- Added personal header, health placeholder, today summary, module grid, and pixel card style.
- Added home UI tests.

### Phase 3: Local Data Layer + Unified Record CRUD

- Added Dexie + IndexedDB database:
  - `apps/pwa/src/db/db.ts`
  - `apps/pwa/src/db/schema.ts`
- Added repositories:
  - `recordRepository.ts`
  - `moduleRepository.ts`
  - `settingsRepository.ts`
- Added unified `records` table for all modules.
- Implemented create/list/get/update/soft delete.
- Added JSON import/export/backup services.
- Added generic `RecordEditor`, `RecordList`, `SearchBar`.
- Added repository and UI tests.

### Phase 4: Experiment Daily Records

- Extended `RecordItem` with:
  - `recordDate`
  - `metadata`
- Added `ExperimentDailyMetadata` and `ExperimentRecordFields`.
- Bumped Dexie schema version to `DATABASE_VERSION = 2`.
- Added `recordDate` index to `records`.
- Added experiment repository:
  - `getOrCreateExperimentDailyRecord`
  - `updateExperimentDailyRecord`
  - `getExperimentFields`
  - `isExperimentDailyMetadata`
- Added `ExperimentDailyPanel`.
- Integrated experiment daily panel into `HomePage`.
- Added date switching behavior: selecting the experiment module creates or loads the daily record.
- Added structured fields:
  - 实验日期
  - 实验项目
  - 实验目的
  - 样品信息
  - 实验条件
  - 实验步骤
  - 现象记录
  - 结果总结
  - 待办事项
  - 图片附件占位
- Added repository tests and UI tests.

### Phase 5: Native iOS / HealthKit Planning

- Created the `feature/healthkit` phase branch.
- Added the native HealthKit architecture decision document:
  - `docs/decisions/native-ios-healthkit-phase5.md`
- Kept `apps/pwa/src` unchanged.
- Kept `apps/ios/LifePixelLog` as placeholder directories only.
- Confirmed Phase 5 does not add Swift source, Xcode project files, HealthKit entitlements, signing assets, local build caches, or real health data.
- Defined `HealthKitService` as the future boundary for authorization and today's step count reads.
- Deferred real native implementation until a later phase where Xcode build verification is available.

## 4. Current Source Map

Key PWA files:

- `apps/pwa/package.json`: npm scripts and dependencies.
- `apps/pwa/src/main.tsx`: React app entry.
- `apps/pwa/src/app/App.tsx`: renders `HomePage`.
- `apps/pwa/src/app/registerServiceWorker.ts`: PWA service worker registration.
- `apps/pwa/src/features/home/HomePage.tsx`: main dashboard and record workspace.
- `apps/pwa/src/components/ExperimentDailyPanel.tsx`: structured experiment daily form.
- `apps/pwa/src/components/RecordEditor.tsx`: generic record editor for non-experiment modules.
- `apps/pwa/src/components/RecordList.tsx`: record list and soft delete controls.
- `apps/pwa/src/components/PixelModuleCard.tsx`: module grid card.
- `apps/pwa/src/db/schema.ts`: Dexie database name, version, stores, default modules.
- `apps/pwa/src/db/db.ts`: Dexie instance and test reset helper.
- `apps/pwa/src/db/repositories/recordRepository.ts`: unified record CRUD.
- `apps/pwa/src/db/repositories/experimentRepository.ts`: experiment daily record helpers.
- `apps/pwa/src/services/exportService.ts`: JSON export.
- `apps/pwa/src/services/importService.ts`: JSON import.
- `apps/pwa/src/services/backupService.ts`: backup wrapper.
- `apps/pwa/src/types/record.ts`: `RecordItem`, `ExperimentDailyMetadata`, record inputs/options.
- `apps/pwa/src/styles/global.css`: app layout, pixel UI, records workspace, experiment panel styles.
- `apps/pwa/src/app/App.test.tsx`: dashboard and UI workflow tests.
- `apps/pwa/src/db/repositories/recordRepository.test.ts`: generic record repository tests.
- `apps/pwa/src/db/repositories/experimentRepository.test.ts`: experiment repository tests.
- `docs/decisions/native-ios-healthkit-phase5.md`: Phase 5 native iOS / HealthKit boundary decision.

## 5. How To Run

Install and run:

```bash
cd apps/pwa
npm install
npm run dev -- --port 5173 --strictPort
```

Open:

```text
http://localhost:5173/
```

iPhone Safari testing:

1. Start the Vite dev server.
2. Ensure iPhone and dev machine are on the same network.
3. Open the Vite network URL in iPhone Safari.
4. Use Share → Add to Home Screen.

## 6. Verification Commands

Run from `apps/pwa`:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm audit --audit-level=moderate --cache .npm-cache
```

Latest known Phase 5 result:

- `npm run build`: passed.

Latest full Phase 4 result:

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test`: passed, `3 passed` / `10 passed`.
- `npm run build`: passed.
- `npm audit --audit-level=moderate --cache .npm-cache`: `0 vulnerabilities`.

Codex sandbox note:

- If `npm run test` is run in parallel with other Vite/TypeScript commands and Vitest reports a temporary sandbox cwd plus `Cannot find module '/@fs/E:/.../setupTests.ts'`, rerun `npm run test` by itself from `apps/pwa`. A standalone rerun passed in this handoff session.

## 7. Known Limitations

- PWA cannot read HealthKit. It only shows health placeholders.
- Native iOS project is still a placeholder; no Xcode project or Swift source has been created yet.
- Experiment UI currently centers on one structured daily record flow. Multi-project experiment list/detail management is not complete.
- `media` table and attachment fields are placeholders only; no real file storage or Photos integration exists.
- No backend, login, cloud sync, or account system exists.
- No GitHub Actions workflow exists yet.
- `apps/pwa/src/features/home/HomePage.tsx` is the largest active UI file. Avoid expanding it indefinitely in future phases; extract feature-level hooks/components when adding substantial logic.

## 8. Git Workflow

Current branch:

```bash
git status
git branch -vv
```

Expected current baseline before new work:

```text
feature/healthkit
Phase 5 Native iOS / HealthKit Planning
```

For the next native iOS implementation phase:

```bash
git checkout feature/healthkit
git pull origin feature/healthkit
```

After each phase:

```bash
git status
git add .
git commit -m "clear English commit message"
git push origin current-branch
```

Do not use destructive Git commands such as `git reset --hard` unless the user explicitly requests them.

## 9. Recommended Next Scope

Phase 5 intentionally stopped at architecture-safe native planning because the project is PWA-first and there is not yet a native Xcode project.

Recommended next steps:

1. Re-read `AGENTS.md`, `codex.md`, `README.md`, and this handoff file.
2. Confirm current Git state on `feature/healthkit`.
3. If creating native files, keep the first cut minimal:
   - `LifePixelLogApp.swift`
   - basic model placeholders aligned with PWA types
   - `HealthKitService.swift` interface/skeleton
   - no real HealthKit sample data
   - no Apple certificates or signing assets
4. Keep PWA working. Do not break `apps/pwa`.
5. Run PWA validation after any shared documentation or workspace changes.

## 10. Suggested New Codex Prompt

```text
请继续 LifePixelLog 项目开发。你现在在新的 Codex 页面中，必须先阅读 AGENTS.md、codex.md、README.md、docs/DEVELOPMENT_HANDOFF.md，并检查 git status。

当前项目已完成到 Phase 4，基线分支为 feature/experiment-records，Phase 4 基线提交为 92c581a feat: add experiment daily records。当前优先路线仍是 Web/PWA first，PWA 代码在 apps/pwa，根目录没有 package.json。

请不要推翻已有 PWA 结构。接下来进入 Phase 5：HealthKit / Native iOS planning。请先基于当前仓库状态制定最小方案：创建 feature/healthkit 分支，保留 PWA 可运行，优先建立 SwiftUI + HealthKitService 的最小架构边界或补充原生 iOS 规划文档，不接入真实 HealthKit 数据，不提交证书、token、隐私数据或本地构建缓存。

执行前请说明你读到的当前状态、将修改哪些范围、会运行哪些验证命令。完成后请说明修改文件、验证结果、Git commit 信息和下一步建议。
```
