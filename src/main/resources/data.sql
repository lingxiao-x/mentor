-- 初始分类
INSERT INTO categories (name, description, color, sort_order) VALUES
('Java', 'Java 语言学习与实践', '#ef4444', 1),
('Spring Boot', 'Spring Boot 框架学习', '#22c55e', 2),
('数据库', '数据库原理与实践', '#3b82f6', 3),
('前端', 'HTML/CSS/JS 前端技术', '#f59e0b', 4),
('工具', '开发工具与环境配置', '#8b5cf6', 5),
('WPS Office', 'WPS 办公软件使用技巧', '#d32f2f', 7),
('其他', '其他学习记录', '#6b7280', 8);

-- 初始标签
INSERT INTO tags (name) VALUES
('基础'), ('进阶'), ('实战'), ('面试'),
('踩坑'), ('已解决'), ('待解决'),
('设计模式'), ('反射'), ('多线程'),
('RESTful'), ('JPA'), ('H2'),
('Bootstrap'), ('Thymeleaf'),
('WPS文字'), ('WPS表格'), ('WPS演示'),
('快捷键'), ('格式设置'), ('函数公式');

-- 初始分类

-- 初始笔记
INSERT INTO notes (title, summary, content, difficulty, status, category_id) VALUES
('Spring Boot 快速入门',
 '从零开始搭建第一个 Spring Boot 项目，理解自动配置原理。',
 '# Spring Boot 快速入门\n\nSpring Boot 通过自动配置大幅简化了 Spring 应用的搭建和开发。\n\n## 核心特性\n\n- 独立运行：内嵌 Tomcat/Jetty，无需部署 WAR 包\n- 自动配置：根据依赖自动配置 Spring Bean\n- 起步依赖：简化 Maven/Gradle 配置\n- Actuator：生产级监控\n\n## 第一个项目\n\n```java\n@SpringBootApplication\npublic class MyApp {\n    public static void main(String[] args) {\n        SpringApplication.run(MyApp.class, args);\n    }\n}\n```\n\n## 关键点\n\n1. `@SpringBootApplication` = `@Configuration` + `@EnableAutoConfiguration` + `@ComponentScan`\n2. 约定优于配置\n3. 外部化配置（application.yml）\n\n> 这是我的第一篇笔记，后续会补充更多细节。',
 2, 'PUBLISHED', 2),

('JPA 实体映射基础',
 '学习 JPA 注解，掌握实体类与数据库表的映射关系。',
 '# JPA 实体映射\n\n## 核心注解\n\n| 注解 | 作用 |\n|------|------|\n| `@Entity` | 标记实体类 |\n| `@Table` | 指定表名 |\n| `@Id` | 主键 |\n| `@GeneratedValue` | 主键生成策略 |\n| `@Column` | 列映射 |\n| `@OneToMany` | 一对多 |\n| `@ManyToOne` | 多对一 |\n\n## 示例\n\n```java\n@Entity\n@Table(name = \"users\")\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    \n    @Column(nullable = false, unique = true)\n    private String username;\n}\n```\n\n## H2 注意事项\n\nH2 数据库完全兼容标准 SQL，但在数据类型上有些细微差别。',
 3, 'PUBLISHED', 1),

('H2 嵌入式数据库使用指南',
 'H2 数据库的文件模式使用，以及在 Spring Boot 中的集成配置。',
 '# H2 数据库使用\n\n## 两种模式\n\n1. **内存模式** (`jdbc:h2:mem:test`)：重启后数据丢失\n2. **文件模式** (`jdbc:h2:file:./data/db`)：持久化存储\n\n## Spring Boot 配置\n\n```yaml\nspring:\n  datasource:\n    url: jdbc:h2:file:./data/mentor\n    driver-class-name: org.h2.Driver\n    username: sa\n    password:\n  jpa:\n    hibernate:\n      ddl-auto: none\n  sql:\n    init:\n      mode: always\n```\n\n## 最佳实践\n\n- 使用 `schema.sql` 和 `data.sql` 版本化管理\n- 文件模式需要确保目录存在\n- H2 Console 方便调试',
 1, 'PUBLISHED', 3),

