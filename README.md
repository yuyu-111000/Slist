# Slist

<p align="center">
  <img src="./build/icon.png" width="112" alt="Slist icon">
</p>

<p align="center">
  <strong>Turn today's intentions into finished work.</strong><br>
  A local-first, offline-capable task manager and time tracker.
</p>

<p align="center">
  <a href="./README.zh-CN.md">简体中文</a>
  ·
  <a href="./COMMERCIAL_USE.md">Commercial use</a>
</p>

<p align="center">
  <img alt="Code license: MIT" src="https://img.shields.io/badge/code%20license-MIT-2f80ed">
  <img alt="Local first" src="https://img.shields.io/badge/data-local--first-22a06b">
  <img alt="Platforms" src="https://img.shields.io/badge/platform-Web%20%7C%20Desktop%20%7C%20Android-7b61ff">
  <img alt="Angular" src="https://img.shields.io/badge/Angular-TypeScript-dd0031">
</p>

---

Slist is not another productivity system that takes more time to maintain than it saves.

It brings a powerful task-management toolkit into four clear destinations: **Today, Plan, Projects, and Review**. Capture a task, schedule it, focus, finish, and reflect. Tags, boards, habits, plugins, and sync are still available when you need them—without getting in the way of everyday work.

## Four destinations, one workflow

| Destination  | Purpose                                                     |
| ------------ | ----------------------------------------------------------- |
| **Today**    | Focus on what matters now; capture, run, and complete tasks |
| **Plan**     | Move between daily planning, schedules, and upcoming work   |
| **Projects** | Organize long-running work into clear, manageable contexts  |
| **Review**   | Inspect worklogs, history, daily summaries, and metrics     |

## Why Slist

- **Local-first and offline-capable:** core task workflows do not require a permanent internet connection.
- **Tasks and time in one place:** todos, estimates, tracking, and review share the same context.
- **Simple by default:** common fields stay visible while advanced options remain one step away.
- **Cross-platform:** built for the Web, Electron desktops, and Capacitor mobile apps.
- **Power when you need it:** subtasks, recurring tasks, notes, attachments, tags, boards, habits, and plugins.
- **Optional sync:** configure multi-device synchronization only when your workflow needs it.

## Quick start

Slist requires Node.js 22 and npm.

```bash
git clone https://github.com/yuyu-111000/Slist.git
cd Slist
npm install
npm run startFrontend
```

Open the local address shown in your terminal.

To launch the Electron desktop app:

```bash
npm run start
```

## Development and verification

```bash
npm run lint
npm run test:fast
npm run buildFrontend:prodWeb
```

Project layout:

```text
src/            Angular application
electron/       Desktop process and OS integrations
android/        Android project
ios/            iOS project
packages/       Plugins, services, and shared packages
e2e/            Playwright end-to-end tests
```

## Build

```bash
# Web
npm run buildFrontend:prodWeb

# Windows
npm run dist:win

# Android web assets and native project sync
npm run buildFrontend:prodWeb
npm run sync:android
```

After syncing, open `android/` in Android Studio or use the Gradle Wrapper for your platform to build a debug package. Store releases require the project publisher's signing key.

## Contributing

Issues, documentation improvements, tests, and focused pull requests are welcome. Please run the existing checks before submitting changes and keep each contribution small and easy to review.

- [Report an issue](https://github.com/yuyu-111000/Slist/issues)
- [Read the simplification roadmap](./.workflow/active/WFS-slist-simplification/IMPL_PLAN.md)
- [Read the branding and compatibility notes](./docs/BRANDING.md)

## License and commercial cooperation

Slist contains upstream code distributed under the **MIT License**. MIT permits personal and commercial use, modification, distribution, and sale, provided that the required copyright and license notices remain intact. See [LICENSE](./LICENSE) for the complete terms.

The **Slist name, logo, official builds, and Slist-owned brand materials are covered by a separate commercial-use policy**:

- Personal, educational, research, and non-profit community use is free.
- Selling Slist-branded distributions, offering a paid Slist-hosted service or SaaS, bundling official builds into a paid product, or providing commercial services under the Slist brand requires a written commercial agreement with revenue-sharing terms.
- The revenue share, revenue definition, settlement schedule, and support scope are agreed in writing for each partnership.
- Independent derivatives that comply with the MIT License and remove Slist branding remain governed by the MIT License.

Read the [Commercial Use and Brand Policy](./COMMERCIAL_USE.md). To discuss a partnership, [open a commercial licensing inquiry](https://github.com/yuyu-111000/Slist/issues/new?title=Commercial%20licensing%20inquiry).

> A mandatory commercial revenue share is a commercial licensing condition, not an open-source license under the [Open Source Definition](https://opensource.org/osd). Slist preserves the existing MIT rights while managing branded commercial cooperation through separate written agreements.

## Credits

Slist is based on Super Productivity, originally created by Johannes Millan. Thank you to the original author and every contributor whose code, design, and experience made this project possible.

---

<p align="center">Spend less time organizing. Finish more.</p>
