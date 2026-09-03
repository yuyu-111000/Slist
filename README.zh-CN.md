# Slist

<p align="center">
  <img src="./build/icon.png" width="112" alt="Slist 图标">
</p>

<p align="center">
  <strong>把今天要做的事，真正做完。</strong><br>
  一款本地优先、离线可用的任务管理与时间追踪应用。
</p>

<p align="center">
  <a href="./README.md">English</a>
  ·
  <a href="./COMMERCIAL_USE.md">商业使用</a>
</p>

<p align="center">
  <img alt="代码许可：MIT" src="https://img.shields.io/badge/code%20license-MIT-2f80ed">
  <img alt="本地优先" src="https://img.shields.io/badge/data-local--first-22a06b">
  <img alt="支持平台" src="https://img.shields.io/badge/platform-Web%20%7C%20Desktop%20%7C%20Android-7b61ff">
  <img alt="Angular" src="https://img.shields.io/badge/Angular-TypeScript-dd0031">
</p>

---

Slist 不想成为又一个需要花时间维护的“效率系统”。

它把复杂能力收进四个清晰入口：**Today、Plan、Projects、Review**。你可以快速记下一件事、安排时间、开始专注，完成后回顾；需要标签、看板、习惯、插件或同步时，它们仍然在，但不会挡住日常工作。

## 四个入口，一条工作流

| 入口         | 用来做什么                             |
| ------------ | -------------------------------------- |
| **Today**    | 聚焦今天，添加、执行并完成任务         |
| **Plan**     | 在日程、计划列表和未来安排之间切换     |
| **Projects** | 按项目组织任务，保持长期工作有序       |
| **Review**   | 查看工作日志、历史记录、每日总结和统计 |

## 为什么选择 Slist

- **本地优先，离线可用**：核心任务数据与操作不依赖持续联网。
- **任务与时间在一起**：待办、估时、计时和复盘使用同一套上下文。
- **简单开始，按需展开**：常用字段优先，高级选项不会消失。
- **跨平台**：支持 Web、Electron 桌面端和 Capacitor 移动端。
- **能力完整**：子任务、重复任务、备注、附件、标签、看板、习惯和插件均可按需使用。
- **可选同步**：在需要多设备协作时，再配置相应同步方式。

## 快速开始

需要 Node.js 22 和 npm。

```bash
git clone https://github.com/yuyu-111000/Slist.git
cd Slist
npm install
npm run startFrontend
```

浏览器访问终端显示的本地地址即可。

启动 Electron 桌面端：

```bash
npm run start
```

## 开发与验证

```bash
npm run lint
npm run test:fast
npm run buildFrontend:prodWeb
```

常用目录：

```text
src/            Angular 应用源码
electron/       桌面端进程与系统集成
android/        Android 工程
ios/            iOS 工程
packages/       插件、服务与共享包
e2e/            Playwright 端到端测试
```

## 构建

```bash
# Web
npm run buildFrontend:prodWeb

# Windows
npm run dist:win

# Android Web 资源与原生工程同步
npm run buildFrontend:prodWeb
npm run sync:android
```

同步完成后可用 Android Studio 打开 `android/`，或通过对应平台的 Gradle Wrapper 构建 debug 包。正式商店包需要项目发布者的签名密钥。

## 参与贡献

欢迎提交 Issue、改进文档、补充测试或发起 Pull Request。开始修改前，请先运行现有测试，并尽量保持改动小而清晰。

- [提交问题](https://github.com/yuyu-111000/Slist/issues)
- [查看路线与计划](./.workflow/active/WFS-slist-simplification/IMPL_PLAN.md)
- [品牌与兼容性说明](./docs/BRANDING.md)

## 许可与商业合作

Slist 当前包含继承自上游、按 **MIT License** 提供的代码。MIT 允许个人和企业使用、修改、分发及销售代码，但必须保留相应版权与许可声明。完整条款见 [LICENSE](./LICENSE)。

为了支持项目持续开发，**Slist 名称、Logo、官方构建包及 Slist 自有品牌材料采用单独的商业使用政策**：

- 个人使用、学习、研究和非营利社区使用：免费。
- 以 Slist 品牌收费分发、提供付费托管/SaaS、集成销售或商业服务：需事先签订商业合作协议，并按协议约定进行收入分成。
- 分成比例、收入口径、结算周期和支持范围会根据合作模式书面约定。
- 仅使用 MIT 代码且移除 Slist 品牌标识的独立派生项目，仍按 MIT License 执行。

详情见 [商业使用与品牌政策](./COMMERCIAL_USE.md)。商业合作可通过 [GitHub Issue](https://github.com/yuyu-111000/Slist/issues/new?title=%E5%95%86%E4%B8%9A%E6%8E%88%E6%9D%83%E5%92%A8%E8%AF%A2) 发起咨询。

> “商用必须分成”属于商业授权条件，不是 [OSI 开源定义](https://opensource.org/osd)下的开源许可。Slist 保留 MIT 代码的既有权利，同时通过品牌授权与书面商业协议管理商业合作。

## 致谢

Slist 基于 Johannes Millan 创建的 Super Productivity 项目发展而来。感谢原作者和所有贡献者长期积累的代码、设计与经验。

---

<p align="center">少一点整理，多一点完成。</p>
