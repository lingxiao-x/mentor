# Mentor — 我的学习驾驶舱

> **记录即成长，代码即笔记**

这不是一个"教学平台"，而是我的学习驾驶舱。所有代码、配置、甚至报错信息，都是我学习路径的一部分。不追求完美，只追求真实。

---

## 📑 目录导航

- [✨ 项目理念](#-项目理念)
- [🚀 快速开始](#-快速开始)
- [🌐 页面功能一览](#-页面功能一览)
- [📁 项目结构](#-项目结构)
- [🛠️ 技术栈](#-技术栈)
- [📝 关于这个仓库](#-关于这个仓库)
- [📄 开源协议](#-开源协议)
- [🆘 常见问题](#-常见问题)

---

## ✨ 项目理念

### 1. 核心理念：记录即成长，代码即笔记

- 这不是一个"教学平台"，而是我的学习驾驶舱。
- 所有代码、配置、甚至报错信息，都是我学习路径的一部分。不追求完美，只追求真实。

### 2. 技术原则：极简启动，零门槛运行

- **开箱即用**：得益于 H2 嵌入式数据库，任何人 `git clone` 后，只需 `mvn spring-boot:run` 就能跑起来，无需安装 MySQL、Redis 等外部依赖。
- **单一产物**：最终打包成一个可执行的 Jar 包，部署即拷贝，降低运维心智负担。

### 3. 架构哲学：关注分离，先分再合

- **前后端分离**（哪怕是单体项目）：前端专注界面交互，后端专注业务逻辑和数据持久化。方便未来将前端独立为 Vue/React 项目。
- **面向接口编程**：Service 层和 Repository 层定义清晰接口，未来即使要迁移到 MySQL，只需改配置，不用改业务代码。

### 4. 数据管理：轻量但不随意

- 虽然使用 H2 文件模式存储，但建表语句（`schema.sql`）和数据初始化（`data.sql`）版本化管理。
- 这意味着任何时候拉取项目，都能拥有一致的初始数据，避免了"在我电脑上能跑"的尴尬。

### 5. 开源态度：开放但受保护

- 采用 **GPL v3** 许可证。代码公开供大家参考学习，但任何基于本项目的修改版本如果对外分发，也必须开源。
- 这既是对自己劳动成果的尊重，也是对开源社区"互惠互利"原则的坚持。

---

## 🚀 快速开始

### 第一步：安装环境

你需要安装以下软件：

| 软件 | 版本要求 | 下载链接 |
|------|---------|---------|
| JDK | 17+ | [Adoptium](https://adoptium.net/) |
| Maven | 3.8+ | [Maven 官网](https://maven.apache.org/download.cgi) |
| Git | 最新版 | [Git 官网](https://git-scm.com/downloads) |
| 浏览器 | Chrome/Edge/Firefox | 推荐最新版 |

> 💡 **Windows 用户**：建议使用 [Scoop](https://scoop.sh/) 或 [Chocolatey](https://chocolatey.org/) 一键安装  
> 💡 **Mac 用户**：建议使用 Homebrew 安装：`brew install openjdk@17 maven git`  
> 💡 **Linux 用户**：`sudo apt install openjdk-17-jdk maven git`

### 第二步：克隆并启动

```bash
# 克隆仓库
git clone https://github.com/lingxiao-x/mentor.git

# 进入项目目录
cd mentor

# 一键启动（无需安装任何外部数据库）
mvn spring-boot:run

# 启动成功后，打开浏览器访问：
# http://localhost:8080
```

> ⏳ **首次启动说明**：Maven 会自动下载所有依赖，第一次可能需要几分钟。后续启动会非常快。

### 第三步：访问页面

启动成功后，在浏览器打开 `http://localhost:8080`，你将看到仪表盘首页。

---

## 🌐 页面功能一览

| 页面 | 路径 | 功能说明 |
|------|------|---------|
| 📊 **仪表盘** | [http://localhost:8080/](http://localhost:8080/) | 总览统计、最近笔记、踩坑记录、分类分布 |
| 📝 **笔记列表** | [http://localhost:8080/notes](http://localhost:8080/notes) | 浏览、搜索、筛选所有学习笔记 |
| ✍️ **新建笔记** | [http://localhost:8080/notes/new](http://localhost:8080/notes/new) | 创建新的学习笔记，支持分类、标签、难度 |
| 📖 **笔记详情** | [http://localhost:8080/notes/{id}](http://localhost:8080/notes/{id}) | 查看笔记完整内容、关联踩坑记录 |
| 🐛 **踩坑记录** | [http://localhost:8080/errors](http://localhost:8080/errors) | 记录和管理遇到的问题及解决方案 |
| ➕ **记录新坑** | [http://localhost:8080/errors/new](http://localhost:8080/errors/new) | 快速记录问题，关联笔记，标记严重级别 |
| 🏷️ **分类管理** | [http://localhost:8080/categories](http://localhost:8080/categories) | 管理学习分类（Java、Spring Boot 等） |
| ℹ️ **关于页面** | [http://localhost:8080/about](http://localhost:8080/about) | 项目理念、技术说明、开源协议 |

### 🔧 管理工具

| 工具 | 路径 | 说明 |
|------|------|------|
| 🗄️ **H2 控制台** | [http://localhost:8080/h2-console](http://localhost:8080/h2-console) | 直接查看和编辑数据库（无需密码） |
| 🔌 **API 文档** | [http://localhost:8080/api/dashboard](http://localhost:8080/api/dashboard) | REST API 接口数据 |

### 📮 API 接口列表

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/dashboard` | 仪表盘统计数据 |
| GET | `/api/notes` | 笔记列表（支持分页、搜索） |
| GET | `/api/notes/{id}` | 笔记详情 |
| POST | `/api/notes` | 创建笔记 |
| PUT | `/api/notes/{id}` | 更新笔记 |
| DELETE | `/api/notes/{id}` | 删除笔记 |
| GET | `/api/errors` | 踩坑记录列表 |
| GET | `/api/categories` | 分类列表 |
| GET | `/api/tags` | 标签列表 |

---

## 📁 项目结构

```
mentor/
├── src/
│   ├── main/
│   │   ├── java/com/lingxiao/mentor/
│   │   │   ├── MentorApplication.java    # 启动类
│   │   │   ├── config/                    # 配置类
│   │   │   ├── controller/                # 控制器（页面+API）
│   │   │   ├── entity/                    # JPA 实体
│   │   │   ├── repository/                # 数据访问层
│   │   │   └── service/                   # 业务逻辑层
│   │   └── resources/
│   │       ├── application.yml           # 应用配置
│   │       ├── schema.sql                 # 建表脚本
│   │       ├── data.sql                   # 初始数据
│   │       ├── templates/                 # Thymeleaf 模板
│   │       └── static/                    # CSS/JS 静态资源
│   └── test/                              # 测试代码
├── data/                                  # H2 数据库文件（自动创建）
├── pom.xml                                # Maven 配置
├── .gitignore                             # Git 忽略规则
├── LICENSE                                # GPL v3 许可证
└── README.md                              # 项目说明
```

### 📂 核心代码位置

| 功能 | 文件路径 |
|------|---------|
| 笔记实体 | `src/main/java/.../entity/Note.java` |
| 笔记服务 | `src/main/java/.../service/impl/NoteServiceImpl.java` |
| 笔记控制器 | `src/main/java/.../controller/NoteController.java` |
| 笔记列表页 | `src/main/resources/templates/notes/list.html` |
| 踩坑实体 | `src/main/java/.../entity/ErrorLog.java` |
| 仪表盘页面 | `src/main/resources/templates/index.html` |
| 主配置文件 | `src/main/resources/application.yml` |

---

## 🛠️ 技术栈

| 类别 | 技术 | 说明 |
|------|------|------|
| 语言 | Java 17 | LTS 版本，稳定可靠 |
| 框架 | Spring Boot 3.2 | 快速构建生产级应用 |
| 数据库 | H2 | 嵌入式数据库，零配置运行 |
| 模板引擎 | Thymeleaf | 服务端渲染模板 |
| 前端 | Bootstrap 5 | 响应式 UI 框架 |
| 构建 | Maven | 依赖管理与打包 |

---

## 📝 关于这个仓库

这里会陆续放上我学过的、正在学的、甚至还没弄懂的内容——包括网页设计、Python、Java，还有踩过的坑。

与其说是个"平台"，不如说是我学习过程的公开存档。如果你也在走类似的路，欢迎来看看，或许能少绕几个弯。

---

## 📄 开源协议

本项目基于 [GPL v3](LICENSE) 许可证开源。

- 你可以自由使用、修改、分发本项目
- 但任何基于本项目的衍生作品也必须以 GPL v3 开源
- **不提供任何担保，作者不对使用后果承担责任**

---

## 🆘 常见问题

### Q1: 启动报错 "端口 8080 被占用"？

修改 `src/main/resources/application.yml` 中的 `server.port`：

```yaml
server:
  port: 8081  # 改成别的端口
```

或者启动时指定：`mvn spring-boot:run -Dserver.port=8081`

### Q2: H2 数据库文件存在哪里？

默认在项目根目录的 `data/` 文件夹下。删除 `data/` 文件夹可以重置数据库。

### Q3: 如何备份数据？

直接复制 `data/` 文件夹即可。要迁移到 MySQL 可参考 `schema.sql` 重建表结构。

### Q4: 如何打包成 Jar？

```bash
mvn clean package
# 生成的文件在 target/mentor-0.1.0.jar
# 运行：java -jar target/mentor-0.1.0.jar
```

### Q5: 如何添加新的笔记分类？

- 方法一：访问 `http://localhost:8080/categories` 在线添加
- 方法二：直接编辑 `data.sql` 中的 `INSERT INTO categories` 语句

### Q6: 数据初始化脚本会覆盖我的数据吗？

不会。`schema.sql` 中有 `DROP TABLE IF EXISTS`，但 `data.sql` 的初始数据只在首次启动时加载。如果你手动修改了数据，重启不会覆盖。

### Q7: 如何恢复初始数据？

删除 `data/` 文件夹后重启应用，系统会自动重建表并加载初始数据。

---

© 2025 lingxiao-x · 用代码记录成长
