# LifePixelLog

LifePixelLog 是一个像素简笔画漫画风格的个人生命过程记录 App，用于记录学习、实验、饮食、旅行、视频素材、健康状态和日常笔记。

当前优先开发 Web/PWA 版本，目标是在 iPhone Safari 中添加到主屏幕并像 App 一样使用。后续保留迁移到 SwiftUI + SwiftData + HealthKit 原生 iOS App 的架构。

## 新会话交接

如果在新的 Codex 页面继续开发，请先阅读：

- `AGENTS.md`
- `codex.md`
- `README.md`
- `docs/DEVELOPMENT_HANDOFF.md`

当前基线：

- 当前分支：`feature/healthkit`
- 当前阶段：Phase 5 Native iOS / HealthKit Planning
- Phase 4 基线提交：`92c581a feat: add experiment daily records`
- 当前 PWA 包路径：`apps/pwa`
- 根目录没有 `package.json`，所有 npm 命令都在 `apps/pwa` 下执行。

## 功能概览

计划中的核心模块：

- 首页仪表盘：个人信息、日期、今日记录数量、健康摘要和模块网格。
- 学习模块：学习科目、学习笔记、学习时长、关键词、复习日期。
- 实验模块：实验项目、按日期组织实验记录、当天记录自动进入或创建。
- 饮食模块：早餐、午餐、晚餐、加餐、心情和照片占位。
- 旅游模块：地点、时间、游记和照片占位。
- 视频模块：视频、课程、电影或灵感素材记录。
- 日常笔记：当天想法、灵感、待办和情绪。
- 健康模块：PWA 阶段为占位；原生 iOS 阶段接入 HealthKit 步数。

## 当前开发状态

当前阶段：Phase 5 Native iOS / HealthKit Planning

已规划内容：

- 项目愿景与产品目标。
- PWA-first 技术路线。
- 后续 SwiftUI + HealthKit 原生迁移路线。
- 目录结构。
- 数据模型。
- UI design system。
- Git/GitHub 工作流。
- 隐私与调试规则。

Phase 3 已在首页 MVP 上接入 Dexie + IndexedDB 本地数据层，支持统一记录表、模块筛选、新增、编辑、软删除、搜索和 JSON 导入导出。

Phase 4 已在实验模块中加入按日期记录能力：选择实验模块后自动读取或创建当天实验记录，支持实验日期、实验项目、实验目的、样品信息、实验条件、实验步骤、现象记录、结果总结、待办事项和图片附件占位。

Phase 5 已完成原生 iOS / HealthKit 最小规划收尾：明确 PWA 继续保持可运行，HealthKit 只能在后续 Native iOS 路线中通过 `HealthKitService` 接入；本阶段不读取真实 HealthKit 数据，不创建 Xcode project，不提交 Apple 证书、provisioning profile、entitlement、本地构建缓存或隐私数据。

## 技术栈

### 当前优先路线：Web/PWA

- TypeScript
- React
- Vite
- Tailwind CSS
- PWA Manifest
- Service Worker
- Dexie.js + IndexedDB
- Vitest
- React Testing Library
- Playwright

### 后续原生 iOS 路线

- Swift
- SwiftUI
- SwiftData
- HealthKit
- PhotosUI
- Foundation Calendar
- SwiftUI Preview

Python 只允许作为辅助脚本使用，例如生成 mock 数据、处理文档或生成占位资源，不参与 App 主体逻辑。

## 项目架构

仓库采用 monorepo-style 结构：

- `apps/pwa`: 当前优先开发的 iPhone Safari PWA。
- `apps/ios/LifePixelLog`: 后续 SwiftUI/HealthKit 原生 iOS App 预留结构。
- `docs`: 架构决策和补充文档。
- `scripts`: 辅助脚本。
- `assets`: 像素风占位资源。
- `.github/workflows`: 后续 CI 配置。

PWA 架构原则：

- UI 组件只负责展示。
- 业务逻辑放在 `features` 或 `services`。
- 本地数据访问通过 `src/db/repositories` 封装。
- UI 不直接操作 Dexie 或 IndexedDB。
- 统一 `records` 表通过 `moduleId` 区分学习、实验、饮食、旅游、视频、日常笔记和健康模块。
- 数据模型保留 `userId`、`syncStatus`、`version`、`deletedAt` 等字段，为未来 Supabase/PostgreSQL 或其他云同步方案预留。

原生 iOS 架构原则：

- SwiftUI App Lifecycle。
- SwiftData 持久化。
- HealthKit 逻辑全部放入 `HealthKitService`。
- View 不直接读取 HealthKit 或承载复杂业务逻辑。

