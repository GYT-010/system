# LifePixelLog Codex Context

> 本文件是 LifePixelLog 后续开发的核心上下文。每次继续开发、修复 bug、添加模块、重构代码或排查编译问题前，必须先阅读本文件、`README.md` 和 `AGENTS.md`。

## 0. Current Development Snapshot

- Current date: 2026-05-21
- Current branch: `feature/healthkit`
- Current phase: Phase 5 Native iOS / HealthKit Planning
- Phase 4 baseline commit: `92c581a feat: add experiment daily records`
- Current primary app: PWA in `apps/pwa`
- Root `package.json`: not present; use `apps/pwa/package.json`
- Handoff document for new Codex sessions: `docs/DEVELOPMENT_HANDOFF.md`

Completed phases:

- Phase 0 Project Planning: created core docs, `.gitignore`, monorepo-style PWA-first structure, and iOS placeholder directories.
- Phase 1 PWA App Skeleton: created Vite + React + TypeScript PWA skeleton, manifest/service worker basics, design tokens, base components, mock data, tests.
- Phase 2 Home Dashboard MVP: implemented iPhone-first home dashboard, personal header, health placeholder, module grid, pixel visual style, UI tests.
- Phase 3 Local Data Models: added Dexie + IndexedDB, unified `records` table, module/settings repositories, record CRUD, soft delete, search, JSON import/export, API/sync placeholders.
- Phase 4 Experiment Daily Records: added `recordDate`, `metadata`, `ExperimentDailyMetadata`, experiment repository helpers, structured daily experiment panel, date switching, attachment placeholder, repository/UI tests.
- Phase 5 Native iOS / HealthKit Planning: documented the native iOS and `HealthKitService` boundary, kept PWA unchanged, and deferred Swift/Xcode scaffolding until it can be verified safely.

Known constraints after Phase 5:

- PWA cannot read HealthKit. Any real HealthKit work must happen in the future native iOS track.
- Phase 5 is documentation-only. No Swift source, Xcode project, HealthKit entitlement, signing asset, or real HealthKit data access has been added.
- Experiment records currently support one structured daily record per date in the active UI flow. Multi-project experiment management is still future work.
- Media is metadata/placeholder only; no real file storage or Photos integration exists yet.
- No backend, login, cloud sync, App Store config, or real HealthKit data access has been implemented.

Latest verified commands from Phase 4:

```bash
cd apps/pwa
npm run lint
npm run typecheck
npm run test
npm run build
npm audit --audit-level=moderate --cache .npm-cache
```

All passed at the end of Phase 4.

Latest verified command from Phase 5:

```bash
cd apps/pwa
npm run build
```

Passed after the Phase 5 documentation updates.

## 1. Project Vision

LifePixelLog 是一个面向个人长期使用的生命过程记录 App。它以像素简笔画和轻量手账风格，帮助用户记录学习、实验、饮食、旅行、视频素材、健康状态和日常笔记等人生片段。

当前开发优先级为 Web/PWA 版本，让用户可以在 iPhone Safari 中添加到主屏幕并像 App 一样使用。后续保留迁移到 SwiftUI + SwiftData + HealthKit 原生 iOS App 的架构设计。

核心愿景：

- 用低负担方式记录生活与成长过程。
- 以日期、模块和健康摘要组织个人时间线。
- 保持数据本地优先、隐私优先。
- 在 PWA MVP 成熟后平滑迁移或扩展到 iOS 原生能力。

## 2. Product Goals

- 在 iPhone Safari 中提供可安装的 PWA 体验。
- 首页展示个人信息、日期、今日记录数量、健康摘要和模块入口。
- 支持学习、实验、饮食、旅行、视频、日常笔记和健康模块的逐步开发。
- 采用统一的像素风 UI 组件和轻量设计系统。
- 采用清晰目录结构，避免业务逻辑堆在 UI 层。
- 未来 iOS 原生版本使用 SwiftUI、SwiftData、HealthKit 和 PhotosUI。
- 保持 Git/GitHub 工作流可追踪，每个阶段独立提交和推送。

## 3. MVP Scope