('Thymeleaf 模板引擎基础',
 'Thymeleaf 在 Spring Boot 中的使用，布局语法和常用表达式。',
 '# Thymeleaf 基础\n\n## 常用表达式\n\n| 语法 | 说明 |\n|------|------|\n| `${...}` | 变量表达式 |\n| `#{...}` | 消息表达式 |\n| `@{...}` | 链接表达式 |\n| `*{...}` | 选择变量表达式 |\n| `~{...}` | 片段表达式 |\n\n## 示例\n\n```html\n<span th:text=\"${note.title}\">标题</span>\n<a th:href=\"@{/notes/{id}(id=${note.id})}\">查看</a>\n<div th:if=\"${notes.isEmpty()}\">暂无数据</div>\n```\n\n## 与 Spring Boot 集成\n\n自动配置模板路径，支持热重载（开发模式关闭缓存）。',
 2, 'DRAFT', 4),

('Git 常用命令速查',
 '日常开发中最常用的 Git 命令集合。',
 '# Git 命令速查\n\n## 基础操作\n\n```bash\ngit init\ngit add .\ngit commit -m \"message\"\ngit push origin main\n```\n\n## 分支管理\n\n```bash\ngit branch feature-x\ngit checkout feature-x\ngit merge feature-x\ngit branch -d feature-x\n```\n\n## 撤销操作\n\n```bash\ngit checkout -- file     # 撤销工作区修改\ngit reset HEAD file     # 取消暂存\ngit revert <commit>     # 撤销某次提交\n```\n\n## 查看历史\n\n```bash\ngit log --oneline --graph\ngit diff\ngit status\n```',
 1, 'PUBLISHED', 5),

-- ===== WPS Office 教学内容 =====
('WPS Office 入门：界面与基础操作',
 '认识 WPS Office 三大组件（文字、表格、演示），掌握常用界面布局与基本操作。',
 '# WPS Office 入门\n\n## 三大组件\n\n| 组件 | 对应 | 说明 |\n|------|------|------|\n| WPS 文字 | Word | 文字处理 |\n| WPS 表格 | Excel | 电子表格 |\n| WPS 演示 | PowerPoint | 幻灯片制作 |\n\n## 启动与切换\n\n- 桌面双击 WPS 图标，默认进入「我的 WPS」首页\n- 左侧边栏可切换 **文字 / 表格 / 演示 / PDF**\n- 支持标签页多文档切换\n\n## 常用界面元素\n\n- **菜单栏**：文件、开始、插入、页面布局、引用等\n- **工具栏**：常用命令的快捷按钮\n- **状态栏**：显示页码、字数、缩放比例等\n\n## 基本操作\n\n```\n新建文档  Ctrl + N\n打开文档  Ctrl + O\n保存      Ctrl + S\n另存为    F12\n打印      Ctrl + P\n撤销      Ctrl + Z\n重做      Ctrl + Y\n```',
 1, 'PUBLISHED', 7),

('WPS 文字：排版与格式设置',
 '掌握 WPS 文字的排版技巧，包括字体、段落、样式、页眉页脚等。',
 '# WPS 文字排版\n\n## 字体格式\n\n- **字体**：宋体 / 黑体 / 微软雅黑\n- **字号**：初号、小初、1-10 号\n- **加粗 / 斜体 / 下划线**：Ctrl+I / Ctrl+U\n\n## 段落格式\n\n| 功能 | 快捷键 |\n|------|--------|\n| 左对齐 | Ctrl+L |\n| 居中对齐 | Ctrl+E |\n| 右对齐 | Ctrl+R |\n| 两端对齐 | Ctrl+J |\n| 行距 | Ctrl+1/2/5 |\n\n## 样式使用\n\n1. 选中文字 → 开始 → 样式组\n2. 内置：标题1/2/3、正文、引用\n3. 自定义样式可修改字体、段落、编号\n\n## 页眉页脚\n\n- 插入 → 页眉 / 页脚\n- 支持「奇偶页不同」和「首页不同」\n- 可用「样式」快速统一文档格式\n\n## 分页与分节\n\n- 硬分页符：Ctrl + Enter\n- 分节符：布局 → 分隔符 → 下一页/连续',
 2, 'PUBLISHED', 7),