## 目录结构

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
│           ├── ViewModels/
│           ├── Services/
│           ├── Components/
│           ├── Resources/
│           ├── PreviewContent/
│           └── Utilities/
├── docs/
├── scripts/
├── assets/
└── .github/
```

## 如何运行 PWA

Phase 4 当前可运行 PWA。运行方式：

```bash
cd apps/pwa
npm install
npm run dev -- --port 5173 --strictPort
```

常用验证命令：

```bash
cd apps/pwa
npm run lint
npm run typecheck
npm run test
npm run build
npm audit --audit-level=moderate --cache .npm-cache
```

然后在浏览器中打开本地开发地址。iPhone 真机调试时，应让手机和开发机处于同一局域网，并访问 Vite 暴露的 network URL。

最新 Phase 5 验证结果：

- `npm run build`: 通过。

Phase 4 完成时，`npm run lint`、`npm run typecheck`、`npm run test`、`npm run build`、`npm audit --audit-level=moderate --cache .npm-cache` 均通过。

## 如何在 Xcode 中运行

Phase 5 仍未创建 Xcode project。进入原生 iOS 实现阶段后，预计流程为：

1. 打开 `apps/ios/LifePixelLog` 下的 Xcode project 或 workspace。
2. 选择 iOS 17+ simulator 或已连接 iPhone。
3. 配置 Team 和 Bundle Identifier。
4. 确认 HealthKit capability 仅在需要时开启。
5. 使用 Xcode Run 启动。

## 如何在 iPhone 真机测试

### PWA

1. 在开发机启动 PWA dev server。
2. 使用同一局域网下的 iPhone Safari 打开 network URL。
3. 点击 Safari share button。
4. 选择 Add to Home Screen。
5. 从主屏幕启动 LifePixelLog。

### Native iOS

1. 使用 Xcode 打开项目。
2. 连接 iPhone 并信任开发机。
3. 配置签名 Team。
4. 如需测试 HealthKit，开启 HealthKit capability。
5. 在真机运行并按系统弹窗授权。

不得使用真实敏感健康数据作为测试 fixture 或提交内容。

## Git 工作流

如果本地尚未初始化：

```bash
git init
git remote add origin https://github.com/GYT-010/system.git
```

稳定分支：

```text
main
```

阶段分支：

```text
feature/project-planning
feature/app-skeleton
feature/home-dashboard
feature/swiftdata-models
feature/experiment-records
feature/healthkit
feature/life-modules
feature/docs-and-ci
```

每个阶段完成后执行：

```bash
git status
git add .
git commit -m "clear English commit message"
git push origin current-branch
```

## 数据架构

当前 PWA 使用 Dexie.js 封装 IndexedDB，本地优先，不接真实后端。

核心表：

- `profiles`: 本地个人信息，预留 `userId`、`syncStatus`、`version`。
- `modules`: 模块配置，例如学习、实验、饮食、旅游、视频、日常笔记、健康。
- `records`: 统一记录表，通过 `moduleId` 区分模块；Phase 4 增加 `recordDate` 和 `metadata`，用于实验每日记录等结构化场景。
- `media`: 媒体占位表，当前不实现真实文件管理。
- `settings`: key-value 设置表。

记录使用软删除：删除时写入 `deletedAt`，默认列表隐藏已删除记录。

Phase 4 实验每日记录通过统一 `records` 表实现：

- `recordDate`: 日期筛选字段。
- `metadata.kind = "experimentDaily"`: 标识结构化实验每日记录。
- `metadata.projectTitle`: 实验项目名。
- `metadata.experimentDate`: 实验日期。
- `metadata.fields`: 实验目的、样品信息、实验条件、实验步骤、现象记录、结果总结、待办事项、图片附件占位。

当前限制：

- PWA 不能读取 HealthKit。
- 实验模块 UI 当前以单日结构化记录为主，多实验项目列表和项目详情仍未实现。
- 图片附件仍是文本占位，没有真实媒体文件管理。
- 没有后端、登录、云同步或 App Store 配置。

## 后续优化计划

- Phase 1: 创建 PWA app skeleton。
- Phase 2: 完成首页 MVP。
- Phase 3: 接入 Dexie + IndexedDB，完成统一记录 CRUD。
- Phase 4: 完成实验模块按日期记录。
- Phase 5: 完成原生 iOS / HealthKit 架构边界规划。
- Next: 创建最小 SwiftUI skeleton 与 `HealthKitService` skeleton，但不提交证书、真实 HealthKit 数据或本地构建缓存。
- Phase 6: 完成饮食、旅行、视频、日常笔记模块。
- Phase 7: 加入 GitHub Actions、隐私说明、错误处理和 PWA install QA。

## 隐私说明

- LifePixelLog 默认采用 local-first 思路。
- 不提交真实 HealthKit 数据、用户隐私数据、token、API key、证书或本地数据库 dump。
- PWA 阶段不读取 HealthKit。
- 原生 iOS 阶段只有在用户授权后才读取 HealthKit。
- HealthKit 第一版只读取步数，心率、睡眠和能量消耗先保留占位。

## 常见问题

### 当前是否可以运行 App？

可以运行 PWA 骨架、首页 MVP、本地记录 CRUD 和实验按日期记录。进入 `apps/pwa` 后执行 `npm install` 和 `npm run dev`。

### 为什么优先 PWA 而不是 SwiftUI？

当前目标是在 iPhone Safari 中快速获得可安装、可迭代的个人使用版本。SwiftUI + HealthKit 会作为后续原生路线保留。

### PWA 可以读取 HealthKit 吗？

不能直接读取。PWA 阶段只显示健康占位或手动记录。真实 HealthKit 读取需要后续原生 iOS App。

### 后续能迁移到 SwiftUI 吗？

可以。当前数据模型、模块命名和目录规划会尽量与未来 SwiftData/SwiftUI 结构对齐。

### 是否可以提交本地测试数据？

不要提交真实个人数据、真实健康数据或任何敏感信息。测试只能使用 mock 数据。