PWA-first MVP 的最小范围：

- PWA 项目骨架与 manifest、icons、离线缓存策略。
- 首页仪表盘：
  - 顶部个人信息栏。
  - 日期与今日记录数量。
  - 健康摘要占位。
  - 模块网格。
- 统一像素风组件：
  - `PixelModuleCard`
  - `PixelHeaderView`
  - `PixelButton`
  - `EmptyStateView`
  - `PixelIconView`
- 本地持久化：
  - PWA 使用 IndexedDB 或 local-first storage。
  - 后续 iOS 使用 SwiftData。
- 学习模块基础记录。
- 实验模块基础记录和按日期组织。
- HealthKit 先在原生 iOS 路线保留接口设计；PWA 版本只展示未连接或手动占位。

## 4. Non-Goals

第一阶段和早期 MVP 暂不做：

- 不做完整原生 iOS App 功能实现。
- 不接入真实 HealthKit 数据，直到进入原生 HealthKit 阶段。
- 不接入云同步、账号系统、社交分享或多人协作。
- 不做 App Store 上架相关配置。
- 不做复杂地图、视频播放器、图片云存储或 OCR。
- 不做自动导入真实健康数据、相册数据或第三方平台数据。
- 不引入无关复杂框架或后端服务。

## 5. Tech Stack

### Current Primary Track: Web/PWA

- Language: TypeScript
- UI: React
- Build Tool: Vite
- Styling: Tailwind CSS plus project design tokens
- State: lightweight local state first
- Persistence: IndexedDB through Dexie.js
- PWA: Web App Manifest, Service Worker, installable iPhone Safari support
- Testing: Vitest, React Testing Library, Playwright when UI flow matters

### Future Native iOS Track

- Swift
- SwiftUI
- SwiftData
- HealthKit
- PhotosUI
- Foundation Calendar
- SwiftUI Preview
- Xcode build and test workflow

### Shared Engineering Tools

- Git
- GitHub
- GitHub Actions
- Markdown documentation
- Python only for auxiliary scripts, never for App runtime logic

## 6. Architecture

LifePixelLog 使用分层、模块化、local-first 的架构。

### PWA Architecture

Recommended layers:

- `app`: 应用入口、路由、全局 providers、PWA 注册。
- `features`: 按业务模块组织页面、状态和用例。
- `components`: 可复用 UI 组件。
- `models`: TypeScript 类型、枚举和领域模型。
- `types`: 面向持久化和业务数据流的 TypeScript 类型。
- `db`: Dexie database、schema 和 repositories。
- `services`: 存储、日期、mock 数据、平台能力适配。
- `styles`: design tokens、全局样式。
- `utils`: 无业务状态的通用工具。

Rules:

- UI 组件只处理展示和轻量交互。
- 业务规则放到 feature 层或 service 层。
- 存储逻辑不得散落在 View/component 中。
- UI 只能调用 repository/service 暴露的函数，不直接操作 Dexie。
- 模型命名要和未来 SwiftData 模型保持语义一致。
- PWA 不能假装拥有 HealthKit 权限；只显示占位或手动录入。

### Future iOS Architecture

Recommended pattern:

- SwiftUI App Lifecycle
- MVVM or lightweight Clean Architecture
- SwiftData for local records
- `HealthKitService` for all HealthKit permission and query logic
- `DateService` for date normalization and calendar operations
- `MockDataService` for Preview and demo data

Rules:

- `HealthKitService` 必须与 SwiftUI View 解耦。
- View 不直接请求 HealthKit。
- View 不直接写复杂业务逻辑。
- 每个主要页面必须提供 SwiftUI Preview。

## 7. Directory Structure

Phase 0 使用 monorepo-style 结构，优先支持 PWA，保留 iOS 原生目录。

