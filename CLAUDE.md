# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

纯静态油气科普网站，用 HTML、CSS 和原生 JavaScript 构建，无框架、无构建工具。当前起步阶段，仅含首页，计划新增知识页、勘探开发页、安全科普页。

## Tech Stack

- **Only** HTML5 + CSS3 + vanilla JavaScript — 禁止引入 React、Vue、Tailwind、jQuery 等任何依赖
- No build tools, no bundlers, no npm
- No external web fonts

## Directory Structure

```
/
├── index.html              # 首页
├── knowledge.html          # 油气知识页（待建）
├── exploration.html        # 勘探开发页（待建）
├── safety.html             # 安全科普页（待建）
├── assets/
│   ├── style.css           # 全局样式（所有页面共享）
│   └── main.js             # 全局 JS（各页共用）
```

## Style & Design Guidelines

- 配色：深蓝（#1a365d 系）为主色，暖灰（#f5f7fa / #e0e7ef）为背景与边框
- 语气：中文书面语，专业、稳重、严谨
- 布局：居中单栏（max-width ~800px），克制留白
- 所有页面复用 `assets/style.css`，新增页面先检查是否只需补充样式类，不轻易新建样式文件

## Convention

- 页面文件放根目录，样式与脚本放 `assets/`
- 新增页面时：首页导航加入入口链接 → 所有页面顶部包含返回首页的导航 → 底部统一页脚
- 不使用 `<style>` 或 `<script>` 内联块 —— 统归 `assets/` 下的全局文件

## Common Tasks

- **查看效果**：直接用浏览器打开对应 `.html` 文件
- **新增页面**：在根目录新建 `.html`，在 `assets/style.css` 补充所需样式类，首页导航添加入口链接
- **统一检查**：页面间导航一致性、配色统一性、内部链接有效性
