# Mentor — 学习驾驶舱

> 记录即成长，代码即笔记

---

## 🚀 快速开始

### 📱 移动端（推荐，零安装）

👉 **[点击在线体验](https://lingxiao-x.github.io/mentor/mobile/)** 👈

直接在浏览器打开，数据保存在本地，支持 JSON 导入导出。

### 💻 PC 端（本地运行）

```bash
git clone https://github.com/lingxiao-x/mentor.git
cd mentor
mvn spring-boot:run
```

启动后访问：👉 **[http://localhost:8080](http://localhost:8080)** 👈

---

## 📱 移动端使用指南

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
├── mobile/              # 📱 移动端（推荐）
│   ├── index.html       # SPA 入口
│   ├── css/app.css      # 移动端样式
│   └── js/              # 应用逻辑 + 数据存储
├── src/main/
│   ├── java/.../        # Java 后端代码
│   └── resources/       # 配置、模板、数据
├── pom.xml              # Maven 配置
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

#### 应急响应
- 网络安全应急响应与处置

---

## 🛠️ 技术栈

| 端 | 技术 |
|----|------|
| 移动端 | 原生 JS + localStorage + GitHub Pages |
| 桌面端 | Java 17 + Spring Boot 3.2 + H2 + Thymeleaf |

---

## 📄 开源协议

[GPL v3](LICENSE) © lingxiao-x
