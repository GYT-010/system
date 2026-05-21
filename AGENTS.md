# AGENTS.md

本文件定义 Codex / AI Coding Agent 在 LifePixelLog 项目中的工程约束。除非用户明确覆盖，本文件优先适用于本仓库内所有工作。

## 0. 当前交接快照

- 当前日期：2026-05-21。
- 当前优先路线：Web/PWA first，目标是在 iPhone Safari 中添加到主屏幕并像 App 一样使用。
- 当前分支：`feature/experiment-records`。
- Phase 4 基线提交：`92c581a feat: add experiment daily records`。
- 当前已完成到 Phase 4：
  - Phase 0：项目规划、核心文档、PWA-first monorepo 结构。
  - Phase 1：`apps/pwa` Vite + React + TypeScript + PWA skeleton。
  - Phase 2：首页仪表盘 MVP、像素风模块卡片、健康占位。
  - Phase 3：Dexie + IndexedDB 本地数据层、统一 `records` 表、CRUD、软删除、搜索、JSON 导入导出。
  - Phase 4：实验模块按日期自动读取或创建每日记录，结构化字段存入 `metadata.kind = "experimentDaily"`，不拆独立实验表。
- 当前 PWA 包路径：`apps/pwa`。根目录没有 `package.json`。
- 常用命令：
  - `cd apps/pwa`
  - `npm install`
  - `npm run dev -- --port 5173 --strictPort`
  - `npm run lint`
  - `npm run typecheck`
  - `npm run test`
  - `npm run build`
  - `npm audit --audit-level=moderate --cache .npm-cache`
- 最新已知验证结果：Phase 4 完成时 `lint`、`typecheck`、`test`、`build`、`npm audit` 均通过；`test` 为 `3 passed` / `10 passed`。
- 下一阶段建议：Phase 5 使用 `feature/healthkit`，先做 Native iOS / HealthKit 规划与最小 SwiftUI 骨架，不要推翻 PWA 结构。
- 新会话继续开发前，除了阅读本文件，还必须阅读 `docs/DEVELOPMENT_HANDOFF.md`。

## 1. 工作前置规则

- 每次继续开发、修复 bug、添加新模块、重构代码或排查构建问题前，必须先阅读：
  - `codex.md`
  - `README.md`
  - `AGENTS.md`
  - `docs/DEVELOPMENT_HANDOFF.md`
- 不允许绕过项目架构随意创建文件。
- 不允许在不了解上下文的情况下直接重写目录、模型或核心组件。
- 如果出现编译错误、功能冲突、目录混乱、命名不一致，必须先回到 `codex.md` 和 `README.md` 对照架构，再制定最小修复方案。

## 2. 沟通规范

- 日常沟通、需求澄清、进度说明、总结反馈统一使用中文。
- 技术资产保持英文原文，包括文件名、目录名、类型名、函数名、变量名、CLI 命令、error message、package 名称、branch 名称和 commit hash。
- 每次回复用户时必须包含：
  - 本次完成内容
  - 修改或新增文件列表
  - 是否已编译通过或为何未运行编译
  - Git 提交信息
  - 下一步建议

## 3. 架构规则

- 当前优先开发 Web/PWA 版本。
- 后续保留 SwiftUI + SwiftData + HealthKit 原生 iOS App 迁移路线。
- PWA 主体逻辑使用 TypeScript/React，不使用 Python 作为 App 主体语言。
- Python 仅可用于辅助脚本，例如生成 mock 数据、处理文档、生成占位资源。
- 原生 iOS 阶段必须使用 SwiftUI 页面结构和 SwiftData 本地持久化。
- HealthKit 相关逻辑必须单独放入 `HealthKitService`。
- View 或 UI component 不得直接承载复杂业务逻辑。
- 不允许引入无关复杂依赖、框架或服务。
- 不允许为未确认需求提前搭建复杂兼容层或过度抽象。

## 4. 目录规则

- PWA 代码放在 `apps/pwa`。
- 后续 iOS 原生代码放在 `apps/ios/LifePixelLog`。
- 可复用文档放在 `docs`。
- 辅助脚本放在 `scripts`。
- 资源占位放在 `assets`。
- GitHub Actions 放在 `.github/workflows`。
- 新建文件必须符合当前阶段目标和既有目录边界。

## 5. 编码规则

- 代码应直白、可读、可维护。
- 遵循 YAGNI 原则，只实现当前明确需要的功能。
- 不做与当前任务无关的重构、格式化或重命名。
- 不把所有业务逻辑堆在 View 或 component 中。
- 单个源码文件明显过长时，应按职责抽离。
- 命名要与 `codex.md` 中的数据模型和模块命名保持一致。
- 每个主要 SwiftUI 页面在原生 iOS 阶段必须提供 Preview。

## 6. 隐私与安全规则

- 禁止提交真实密码、API key、token、private key、secret、Cookie、Session。
- 禁止提交 `.env`、本地密钥文件、Apple 开发者证书、provisioning profile、私有证书。
- 禁止提交真实 HealthKit 数据、个人隐私数据、本地数据库 dump 或构建缓存。
- 日志不得包含用户私密信息。
- 任何上传、导出、同步或云备份功能必须先经过用户确认。

## 7. 测试与验证规则

- 修改后必须优先运行项目已有验证命令，例如 `lint`、`typecheck`、`test`、`build`。
- 如果某项检查无法运行，必须说明原因，例如脚本不存在、依赖缺失或当前阶段尚未创建项目。
- 不伪造测试结果、lint 结果、typecheck 结果或 build 结果。
- 不为了让测试通过而跳过测试、削弱断言或隐藏错误。
- 编译失败时必须先分析错误原因，再做最小化修复。

## 8. Git 工作流

- 如果本地尚未初始化 Git：

```bash
git init
git remote add origin https://github.com/GYT-010/system.git
```

- 稳定分支使用 `main`。
- 每个阶段使用 feature branch：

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

- 每个阶段完成后必须执行：

```bash
git status
git add .
git commit -m "clear English commit message"
git push origin current-branch
```

- 不执行破坏性 Git 操作，例如 `git reset --hard`、强制覆盖用户修改或批量删除文件，除非用户明确要求。

## 9. 阶段完成反馈

每个阶段完成后，必须向用户说明：

- 修改了什么。
- 修改或新增了哪些文件。
- 运行了哪些检查。
- 是否编译或构建通过。
- Git commit message。
- 是否已 push。
- 下一步建议。