```text
.
├── codex.md
├── README.md
├── AGENTS.md
├── .gitignore
├── apps/
│   ├── pwa/
│   │   ├── public/
│   │   │   └── icons/
│   │   └── src/
│   │       ├── app/
│   │       ├── components/
│   │       ├── features/
│   │       │   ├── home/
│   │       │   ├── study/
│   │       │   ├── experiment/
│   │       │   ├── diet/
│   │       │   ├── travel/
│   │       │   ├── video/
│   │       │   ├── notes/
│   │       │   ├── health/
│   │       │   └── settings/
│   │       ├── models/
│   │       ├── types/
│   │       ├── db/
│   │       │   └── repositories/
│   │       ├── services/
│   │       ├── styles/
│   │       └── utils/
│   └── ios/
│       └── LifePixelLog/
│           ├── Models/
│           ├── Views/
│           │   ├── Home/
│           │   ├── Study/
│           │   ├── Experiment/
│           │   ├── Diet/
│           │   ├── Travel/
│           │   ├── Video/
│           │   ├── Notes/
│           │   └── Settings/
│           ├── ViewModels/
│           ├── Services/
│           ├── Components/
│           ├── Resources/
│           ├── PreviewContent/
│           └── Utilities/
├── docs/
│   └── decisions/
├── scripts/
├── assets/
│   └── pixel-placeholders/
└── .github/
    └── workflows/
```

原生 iOS 迁移时，推荐的 Swift 文件结构为：

```text
LifePixelLog/
├── LifePixelLogApp.swift
├── Models/
│   ├── UserProfile.swift
│   ├── ModuleType.swift
│   ├── StudySubject.swift
│   ├── StudyRecord.swift
│   ├── ExperimentProject.swift
│   ├── ExperimentRecord.swift
│   ├── DietRecord.swift
│   ├── TravelRecord.swift
│   ├── VideoRecord.swift
│   ├── DailyNote.swift
│   └── HealthSnapshot.swift
├── Views/
├── ViewModels/
├── Services/
├── Components/
├── Resources/
├── PreviewContent/
└── Utilities/
```

## 8. Data Models

PWA 和未来 iOS 应保持一致的核心领域模型命名。

### UserProfile

- `id`
- `displayName`
- `avatarAssetId`
- `createdAt`
- `updatedAt`

### ModuleType

- `study`
- `experiment`
- `diet`
- `travel`
- `video`
- `notes`
- `health`

### RecordItem

当前 PWA 使用统一 `records` 表承载学习、实验、饮食、旅游、视频、日常笔记和健康记录，不为每个模块重复建表。

- `id`
- `userId`
- `moduleId`
- `recordDate`
- `title`
- `content`
- `tags`
- `mediaIds`
- `metadata`
- `createdAt`
- `updatedAt`
- `deletedAt`
- `syncStatus`
- `version`

### ExperimentDailyMetadata

Phase 4 在统一 `records` 表内通过 `recordDate` 和 `metadata.kind = "experimentDaily"` 表达实验每日记录，不为实验模块拆分重复表。

- `kind`
- `projectTitle`
- `experimentDate`
- `fields.purpose`
- `fields.sampleInfo`
- `fields.conditions`
- `fields.steps`
- `fields.observations`
- `fields.resultSummary`
- `fields.todos`
- `fields.attachmentPlaceholders`

### ModuleItem

- `id`
- `name`
- `icon`
- `color`
- `description`
- `order`
- `enabled`
- `createdAt`
- `updatedAt`

### SettingsItem

- `key`
- `value`
- `updatedAt`

### MediaItem

- `id`
- `userId`
- `moduleId`
- `recordId`
- `localUrl`
- `fileName`
- `mimeType`
- `createdAt`
- `updatedAt`
- `deletedAt`
- `syncStatus`
- `version`

### HealthSnapshot

- `id`
- `date`
- `stepCount`
- `heartRatePlaceholder`
- `sleepPlaceholder`
- `energyPlaceholder`
- `source`
- `createdAt`
- `updatedAt`

## 9. UI Design System

LifePixelLog 的视觉方向是简洁、温暖、像素手账风。

### Style Principles

- 白色或浅色背景。
- 低饱和配色，避免大面积高刺激色。
- 圆角卡片，推荐 8px 到 16px。
- 轻量简笔画边框。
- 像素图标作为模块识别点。
- 信息密度适中，优先照顾 iPhone 竖屏。
- 不做营销落地页，首页就是实际可用的仪表盘。