('WPS 表格：函数与公式基础',
 '学习 WPS 表格常用函数与公式，从 SUM 到 VLOOKUP，提升数据处理效率。',
 '# WPS 表格函数基础\n\n## 常用函数速查\n\n| 函数 | 作用 | 示例 |\n|------|------|------|\n| SUM | 求和 | =SUM(A1:A10) |\n| AVERAGE | 平均值 | =AVERAGE(B1:B20) |\n| MAX/MIN | 最大/最小 | =MAX(C1:C100) |\n| COUNT | 计数 | =COUNT(A1:A50) |\n| IF | 条件判断 | =IF(A1>=60,\"及格\",\"不及格\") |\n\n## 进阶函数\n\n```\n# 多条件判断\n=IFS(A1>=90,\"优秀\",A1>=60,\"及格\",TRUE,\"不及格\")\n\n# 条件求和\n=SUMIF(A1:A10,\">60\",B1:B10)\n\n# 查找引用\n=VLOOKUP(姓名,A:D,3,FALSE)\n\n# 空值判断\n=IFERROR(VLOOKUP(...),\"未找到\")\n```\n\n## 公式引用\n\n- 相对引用：A1（复制会变）\n- 绝对引用：$A$1（复制不变）\n- 混合引用：$A1 / A$1\n\n## 命名单元格\n\n公式 → 定义名称，给区域起别名，提升可读性。',
 3, 'PUBLISHED', 7),

('WPS 演示：快速制作专业幻灯片',
 '从空白页到专业演示文稿，掌握 WPS 演示的模板、母版、动画与放映技巧。',
 '# WPS 演示入门\n\n## 快速开始\n\n1. 新建 → 空白演示 / 在线模板\n2. 常用模板：工作总结、项目汇报、教育培训\n\n## 幻灯片核心元素\n\n- **文本框**：Ctrl + T 插入\n- **图片**：插入 → 图片 → 本设备/在线\n- **形状**：插入 → 形状\n- **图表**：插入 → 图表（柱形/折线/饼图）\n\n## 母版与版式\n\n- 视图 → 幻灯片母版\n- 统一字体、Logo、背景\n- 支持多套母版切换\n\n## 动画设置\n\n| 类型 | 用途 |\n|------|------|\n| 进入 | 对象出场效果 |\n| 强调 | 突出重点 |\n| 退出 | 对象离场 |\n| 路径 | 自定义运动轨迹 |\n\n## 放映控制\n\n```\n开始放映    F5\n从当前页   Shift+F5\n下一页     → / 空格\n上一页     ← / Backspace\n黑屏       B\n白屏       W\n退出放映   Esc\n```\n\n## 打包分享\n\n- 另存为 .pptx / .pdf / 图片集\n- 一键生成「长图」分享到微信',
 2, 'PUBLISHED', 7),

