# Slist 简洁化更改计划

## 1. 目标

把 Slist 收敛为更适合移动端的四入口产品：

- **Today**：今天要完成的任务与快速记录。
- **Plan**：统一承载 Planner、Schedule、All Planned。
- **Projects**：项目成为主要组织方式，Boards 进入项目上下文。
- **Review**：统一承载 Worklog、Quick History、Daily Summary、Metrics。

首轮只简化入口、层级和默认呈现，不删除已有能力，不重写数据模型，并继续保持纯离线、local-first。

## 2. 设计原则

1. 默认路径只展示高频能力，低频能力放入 `More`、上下文菜单或 `Advanced`。
2. 先新增聚合入口，再隐藏重复入口；确认稳定后才考虑删除旧实现。
3. 桌面侧栏和移动底栏共享同一套一级信息架构。
4. 旧路由、快捷键、备份字段、功能开关和本地存储键首轮全部兼容。
5. Quick Add 永远保持一键可达，解析器语法和高级编辑能力继续保留。

## 3. 非目标

- 不重写任务、计划、统计或同步的数据模型。
- 不删除 Boards、Habits、Tags、插件或同步能力。
- 不立即删除 `/planner`、`/schedule`、`/scheduled-list` 等旧路由。
- 不改变离线运行方式，不引入必须联网才能使用的核心流程。

## 4. 分阶段实施

### 阶段 A：统一导航与路由底座（IMPL-1）

**目的**：先建立稳定的信息架构，后续页面收敛都基于同一入口模型。

**主要文件**：

- `src/app/app.routes.ts`
- `src/app/app.guard.ts`
- `src/app/core-ui/magic-side-nav/magic-nav-config.service.ts`
- `src/app/core-ui/mobile-bottom-nav/mobile-bottom-nav.component.ts`
- `src/app/core-ui/mobile-bottom-nav/mobile-bottom-nav.component.html`
- `src/app/core-ui/work-context-menu/work-context-menu.component.html`

**更改内容**：

1. 建立共享的一级入口定义：`Today / Plan / Projects / Review`。
2. 桌面侧栏和移动底栏都从该定义生成主要目的地。
3. Search、Help、Settings、Sync 等工具入口与页面目的地分离。
4. 新增 `/plan`、`/review` 聚合路由。
5. 旧路由继续可达，通过别名、重定向或新页面内部子视图兼容。
6. 为引导相关入口补充稳定的 `data-tour-id`，避免依赖 DOM 层级。

**验收**：

- 桌面与移动端一级目的地一致。
- 移动端底栏不再混合帮助、搜索等工具动作。
- 原有书签、快捷键和深链接仍能打开正确内容。
- 未登录、空项目、活动项目切换等 guard 行为没有回归。

**回滚**：保留原导航配置和旧路由；新入口可通过单一功能开关暂时关闭。

### 阶段 B1：合并 Plan（IMPL-2）

**目的**：消除 Planner、Schedule、All Planned 三个并列概念。

**主要范围**：Planner、Schedule、Scheduled List 相关路由和组件。

**更改内容**：

1. 新建 `Plan` 外壳，内部使用列表、日程、计划任务等切换模式。
2. 复用现有 selector、service 和页面组件，不复制计划状态。
3. 记住用户上次选择的 Plan 子视图，但默认进入最简单的列表视图。
4. 保留旧 URL，并映射到对应的 Plan 子视图。

**验收**：

- 用户从一个入口即可查看全部未来任务和日程。
- 新建、移动、安排任务后的数据与旧页面一致。
- 离线重启后视图和任务数据保持正确。

### 阶段 B2：合并 Review（IMPL-3）

**目的**：把历史、日志和指标收拢为一个回顾入口。

**更改内容**：

1. 新建 `Review` 外壳，首轮嵌入现有 Worklog、Quick History、Daily Summary、Metrics。
2. 用清晰的内部标签或分段控件切换，不把它们继续放在主导航。
3. 明确传递 Today、Project、Tag 上下文，不改各模块底层数据流。
4. 对原项目/标签 scoped 路由保持兼容。

**验收**：

- 四类回顾能力都可从 Review 到达。
- 项目和标签过滤结果与旧页面一致。
- 空数据、长周期统计和离线状态均有正确反馈。

### 阶段 B3：Projects-first 与次级能力（IMPL-4）

**目的**：让项目成为主要组织方式，减少 Boards、Habits、Tags 对导航的竞争。

**更改内容**：