### Suggested Color Tokens

- `background`: `#FFFDF8`
- `surface`: `#FFFFFF`
- `surfaceWarm`: `#FFF7EC`
- `line`: `#D9D3C7`
- `textPrimary`: `#2C2A27`
- `textSecondary`: `#756F66`
- `study`: `#A8D8B9`
- `experiment`: `#B8C7F2`
- `diet`: `#F3C7A6`
- `travel`: `#B8E1E6`
- `video`: `#D7C2F2`
- `notes`: `#F0D98C`
- `health`: `#F0A8A8`

### Component Rules

- `PixelModuleCard` 用于所有首页模块入口。
- `PixelHeaderView` 用于首页顶部个人信息区域。
- `PixelButton` 用于主要操作。
- `EmptyStateView` 用于空状态。
- `PixelIconView` 用于统一像素图标展示。
- 组件应支持小屏幕，不允许文字溢出或互相遮挡。

## 10. HealthKit Strategy

### PWA Phase

- iPhone Safari PWA 无法直接读取 HealthKit。
- PWA 首页只显示健康摘要占位或手动录入入口。
- 不得声称已读取 HealthKit 真实数据。
- 不得上传、导出或提交真实健康数据。

### Native iOS Phase

第一版 HealthKit 只做：

- 权限申请。
- 今日步数读取。
- 未授权提示。
- 心率、睡眠、能量消耗只保留接口和 UI 占位。

Implementation rules:

- 所有 HealthKit 逻辑放在 `HealthKitService`。
- `HealthKitService` 不依赖具体 SwiftUI View。
- 读取前必须确认用户授权。
- 不记录或提交真实 HealthKit 数据样本。
- 测试和 Preview 只能使用 mock 数据。

### Phase 5 Decision

Phase 5 does not create Swift source files or an Xcode project. It closes the planning boundary first:

- Native HealthKit work must live behind `HealthKitService`.
- SwiftUI views must consume view models or plain state, not call HealthKit directly.
- The first native implementation should request permission and read today's step count only.
- Heart rate, sleep, and energy remain interface or UI placeholders until a later phase.
- Preview and tests must use mock health snapshots only.
- No Apple signing files, provisioning profiles, entitlements, local build caches, or real health samples should be committed.

## 11. Persistence Strategy

### PWA

- MVP 使用 local-first storage。
- 结构化记录使用 IndexedDB，并通过 Dexie.js 封装。
- 简单用户偏好可使用 `localStorage`，但不得存储敏感数据。
- 数据访问放在 `src/db/repositories`，UI 不直接操作 IndexedDB 或 Dexie。
- 当前提供 JSON export/import，避免浏览器数据被清理后无法恢复。
- 预留 `apiClient` 和 `syncService`，但当前不接真实后端。

### Native iOS

- 本地记录使用 SwiftData。
- 数据模型字段要稳定、语义清晰。
- HealthKit 数据不复制保存原始样本；只保存用户明确允许的汇总快照或展示状态。
- 迁移前必须确认 schema 变更风险。

## 12. Git Workflow

- Stable branch: `main`
- Phase branch pattern:
  - `feature/project-planning`
  - `feature/app-skeleton`
  - `feature/home-dashboard`
  - `feature/swiftdata-models`
  - `feature/experiment-records`
  - `feature/healthkit`
  - `feature/life-modules`
  - `feature/docs-and-ci`

For each phase:

```bash
git status
git add .
git commit -m "clear English commit message"
git push origin current-branch
```

Recommended commit messages:

- `docs: add project planning baseline`
- `feat: add pwa app skeleton`
- `feat: add home dashboard shell`
- `feat: add local record models`
- `feat: add experiment daily records`
- `feat: add healthkit service`
- `ci: add github actions`

## 13. Coding Rules