('WPS Office 高频快捷键与效率技巧',
 '整理 WPS 文字/表格/演示通用快捷键及提效技巧，告别鼠标操作。',
 '# WPS 效率快捷键\n\n## 全局通用\n\n| 功能 | 快捷键 |\n|------|--------|\n| 新建 | Ctrl+N |\n| 打开 | Ctrl+O |\n| 保存 | Ctrl+S |\n| 另存为 | F12 |\n| 打印 | Ctrl+P |\n| 撤销 | Ctrl+Z |\n| 重做 | Ctrl+Y / Ctrl+Shift+Z |\n| 查找 | Ctrl+F |\n| 替换 | Ctrl+H |\n\n## 文字专属\n\n```\n全选           Ctrl+A\n复制格式       Ctrl+Shift+C\n粘贴格式       Ctrl+Shift+V\n插入分页符     Ctrl+Enter\n插入换行符     Shift+Enter\n首行缩进       Tab\n减少缩进       Shift+Tab\n```\n\n## 表格专属\n\n```\n定位单元格     Ctrl+G\n求和           Alt + =\n向下填充       Ctrl+D\n向右填充       Ctrl+R\n日期           Ctrl+;\n时间           Ctrl+Shift+;\n切换绝对引用   F4\n```\n\n## 演示专属\n\n```\n插入新幻灯片   Ctrl+M\n复制幻灯片     Ctrl+D\n放映           F5\n```\n\n## 效率技巧\n\n1. 使用「格式刷」统一样式\n2. 善用「F4」重复上一步操作\n3. 右键 → 选择性粘贴（仅数值/仅格式）\n4. 云文档多设备实时同步',
 1, 'PUBLISHED', 7);

-- 笔记标签关联
INSERT INTO note_tags (note_id, tag_id) VALUES
(1, 1), (1, 5), (1, 11),
(2, 1), (2, 8), (2, 12),
(3, 1), (3, 5), (3, 13),
(4, 1), (4, 15),
(5, 1), (5, 3),
-- WPS Office 笔记标签
(6, 1), (6, 16), (6, 17), (6, 18),
(7, 2), (7, 16), (7, 20),
(8, 3), (8, 17), (8, 21),
(9, 2), (9, 18),
(10, 1), (10, 19);

-- 初始踩坑记录
INSERT INTO error_logs (title, error_message, description, solution, severity, note_id) VALUES
('H2 数据库文件路径问题',
 'Database file could not be created at: ./data/mentor',
 '使用 H2 文件模式时，如果 data 目录不存在，启动会报错。',
 '在应用启动前创建 data 目录，或在配置中指定绝对路径。也可以使用 Spring 的 @PostConstruct 自动创建目录。',
 'LOW', 3),

('Thymeleaf 模板找不到',
 'TemplateInputException: Error resolving template [index], template might not exist',
 '模板文件必须放在 src/main/resources/templates/ 目录下，且后缀为 .html。',
 '检查模板路径是否正确，确保没有拼写错误。开发模式下建议关闭缓存 (thymeleaf.cache=false)。',
 'LOW', 4),

('JPA 实体字段名大小写问题',
 'Column "" not found in table',
 '当使用 @Column 注解时，name 属性必须与数据库列名完全匹配（区分大小写取决于数据库配置）。',
 '建议统一使用下划线命名数据库列（如 create_at），JPA 会自动驼峰转换。或在 @Column 中显式指定 name。',
 'MEDIUM', 2),

-- WPS Office 踩坑记录
('WPS 文档在 Office 中打开排版错乱',
 '使用 WPS 编辑的 .docx 文件用 Microsoft Office 打开后格式错乱',
 'WPS 与 Office 在默认字体、段落间距、分页符位置等细节上略有差异。',
 '使用「另存为」选择「Microsoft Word 97-2003 文档 (.doc)」或 PDF 格式；排版复杂时优先导出 PDF。',
 'MEDIUM', 7),

('WPS 表格公式显示 #NAME?',
 '单元格显示 #NAME? 错误',
 '通常是函数名拼写错误，或使用了 WPS 不支持的函数，或参数分隔符使用了中文逗号。',
 '检查函数拼写；英文逗号分隔参数；使用 WPS 兼容函数（如用 IFS 代替嵌套 IF）。',
 'MEDIUM', 8),

('WPS 演示放映时字体变样',
 '在其他电脑放映 PPT 时字体替换',
 '目标电脑缺少文档中使用的字体，系统会自动替换成其它字体。',
 '将字体嵌入文档：文件 → 选项 → 保存 → 勾选「将字体嵌入文件」；或把字体文件一起打包。',
 'LOW', 9);