1. Boards 移入项目详情或项目上下文菜单。
2. Habits 放入 `More` 或 Review 的次级入口。
3. Tags 默认作为筛选与批量组织能力，不再占用一级导航。
4. 功能开关和原路由继续保留，避免老用户能力丢失。

**验收**：

- 新用户仅理解 Projects 即可完成基本组织。
- Boards、Habits、Tags 最多两次操作可达。
- 旧项目、看板和标签数据无需迁移即可显示。

### 阶段 B4：简化任务创建与详情（IMPL-5）

**主要范围**：Quick Add、Add Task Bar、Task Detail 及其 actions 模板。

**更改内容**：

1. Quick Add 默认只突出标题、日期、项目。
2. 标签、估时、backlog 目标等低频字段放入“更多选项”。
3. 保留文本解析器和键盘操作，高级用户仍可快速录入。
4. 任务详情首屏只放完成、标题、日期、项目和备注等核心信息。
5. 删除重复按钮前先确认相同动作在上下文菜单或详情中可达。

**验收**：

- 新建普通任务不超过一次输入和一次确认。
- 仅使用键盘可以完成快速录入。
- 高级字段仍可编辑，已有任务字段不丢失。
- Backlog、重复任务、附件等边界流程通过回归测试。

### 阶段 B5：简化设置、帮助与首次引导（IMPL-6）

**主要文件**：

- `src/app/pages/config-page/config-page.component.html`
- `src/app/pages/config-page/config-page.component.ts`
- `src/app/features/config/global-config-form-config.const.ts`
- 首次运行与 Shepherd 引导相关文件

**更改内容**：

1. 将设置收敛为少量用户语言分类，例如：外观、任务与计划、数据与同步、通知、高级。
2. 只调整展示分组，继续复用现有 Formly 配置和动态插件/同步 section。
3. 首次引导缩短为：创建任务、安排日期、选择项目、完成任务。
4. 深层功能说明放到 Help 中按需触发。
5. 所有引导定位改用稳定的 `data-tour-id`。

**验收**：

- 常用设置能在一个分类层级内找到。
- 插件、同步提供商、备份和导入导出设置没有丢失。
- 新用户可以跳过引导，引导中途退出后不会卡住界面。

### 阶段 C：兼容、文案与验证（IMPL-7）

**目的**：在隐藏重复入口前完成兼容收口。

**更改内容**：

1. 统一 Today、Plan、Projects、Review 的翻译、快捷键名称、帮助文案。
2. 检查 `appFeatures`、默认全局配置、backup migration、storage keys，不删除历史字段。
3. 补充路由、导航可见性、Quick Add 默认态、引导触发和配置持久化测试。
4. 在 Android 真机/模拟器验证返回键、底栏、安全区、离线冷启动和旋转。
5. 验证通过后，才隐藏旧导航中的重复入口；旧 URL 继续保留至少一个发布周期。

**验收门槛**：

- 单元测试、相关集成测试和生产构建通过。
- Android 离线安装后可创建、计划、完成、回顾任务。
- 旧版本数据升级后任务、项目、设置和备份均正常。
- 核心流程无横向溢出、遮挡、重复返回或无法退出的问题。

## 5. 依赖与执行顺序

```text
IMPL-1 导航/路由底座
 ├─ IMPL-2 Plan
 ├─ IMPL-3 Review
 ├─ IMPL-4 Projects-first
 ├─ IMPL-5 任务录入/详情
 └─ IMPL-6 设置/帮助/引导
          ↓
IMPL-7 兼容、文案、测试与 Android 验证
```

`IMPL-2` 至 `IMPL-6` 可在 `IMPL-1` 稳定后并行，但涉及共享导航文件的修改必须回收到 `IMPL-1`，避免重复编辑。

## 6. 发布策略

1. **内部版本**：新增入口，旧入口仍显示，用于数据一致性验证。
2. **迁移版本**：默认显示四入口，旧能力移至 More/上下文菜单，旧路由继续工作。
3. **稳定版本**：根据使用与问题反馈决定是否清理重复 UI；持久化字段和旧路由另行评估，不随 UI 一起删除。

## 7. 完成定义

- 一级导航只有 Today、Plan、Projects、Review。
- 新用户无需理解 Boards、Tags、Worklog 等术语即可完成日常任务管理。
- 高频流程更短，进阶能力仍然可发现、可恢复、可离线使用。
- 桌面端与 Android 端行为一致，旧数据和旧链接保持兼容。
- 所有更改均有测试或明确的人工验证记录，并可按阶段回滚。