- 后续每次动手前先读 `codex.md`、`README.md` 和 `AGENTS.md`。
- 保持 PWA-first，除非用户明确切换到原生 iOS 阶段。
- 当前 PWA 数据层使用 Dexie.js，不直接在 UI 中操作 IndexedDB。
- 不把所有业务逻辑写进 View 或组件。
- 不提前实现没有现实需求的兼容层、复杂架构或抽象。
- 目录、模型和组件命名必须稳定一致。
- Python 只能作为辅助脚本，不参与 App 主体逻辑。
- 组件和服务应小而清晰，避免单文件无限增长。
- 每个主要功能完成后运行现有 `lint`、`typecheck`、`test`、`build`。
- iOS 原生阶段每个主要页面必须提供 SwiftUI Preview。

## 14. Privacy Rules

- 不提交 `.env`、真实 API key、token、证书、private key。
- 不提交 Apple 开发者证书、provisioning profile 或本地签名配置。
- 不提交真实 HealthKit 数据、用户隐私数据或数据库 dump。
- 日志不得包含密码、token、Cookie、Session、手机号、邮箱、地址、支付信息。
- PWA 本地数据默认只保存在用户设备中。
- 任何导出、同步、云备份功能都必须先经过用户确认和隐私设计。

## 15. Debugging Rules

出现编译错误、功能冲突、目录混乱、命名不一致时：

1. 先重新阅读 `codex.md`、`README.md` 和 `AGENTS.md`。
2. 对照当前阶段目标，确认问题是否偏离架构。
3. 用 `git status` 和 `rg` 定位受影响文件。
4. 阅读相关上下文，不盲目全局替换。
5. 制定最小修复方案。
6. 修复后运行相关验证命令。
7. 如验证失败，如实记录 error message 并继续最小化修复。
8. 不通过跳过测试、削弱断言或隐藏错误来制造通过结果。

## 16. Roadmap

### Phase 0: Project Planning

- 创建 `codex.md`
- 创建 `README.md`
- 创建 `AGENTS.md`
- 创建 `.gitignore`
- 建立 PWA-first 与 iOS 预留目录结构
- 提交并 push 到 GitHub

### Phase 1: PWA App Skeleton

- 创建 Vite + React + TypeScript 项目骨架
- 配置 PWA manifest 和基础 service worker
- 创建基础目录与 design tokens
- 创建首页空壳
- 创建基础组件占位
- 加入 mock 数据
- 确保项目可运行、可构建

### Phase 2: Home Dashboard MVP

- 完成首页个人信息栏
- 完成模块网格
- 完成像素风基础视觉
- 完成 iPhone Safari 适配
- 添加基础测试

### Phase 3: Local Data Models

- 创建核心 TypeScript types
- 接入 Dexie + IndexedDB
- 使用统一 `records` 表完成模块化记录 CRUD
- 完成模块筛选、搜索、软删除
- 提供 JSON 导出/导入
- 预留 API 和 sync service
- 保持模型与未来 SwiftData / PostgreSQL 对齐

### Phase 4: Experiment Daily Records

- 基于统一 `records` 表实现实验每日记录，不新增独立实验表
- 使用 `recordDate` 支持按日期筛选
- 使用 `ExperimentDailyMetadata` 保存实验目的、样品信息、实验条件、实验步骤、现象记录、结果总结、待办事项和图片附件占位
- 选择实验模块后自动读取或创建当天记录
- 提供日期选择器，切换日期时读取或创建对应日期记录
- 图片附件本阶段仅保留文本占位，不实现真实文件管理

### Phase 5: Native iOS Planning and HealthKit

- 创建 `feature/healthkit` 分支
- 补充 Native iOS / HealthKit 架构边界文档
- 明确 `HealthKitService`、权限策略、mock-only Preview 和隐私规则
- 保持 PWA 可运行，不修改 `apps/pwa/src`
- 不创建 Xcode project、Swift 源码、证书、entitlement 或真实 HealthKit 数据

### Phase 6: Life Modules

- 饮食模块
- 旅游模块
- 视频模块
- 日常笔记模块
- 首页记录数量聚合

### Phase 7: Engineering Polish

- GitHub Actions
- README 更新
- 隐私说明
- 错误处理
- 空状态页面
- PWA install QA
- 后续原生迁移评估
