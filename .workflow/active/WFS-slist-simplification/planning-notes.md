# Planning Notes

## User Intent

GOAL: Make Slist substantially simpler and easier to understand, especially on mobile.

SCOPE: Navigation, information architecture, task creation, onboarding, settings, and progressive disclosure of advanced features.

CONTEXT: Preserve existing capabilities and compatibility. Prefer hiding or regrouping advanced functions over deleting them. The intended primary navigation is Today, Plan, Projects, and Review.

## Initial Product Decisions

- Merge Planner, Schedule, and All Planned into Plan.
- Merge Worklog, Quick History, Daily Summary, and Metrics into Review.
- Keep Boards as a project-level view instead of a global destination.
- Treat Habits, plugins, integrations, and complex sync configuration as secondary or advanced features.
- Reduce default task creation to title, date, and project.
- Keep local-first and offline-first behavior as the default product story.

## Context Findings

- Current top-level routing still treats `planner`, `schedule`, `scheduled-list`, `boards`, and `habits` as separate primary destinations.
- Desktop drawer and mobile bottom nav do not share one simplified IA yet.
- Project and tag context menus already cluster review-like destinations and are a strong seam for the new `Review` concept.
- Settings are mostly metadata-driven, so regrouping tabs is lower risk than rewriting forms.
- Quick add already has a built-in progressive disclosure split between parser input and action buttons.
- Onboarding is tightly coupled to DOM selectors and must be simplified with the same release as nav changes.
# 冲突处理结论

- 采用“入口收敛、能力保留”的迁移策略。
- 新旧路由并存至少一个发布周期，避免书签和快捷键立即失效。
- 桌面与移动端共享一级信息架构，但工具入口允许采用不同容器。
- 首轮不删除配置键、备份字段、功能开关或底层数据模型。
- 引导改造前先补稳定的 `data-tour-id`，避免依赖易变 CSS 结构。
