# Mentor — 学习驾驶舱

> 记录即成长，代码即笔记

## 快速开始

**在线体验** → [https://lingxiao-x.github.io/mentor/](https://lingxiao-x.github.io/mentor/)

**本地运行**
```bash
git clone https://github.com/lingxiao-x/mentor.git
cd mentor && python3 -m http.server 8080
# 访问 http://localhost:8080
```

## 内容分类

| 分类 | 涵盖领域 |
|------|---------|
| 编程开发 | Python / Java / C++ / Go / Rust |
| 数字媒体 | PS / AI / PR / AE / 3D / UI/UX |
| 移动应用 | Android / iOS / Flutter / RN / 小程序 |
| 大数据与AI | Hadoop / Spark / PyTorch / LLM |
| 网络安全 | 渗透测试 / 逆向 / 取证 / 密码学 |
| 办公效率 | WPS Office / 计算机等级 |
| Web前端 | Vue / React / Angular / Next.js |
| 开发工具 | Git / VS Code / Docker / Linux |

## 特色功能

- 📝 笔记、标签、错误日志三位一体
- 🔖 三级分类体系：大分类 → 小分类 → 专业领域
- 💻 环境配置、工具下载教程全覆盖
- 🌐 响应式设计，PC / 移动端双版本
- 💾 localStorage 本地存储 + JSON 导入导出

## 项目结构

```
mentor/
├── index.html           # 入口（响应式）
├── css/  js/            # 样式与逻辑
├── mobile/              # 移动端独立版本
├── src/main/            # Java 后端（可选）
└── .github/workflows/   # GitHub Pages 自动部署
```

## 技术栈

- 前端：原生 HTML/CSS/JS + localStorage + GitHub Pages
- 后端（可选）：Java 17 + Spring Boot 3.2 + H2

## 部署

- GitHub Actions 自动部署 → Settings → Pages → Source: GitHub Actions
- 支持 JSON 导入导出备份，清理缓存前请先导出

## 开源协议

[GPL v3](LICENSE) © lingxiao-x
