# Mentor — 学习驾驶舱

> 记录即成长，代码即笔记

---

## 🚀 快速开始

### 🌐 在线体验（GitHub Pages，推荐）

👉 **[https://lingxiao-x.github.io/mentor/](https://lingxiao-x.github.io/mentor/)** 👈

- 电脑端 / 手机端浏览器直接打开
- 数据保存在浏览器本地（localStorage）
- 支持 JSON 导入导出备份

### 💻 本地运行

```bash
git clone https://github.com/lingxiao-x/mentor.git
cd mentor
python3 -m http.server 8080
```

启动后访问：👉 **[http://localhost:8080](http://localhost:8080)** 👈

---

## 📱 使用指南

### 添加到主屏幕

- **iOS Safari**：底部分享按钮 → 添加到主屏幕
- **Android Chrome**：菜单 → 安装应用

### 数据备份与迁移

1. 打开 App → ⚙️ 设置 → 导出数据到文件
2. 新设备导入：设置 → 从文件导入数据

⚠️ 清理浏览器缓存会丢失数据，建议定期备份

---

## 📁 项目结构

```
mentor/
├── index.html           # 🌐 主入口（响应式，桌面+移动）
├── css/app.css          # 应用样式（含响应式布局）
├── js/
│   ├── store.js         # 数据存储（localStorage + 默认数据）
│   └── app.js           # 应用逻辑（SPA 路由 + 渲染）
├── mobile/              # 📱 移动端独立版本
│   ├── index.html       
│   ├── css/app.css      
│   └── js/              
├── src/main/            # Java 后端（可选，本地开发用）
│   ├── java/.../        
│   └── resources/       
├── .github/workflows/   # GitHub Pages 自动部署
├── pom.xml              
└── README.md
```

---

## 📚 内置学习内容

### Python 教学

| 笔记 | 难度 |
|------|------|
| 环境搭建与 Hello World | ⭐ |
| 数据类型详解 | ⭐⭐ |
| 函数与参数传递 | ⭐⭐⭐ |
| 面向对象编程 | ⭐⭐⭐ |
| 文件操作与异常处理 | ⭐⭐ |
| 标准库速查 | ⭐⭐ |
| NumPy 基础 | ⭐⭐ |
| Pandas 入门 | ⭐⭐⭐ |

### Java / Spring Boot

- Spring Boot 快速入门
- JPA 实体映射基础
- H2 嵌入式数据库使用指南
- Thymeleaf 模板引擎基础

### WPS Office 教学

#### 基础入门
- WPS Office 入门：界面与基础操作
- WPS 文字：排版与格式设置
- WPS 表格：函数与公式基础
- WPS 演示：快速制作专业幻灯片
- WPS Office 高频快捷键与效率技巧

#### 计算机等级考试
- 全国计算机一级 MS Office 冲刺（WPS 版）
- 全国计算机二级 WPS 高级应用冲刺

#### 进阶教学
- WPS 文字长文档：目录、交叉引用与样式
- WPS 文字邮件合并：批量生成证书/通知
- WPS 表格数据透视表：从入门到精通
- WPS 表格条件格式与数据验证
- WPS 表格高级函数：VLOOKUP / INDEX+MATCH

#### 高级教学
- WPS 宏与 VBA 入门：录制、运行与调试
- WPS 云文档协同：多人协作与权限管理
- WPS 数组公式与 SUMPRODUCT 高级应用

### 网络安全素质教育

#### 法律法规与意识
- 网络安全法律法规与政策入门（网安法/数安法/个保法）
- 个人信息保护与隐私安全
- 社会工程学攻击防范

#### 安全防护
- 常见网络威胁与安全防护
- 密码安全与身份认证
- 加密技术与安全传输基础

#### 等级考试
- 全国计算机一级 MS Office 冲刺（WPS 版）
- 全国计算机二级 WPS 高级应用冲刺
- 网络安全等级考试重点（三级/四级）

### 计算机等级考试（NCRE）完整教学

#### 全景指南
- NCRE 全景指南（2024 版）：一至四级全部科目总览

#### 一级科目
- 计算机基础及 WPS Office 应用（科目 14）
- 计算机基础及 MS Office 应用（科目 15）
- 计算机基础及 Photoshop 应用（科目 16）
- 网络安全素质教育（科目 17）
- 人工智能与大模型基础（科目 18）

#### 二级·程序设计类
- C 语言程序设计（科目 24）
- Java 语言程序设计（科目 28）
- C++ 语言程序设计（科目 61）
- Web 程序设计（科目 64）
- Python 语言程序设计（科目 66）

#### 二级·数据库类
- Access 数据库程序设计（科目 29）
- MySQL 数据程序设计（科目 63）
- openGauss 数据库程序设计（科目 68）

#### 二级·办公/辅助设计
- MS Office 高级应用与设计（科目 65）
- WPS Office 高级应用与设计（科目 67）
- CAD 设计与综合应用（科目 69）

#### 三级科目
- 网络技术（科目 35）
- 数据库技术（科目 36）
- 信息安全技术（科目 38）
- 嵌入式系统开发技术（科目 39）
- Linux 应用与开发技术（科目 71）

#### 四级工程师
- 网络工程师（科目 41）
- 数据库工程师（科目 42）
- 信息安全工程师（科目 44）
- 嵌入式系统开发工程师（科目 45）
- Linux 应用与开发工程师（科目 46）

#### 应急响应
- 网络安全应急响应与处置

### 进阶与高级教学

#### WPS Office 进阶
- WPS 文字 VBA 自动化编程
- WPS 表格 Power Query 数据处理
- WPS 演示高级动画与交互

#### WPS Office 高级
- WPS VBA 高级：对话框、API 与事件
- Python + WPS 自动化：COM 接口编程

#### Python 进阶
- Python 装饰器与元编程
- Python 并发编程：多线程/多进程/协程
- Python 类型系统与 Type Hints

#### Python 高级
- Python 设计模式实战
- Python 性能优化与 Profiling

#### 网络安全进阶
- Web 渗透测试实战（OWASP Top 10 + Burp Suite）
- 逆向工程入门（x64dbg/IDA/Ghidra）

#### 网络安全高级
- 恶意代码分析基础
- 高级密码学应用（国密/PKI）
- 数字取证与证据分析

#### Java 进阶
- Spring Boot 高级特性（AOP/事务/缓存/安全）

#### Java 高级
- JVM 性能调优实战
- 微服务架构设计

---

## 🛠️ 技术栈

| 端 | 技术 |
|----|------|
| 前端（主） | 原生 HTML/CSS/JS + localStorage + GitHub Pages |
| 前端（移动） | 同上，独立版本在 `mobile/` 目录 |
| 后端（可选） | Java 17 + Spring Boot 3.2 + H2 + Thymeleaf |

---

## 🚢 GitHub Pages 部署

### 自动部署（推荐）

项目已包含 GitHub Actions 工作流（`.github/workflows/deploy.yml`），push 到 `main` 分支后自动部署。

**设置步骤：**
1. 仓库 Settings → Pages → Source 选择 "GitHub Actions"
2. 推送到 `main` 分支即自动部署

### 手动部署

将以下文件推送到 GitHub 仓库根目录即可：
- `index.html`、`css/`、`js/`、`404.html`、`.nojekyll`

---

## 📄 开源协议

[GPL v3](LICENSE) © lingxiao-x
