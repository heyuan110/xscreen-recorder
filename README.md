# XScreen Recorder

[English](#english) | [中文](#中文)

---

<a id="english"></a>

A free, open-source desktop screen recorder built with Electron. Record your screen with optional microphone audio, add watermarks, and export HD MP4 — all processed locally with zero data uploads.

## Features

- **Screen Recording** — Capture full screen, application window, or browser tab with system audio loopback
- **Microphone Audio** — Optionally include microphone input for tutorials and demos
- **HD MP4 Export** — Record natively in MP4 format, no transcoding needed
- **Quality Selection** — Choose from source resolution, 1080p, or 720p
- **Custom Watermark** — Add text watermark with configurable position, size, color, and opacity
- **Pause / Resume** — Pause and resume recording at any time
- **Live Timer** — Real-time recording duration display
- **Dark / Light Theme** — Toggle between dark and light mode
- **Multi-Language** — English, 中文, Français, Español
- **Privacy First** — 100% local processing, your data never leaves your device

## Screenshots

![Screenshot](./screenshot.png)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- npm or yarn

### Install & Run

```bash
# Clone the repository
git clone https://github.com/heyuan110/screen-recorder-app.git
cd screen-recorder-app

# Install dependencies
npm install

# Start the app
npm start
```

### Build for macOS

```bash
npm run dist:mac
```

Build output will be in the `dist/` directory (`.dmg` and `.zip`).

### Download (Baidu Netdisk)

- File: `XScreenRecorder-0.0.1-arm64.dmg`
- Link: https://pan.baidu.com/s/1FjRpmOEMId0AWuJIfoK34w?pwd=5upm
- Extraction code: `5upm`

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Framework | [Electron](https://www.electronjs.org/) 35 |
| Frontend | Vanilla HTML / CSS / JavaScript |
| UI Style | Glassmorphism with CSS variables |
| Packaging | [electron-builder](https://www.electron.build/) |
| Recording API | MediaRecorder + getDisplayMedia |

## Project Structure

```
screen-recorder-app/
├── main.js          # Electron main process
├── preload.js       # Preload script (IPC bridge)
├── app/
│   └── index.html   # Renderer (UI + recording logic)
├── build/           # Build resources (icons, etc.)
├── package.json
└── .gitignore
```

## How It Works

1. **Setup** — Choose quality, toggle microphone and watermark options
2. **Record** — Click "Start Recording", select the screen source, and begin capturing
3. **Save** — Stop recording and save as MP4 via the native save dialog

The app uses Electron's `desktopCapturer` and `setDisplayMediaRequestHandler` to access screen sources, and the browser's `MediaRecorder` API to capture video. All processing happens locally.

## License

[MIT](./LICENSE)

## Author

**heyuan110** — [heyuan110.com](https://www.heyuan110.com)

---

<a id="中文"></a>

# XScreen Recorder（中文）

一款免费、开源的桌面录屏工具，基于 Electron 构建。支持录制屏幕、麦克风音频、自定义水印，导出高清 MP4 — 全程本地处理，不上传任何数据。

## 功能特性

- **屏幕录制** — 支持全屏、应用窗口、浏览器标签页录制，支持系统音频回环
- **麦克风录音** — 可选开启麦克风，适合录制教程和演示
- **高清 MP4 导出** — 浏览器原生 MP4 录制，无需转码
- **画质选择** — 支持原始分辨率、1080p、720p
- **自定义水印** — 可设置水印文本、位置、大小、颜色和透明度
- **暂停 / 继续** — 随时暂停和恢复录制
- **实时计时器** — 实时显示录制时长
- **深色 / 浅色主题** — 自由切换主题模式
- **多语言支持** — English、中文、Français、Español
- **隐私优先** — 100% 本地处理，数据不会离开你的设备

## 截图

![截图](./screenshot.png)

## 快速开始

### 环境要求

- [Node.js](https://nodejs.org/) >= 18
- npm 或 yarn

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/heyuan110/screen-recorder-app.git
cd screen-recorder-app

# 安装依赖
npm install

# 启动应用
npm start
```

### 打包 macOS 应用

```bash
npm run dist:mac
```

构建产物在 `dist/` 目录下（`.dmg` 和 `.zip`）。

### 网盘下载（百度网盘）

- 文件：`XScreenRecorder-0.0.1-arm64.dmg`
- 链接：https://pan.baidu.com/s/1FjRpmOEMId0AWuJIfoK34w?pwd=5upm
- 提取码：`5upm`

## 技术栈

| 组件 | 技术 |
|------|------|
| 框架 | [Electron](https://www.electronjs.org/) 35 |
| 前端 | 原生 HTML / CSS / JavaScript |
| UI 风格 | 毛玻璃拟态 + CSS 变量 |
| 打包工具 | [electron-builder](https://www.electron.build/) |
| 录制 API | MediaRecorder + getDisplayMedia |

## 项目结构

```
screen-recorder-app/
├── main.js          # Electron 主进程
├── preload.js       # 预加载脚本（IPC 桥接）
├── app/
│   └── index.html   # 渲染进程（UI + 录制逻辑）
├── build/           # 构建资源（图标等）
├── package.json
└── .gitignore
```

## 工作原理

1. **设置** — 选择画质，开启麦克风和水印选项
2. **录制** — 点击「开始录制」，选择录制源，开始采集
3. **保存** — 停止录制后通过系统保存对话框导出 MP4

应用使用 Electron 的 `desktopCapturer` 和 `setDisplayMediaRequestHandler` 获取屏幕源，通过浏览器 `MediaRecorder` API 采集视频。全部处理在本地完成。

## 开源协议

[MIT](./LICENSE)

## 作者

**heyuan110** — [heyuan110.com](https://www.heyuan110.com)
