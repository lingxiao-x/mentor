-- 初始分类
INSERT INTO categories (name, description, color, sort_order) VALUES
('编程开发', '编程语言与软件开发', '#ef4444', 1),
('数字媒体', '平面设计、视频、3D、UI/UX', '#f59e0b', 2),
('移动应用开发', 'Android/iOS/跨平台开发', '#10b981', 3),
('大数据与AI', '大数据、机器学习、深度学习', '#8b5cf6', 4),
('网络安全', '渗透测试、安全攻防、逆向工程', '#0ea5e9', 5),
('办公效率', 'WPS Office、办公软件、生产力工具', '#d32f2f', 6),
('Web前端', 'HTML/CSS/JS、框架、工程化', '#22c55e', 7),
('开发工具', '环境配置、版本控制、IDE、DevOps', '#64748b', 8);

-- 初始标签
INSERT INTO tags (name) VALUES
('基础'), ('进阶'), ('实战'), ('面试'),
('踩坑'), ('已解决'), ('待解决'),
('设计模式'), ('反射'), ('多线程'),
('RESTful'), ('JPA'), ('H2'),
('Bootstrap'), ('Thymeleaf'),
('WPS文字'), ('WPS表格'), ('WPS演示'),
('快捷键'), ('格式设置'), ('函数公式'),
-- 计算机等级考试
('计算机一级'), ('计算机二级'), ('计算机三级'), ('计算机四级'),
-- 一级科目
('一级WPS'), ('一级MS'), ('一级Photoshop'), ('一级AI'),
-- 二级编程
('二级C'), ('二级Java'), ('二级C++'), ('二级Web'), ('二级Python'),
-- 二级数据库
('二级Access'), ('二级MySQL'), ('二级openGauss'),
-- 二级办公/辅助
('二级办公'), ('二级CAD'),
-- 三级科目
('三级网络'), ('三级数据库'), ('三级信息安全'), ('三级嵌入式'), ('三级Linux'),
-- 四级工程师
('四级网络工程师'), ('四级数据库工程师'), ('四级信息安全工程师'), ('四级嵌入式工程师'), ('四级Linux工程师'),
-- WPS 进阶
('长文档'), ('邮件合并'), ('数据透视表'), ('条件格式'),
-- WPS 高级
('宏与VBA'), ('数组公式'), ('协同办公'), ('云文档'),
-- 其他
('高级函数'),
-- 网络安全
('网络安全'), ('隐私保护'), ('加密'), ('法律法规'),
('社会工程学'), ('安全防护'), ('应急响应'),
-- 进阶与高级
('WPS进阶'), ('WPS高级'), ('Python进阶'), ('Python高级'),
('安全进阶'), ('安全高级'), ('Java进阶'), ('Java高级'),
-- 编程子分类
('Python语言'), ('Java语言'), ('C/C++'), ('Go语言'), ('Rust语言'),
-- 数字媒体子分类
('Photoshop'), ('Illustrator'), ('Premiere'), ('After Effects'), ('3D建模'), ('UI/UX设计'),
-- 移动应用子分类
('Android开发'), ('iOS开发'), ('Flutter'), ('React Native'), ('微信小程序'),
-- 大数据AI子分类
('大数据'), ('机器学习'), ('深度学习'), ('数据分析'), ('LLM'),
-- Web前端子分类
('Vue'), ('React'), ('Angular'), ('Next.js'),
-- 开发工具子分类
('Git/GitHub'), ('IDE配置'), ('Docker/K8s'), ('Linux运维'), ('环境搭建'), ('工具下载'),
-- 多元化编辑工具
('剪映/CapCut'), ('DaVinci Resolve'), ('视频剪辑'), ('音频处理'),
-- 多元化 IDE
('Vim/Emacs'), ('WebStorm'), ('PyCharm'), ('IntelliJ IDEA'), ('Rider'), ('Sublime Text'), ('JetBrains全家桶'),
-- 计算机基础体系
('计算机基础'), ('算法与数据结构'), ('计算机网络'), ('操作系统'), ('数据库原理'), ('设计模式'), ('HTML/CSS基础'), ('JavaScript基础'),
-- 工具链与对比
('版本管理'), ('容器与虚拟化'), ('包管理器'), ('工具对比'), ('C/C++语言'), ('Rust语言'), ('Go语言'), ('微信开发'), ('小程序开发'), ('鸿蒙开发');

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
 1, 'PUBLISHED', 7),

-- ===== 计算机等级考试（归入网络安全素质教育） =====
('全国计算机一级 MS Office 冲刺（WPS 版）',
 '覆盖一级考试大纲：基础概念、WPS 文字、WPS 表格、WPS 演示四大模块重点与真题。',
 '# 全国计算机一级 MS Office 冲刺\n\n## 考试结构\n\n| 模块 | 分值 | 重点 |\n|------|------|------|\n| 选择题（公共+专业） | 20 分 | 计算机基础、WPS 常识、网络安全基础 |\n| WPS 文字 | 20 分 | 排版、样式、图文混排 |\n| WPS 表格 | 20 分 | 公式函数、数据处理 |\n| WPS 演示 | 20 分 | 母版、动画、放映 |\n| 浏览器/邮件 | 10 分 | IE/Outlook 基本操作、安全意识 |\n\n## 高频考点\n\n- **选择题新增**：计算机病毒特征、防火墙概念、隐私保护\n- **文字**：样式套用、多级列表、页眉页脚\n- **表格**：公式计算（SUM/AVERAGE/VLOOKUP）\n- **演示**：模板应用、母版修改、动画顺序\n\n## 答题策略\n\n1. 先做简单题，再攻难题\n2. 每做完一个模块点保存（Ctrl+S）\n3. 巧用撤销（Ctrl+Z）避免误操作\n4. 最后 5 分钟交卷前再保存一次',
 2, 'PUBLISHED', 9),

('全国计算机二级 WPS 高级应用冲刺',
 '聚焦二级考试核心难点：长文档、数据透视表、宏、高级函数，融入网络安全与法规。',
 '# 全国计算机二级 WPS 高级应用\n\n## 考试结构\n\n| 题型 | 分值 | 时间 |\n|------|------|------|\n| 选择题 | 20 分 | 20 分钟 |\n| WPS 文字长文档 | 30 分 | 40 分钟 |\n| WPS 表格数据分析 | 30 分 | 40 分钟 |\n| WPS 演示综合 | 20 分 | 30 分钟 |\n\n## 核心难点\n\n### 长文档\n- 多级标题自动编号\n- 自动生成目录与交叉引用\n- 分节控制页眉页脚\n\n### 数据透视表\n- 多字段行/列/值布局\n- 计算字段与自定义汇总\n- 切片器联动筛选\n\n### 高级函数\n```\nSUMIFS / COUNTIFS 多条件\nVLOOKUP + IFERROR 容错\nINDEX + MATCH 双向查找\nSUMPRODUCT 数组求和\n```\n\n### 宏与安全\n- 录制宏修改\n- VBA 代码编辑\n- 宏安全设置与数字签名\n- 信息安全法规知识',
 3, 'PUBLISHED', 9),

-- ===== WPS 进阶：文字 =====
('WPS 文字长文档：目录、交叉引用与样式',
 '掌握长文档排版三大核心：多级标题、自动目录、交叉引用，让论文/报告更专业。',
 '# WPS 长文档排版\n\n## 第一步：设置多级标题\n\n1. 选中一级标题 → 开始 → 样式 → 右键「标题 1」→ 修改\n2. 设置字体、字号、间距、编号格式\n3. 依次设置「标题 2」「标题 3」\n\n## 第二步：自动生成目录\n\n```\n1. 将光标放到目录页\n2. 引用 → 目录 → 自定义目录\n3. 设置显示级别（一般 3 级）\n4. 确定后自动生成\n5. 修改内容后「更新目录」即可刷新\n```\n\n## 第三步：交叉引用\n\n- 选中引用位置 → 引用 → 交叉引用\n- 支持引用标题、图表编号、书签\n- 自动更新，不易出错\n\n## 第四步：分节控制\n\n- 布局 → 分隔符 → 分节符（下一页）\n- 不同节可设置不同页眉页脚\n- 支持「奇偶页不同」「首页不同」',
 3, 'PUBLISHED', 7),

('WPS 文字邮件合并：批量生成证书/通知',
 '用邮件合并 10 分钟批量生成上百份个性化文档，告别复制粘贴。',
 '# 邮件合并实战\n\n## 应用场景\n\n- 批量生成成绩单、证书、邀请函\n- 批量发送个性化邮件通知\n- 批量打印工资条、准考证\n\n## 操作步骤\n\n### 1. 准备数据源\n\n- Excel 表格：第一行表头，后续行数据\n- 或 WPS 表格 / CSV 文件\n- 字段示例：姓名、学校、成绩、证书编号\n\n### 2. 创建主文档\n\n- 新建空白文档，写好固定内容\n- 在需要插入信息的位置留空位\n\n### 3. 邮件合并\n\n```\n1. 邮件 → 选择收件人 → 使用现有列表\n2. 选择数据源文件\n3. 将光标放在要插入的位置\n4. 邮件 → 插入合并域 → 选择对应字段\n5. 预览结果 → 完成并合并\n```\n\n## 进阶技巧\n\n- 「规则」功能：根据条件显示不同内容\n- 分组输出：每位候选人一份单独文档\n- 批量导出 PDF：完成并合并 → 导出为 PDF',
 3, 'PUBLISHED', 7),

-- ===== WPS 进阶：表格 =====
('WPS 表格数据透视表：从入门到精通',
 '数据透视表是 Excel/WPS 表格最强大的数据分析工具，拖拽即可完成多维汇总。',
 '# 数据透视表\n\n## 适用场景\n\n- 销售数据按地区/产品/季度汇总\n- 员工薪资按部门/职级统计\n- 问卷调查多维度交叉分析\n\n## 创建步骤\n\n```\n1. 选中数据区域（含表头）\n2. 插入 → 数据透视表\n3. 选择放置位置（新工作表推荐）\n4. 拖放字段到 行/列/值/筛选 区域\n```\n\n## 常用汇总方式\n| 字段类型 | 默认汇总 | 可改 |\n|----------|----------|------|\n| 数值字段 | 求和/计数 | 平均、最大、最小、标准差 |\n| 文本字段 | 计数 | — |\n| 日期字段 | 按月/季度分组 | 年、周、自定义 |\n\n## 进阶功能\n\n- **计算字段**：透视表工具 → 计算字段，写公式新增列\n- **切片器**：插入切片器，可视化多条件筛选\n- **日程表**：针对日期字段，时间轴筛选\n- **组合字段**：手动分组实现区间统计\n\n## 刷新数据\n- 数据源更新后，透视表右键 → 刷新\n- 或设置「打开文件时刷新」',
 3, 'PUBLISHED', 7),

('WPS 表格条件格式与数据验证',
 '用条件格式高亮关键数据，用数据验证限制输入，让表格更智能。',
 '# 条件格式与数据验证\n\n## 条件格式\n\n### 内置规则\n- 突出显示：大于/小于/等于/重复值\n- 项目选取规则：前 10 项、后 10 项、高于平均值\n- 数据条/色阶/图标集：直观展示分布\n\n### 自定义公式条件格式\n```excel\n# 高亮周末日期\n=WEEKDAY(A2,2)>5\n\n# 高亮唯一值\n=COUNTIF($A$2:$A$100,A2)=1\n\n# 高亮整行（某列满足条件）\n=$D2=\"已逾期\"\n```\n\n## 数据验证\n\n### 常用类型\n- 整数/小数/日期/时间：限制输入范围\n- 序列：下拉菜单选项\n- 自定义公式：复杂规则\n\n### 下拉菜单\n```\n1. 选中区域\n2. 数据 → 数据验证 → 允许「序列」\n3. 来源输入选项，用英文逗号分隔：是,否,待定\n4. 勾选「提供下拉箭头」\n```\n\n### 跨表下拉\n- 用「定义名称」+  INDIRECT 函数引用其他工作表数据\n- 或使用「表单控件」中的组合框',
 3, 'PUBLISHED', 7),

('WPS 表格高级函数：VLOOKUP / INDEX+MATCH',
 '掌握查找引用三大神器，让跨表数据匹配轻而易举。',
 '# 高级查找函数\n\n## VLOOKUP\n\n```\n=VLOOKUP(查找值, 查找区域, 返回列号, 精确/模糊)\n```\n\n- **精确匹配**：最后参数填 `FALSE` 或 `0`\n- **模糊匹配**：填 `TRUE` 或 `1`，查找值需升序\n- **容错**：`=IFERROR(VLOOKUP(...),\"未找到\")`\n\n## HLOOKUP\n\n- 与 VLOOKUP 类似，但按行查找（查找值在首行）\n\n## INDEX + MATCH 组合\n\n```excel\n# 双向查找，比 VLOOKUP 更灵活\n=INDEX(返回列范围, MATCH(查找值, 查找列范围, 0))\n\n# 多条件查找\n=INDEX($C$2:$C$100, MATCH(1, ($A$2:$A$100=条件1)*($B$2:$B$100=条件2), 0))\n```\n\n## INDIRECT\n- 通过字符串引用单元格：`=INDIRECT(\"A\"&B2)`\n- 动态跨表引用：`=INDIRECT(\"Sheet\"&A2&\"!B2\")`\n\n## CHOOSE\n- 从参数列表中按索引取值：`=CHOOSE(A2, \"甲\", \"乙\", \"丙\")`\n\n## 函数选择建议\n| 场景 | 推荐函数 |\n|------|----------|\n| 单列查找 | VLOOKUP / INDEX+MATCH |\n| 多条件查找 | INDEX+MATCH 数组公式 |\n| 动态引用 | INDIRECT |\n| 固定选项映射 | CHOOSE / SWITCH |',
 3, 'PUBLISHED', 7),

-- ===== WPS 高级：宏、VBA、协同 =====
('WPS 宏与 VBA 入门：录制、运行与调试',
 '用宏自动化重复操作，用 VBA 编写自定义函数与工作流，释放双手。',
 '# WPS 宏与 VBA\n\n## 宏基础\n\n### 显示「开发工具」选项卡\n- 文件 → 选项 → 自定义功能区 → 勾选「开发工具」\n\n### 录制宏\n```\n1. 开发工具 → 录制宏\n2. 设置宏名（不能含空格）+ 快捷键\n3. 执行操作（会被完整记录）\n4. 停止录制\n```\n\n### 运行宏\n- 开发工具 → 宏 → 选择宏 → 运行\n- 或使用设置的快捷键\n\n## VBA 基础语法\n\n```vba\nSub HelloWorld()\n    MsgBox \"Hello, WPS!\"\nEnd Sub\n\nSub SumColumn()\n    Dim i As Integer, total As Double\n    total = 0\n    For i = 1 To 100\n        total = total + Cells(i, 1).Value\n    Next i\n    MsgBox \"合计: \" & total\nEnd Sub\n\nFunction Discount(price As Double, level As Integer) As Double\n    If level >= 3 Then\n        Discount = price * 0.7\n    Else\n        Discount = price * 0.9\n    End If\nEnd Function\n```\n\n## 常用对象\n| 对象 | 作用 |\n|------|------|\n| `ThisWorkbook` | 当前工作簿 |\n| `Sheets(\"Sheet1\")` | 指定工作表 |\n| `Cells(row, col)` | 单个单元格 |\n| `Range(\"A1:B10\")` | 单元格区域 |\n| `ActiveCell` | 当前活动单元格 |\n\n## 调试技巧\n- F5：运行宏\n- F8：单步执行\n- Shift+F8：跳出过程\n- 立即窗口：Ctrl+G，直接打印变量值',
 3, 'PUBLISHED', 7),

('WPS 云文档协同：多人协作与权限管理',
 'WPS 云文档支持实时多人协作、评论、版本历史与细粒度权限控制，让团队办公更高效。',
 '# WPS 云文档协同\n\n## 开启云文档\n\n1. 打开 WPS → 首页「云文档」\n2. 新建或打开已有文档\n3. 自动保存到云端\n\n## 多人协作\n\n### 分享文档\n```\n1. 右上角「分享」按钮\n2. 选择分享方式：\n   - 链接分享（可设置查看/编辑/评论权限）\n   - 指定人员（通过手机号/WPS 账号邀请）\n3. 设置权限：\n   - 仅查看\n   - 可评论\n   - 可编辑\n   - 可管理\n```\n\n### 协作特色\n- 实时看到他人光标位置与昵称\n- 评论功能：选中文字 → 添加评论 → @某人\n- 解决评论：讨论结束后标记为解决\n\n## 版本历史\n- 文件 → 版本历史 → 查看所有版本\n- 可对比任意两个版本差异\n- 一键恢复到历史版本\n\n## 权限管理\n| 角色 | 权限 |\n|------|------|\n| 所有者 | 全部权限，可转让 |\n| 可编辑 | 修改、评论、分享 |\n| 可评论 | 仅评论，不可修改内容 |\n| 仅查看 | 只读 |\n\n## 离线使用\n- 开启「离线编辑」：文件 → 另存为 → 保存到本地\n- 联网后自动同步回云端',
 3, 'PUBLISHED', 7),

('WPS 数组公式与 SUMPRODUCT 高级应用',
 '用数组公式批量计算，SUMPRODUCT 实现多条件统计，突破普通函数的局限。',
 '# 数组公式与 SUMPRODUCT\n\n## 数组公式基础\n\n### 什么是数组公式\n- 可以同时处理一组数据的公式\n- WPS 中用 `{=...}` 包裹（输入后按 Ctrl+Shift+Enter）\n\n### 常见应用\n```excel\n# 批量求和（不用辅助列）\n{=SUM(A2:A10*B2:B10)}\n\n# 条件排名\n{=SUMPRODUCT(($A$2:$A$100>A2)/COUNTIF($A$2:$A$100,$A$2:$A$100))+1}\n\n# 提取唯一值\n{=INDEX(A:A,MATCH(0,COUNTIF($B$1:B1,A$2:A$100),0))}\n```\n\n## SUMPRODUCT 详解\n\n### 基础用法\n```excel\n# 数组求和\n=SUMPRODUCT(A1:A10*B1:B10)\n\n# 多条件计数\n=SUMPRODUCT((条件1)*(条件2)*(条件3))\n\n# 多条件求和\n=SUMPRODUCT((条件1)*(条件2)*求和区域)\n```\n\n### 实战示例\n```excel\n# 统计华东区销售额>100的订单数\n=SUMPRODUCT((A2:A100=\"华东\")*(D2:D100>100))\n\n# 按月份汇总销售额（日期在 A 列，金额在 B 列）\n=SUMPRODUCT((MONTH(A2:A100)=1)*B2:B100)\n\n# 加权平均\n=SUMPRODUCT(数量列*单价列)/SUM(数量列)\n```\n\n## 注意事项\n- 数组公式计算量大，数据量大时慎用\n- SUMPRODUCT 中条件用 `*` 连接（AND），`+` 连接（OR）\n- 文本条件用双引号，数值条件不用\n- 涉及日期要统一用 DATE 或 DATEVALUE',
 3, 'PUBLISHED', 7),

-- ===== 网络安全素质教育 =====
('网络安全法律法规与政策入门',
 '了解《网络安全法》《数据安全法》《个人信息保护法》三大基石，建立法治意识。',
 '# 网络安全法律法规\n\n## 三大法律基石\n\n| 法律 | 核心内容 | 适用场景 |\n|------|----------|----------|\n| 《网络安全法》 | 网络安全运行规则 | 所有网络运营者 |\n| 《数据安全法》 | 数据分类分级保护 | 数据处理活动 |\n| 《个人信息保护法》 | 个人信息处理规则 | 个人信息处理 |\n\n## 重要概念\n\n- **网络主权**：我国对境内网络基础设施拥有主权\n- **关键信息基础设施**：电信、能源、交通、金融等领域\n- **数据分类分级**：一般数据/重要数据/核心数据\n- **个人信息主体权利**：知情权、决定权、删除权\n\n## 高频考点\n\n1. 网络安全法的立法目的\n2. 数据安全保护义务\n3. 个人信息处理的合法性基础\n4. 法律责任与处罚标准',
 2, 'PUBLISHED', 9),

('个人信息保护与隐私安全',
 '掌握个人信息保护的核心原则，学会在日常上网中保护自己的隐私。',
 '# 个人信息保护\n\n## 核心原则\n\n- **合法、正当、必要**原则\n- **目的限制**原则\n- **数据最小化**原则\n- **公开透明**原则\n\n## 日常防护措施\n\n### 密码保护\n- 使用强密码（12 位以上，字母+数字+符号）\n- 不同网站使用不同密码\n- 开启双因素认证（2FA）\n\n### 隐私设置\n- 社交媒体限制朋友圈可见范围\n- 关闭 App 不必要的权限（通讯录、位置）\n- 使用隐私浏览器模式\n\n### 数据泄露应对\n1. 立即修改相关密码\n2. 开启账号二次验证\n3. 检查信用报告\n4. 报警并冻结相关账户',
 2, 'PUBLISHED', 9),

('社会工程学攻击防范',
 '识别钓鱼邮件、诈骗电话、假冒网站等社会工程学攻击手段，保护个人和企业数据。',
 '# 社会工程学攻击防范\n\n## 常见攻击类型\n\n| 类型 | 手段 | 防范 |\n|------|------|------|\n| 钓鱼邮件 | 伪装成合法机构发送恶意链接 | 检查发件人域名、不随意点击链接 |\n| 诈骗电话 | 冒充公检法/客服要求转账 | 挂掉电话，官方渠道核实 |\n| 假冒网站 | 仿冒真实网站窃取账号密码 | 检查 URL、使用 HTTPS |\n| 伪装 U 盘 | 植入恶意软件 | 不随意插入未知 U 盘 |\n|  shoulder surfing | 偷窥输入密码 | 遮挡输入、使用密码管理器 |\n\n## 识别钓鱼邮件五步法\n\n1. **检查发件人**：看邮箱域名是否正确\n2. **检查链接**：悬停看真实 URL，不要直接点击\n3. **检查语气**：紧急/威胁性语言是攻击信号\n4. **检查附件**：可执行文件（.exe/.scr）不要打开\n5. **交叉验证**：通过官方渠道核实\n\n## 应急处理\n- 发现被骗立即报警\n- 冻结银行账户\n- 更换所有关联密码',
 2, 'PUBLISHED', 9),

('常见网络威胁与安全防护',
 '了解病毒、木马、勒索软件、SQL 注入等常见威胁原理，掌握基本防护措施。',
 '# 常见网络威胁与防护\n\n## 威胁类型\n\n### 恶意软件\n- **病毒**：自我复制，需要宿主程序\n- **蠕虫**：自我复制并传播\n- **木马**：伪装成合法程序\n- **勒索软件**：加密文件要求赎金（如 WannaCry）\n\n### 网络攻击\n- **SQL 注入**：通过 URL/表单注入恶意 SQL\n- **XSS 跨站脚本**：注入恶意脚本到网页\n- **暴力破解**：反复尝试密码组合\n- **DDoS**：大量请求使服务瘫痪\n\n## 防护措施\n\n```\n1. 安装正版杀毒软件并保持更新\n2. 及时安装系统补丁\n3. 使用强密码 + 双因素认证\n4. 不随意下载未知来源软件\n5. 定期备份重要数据\n6. 使用 HTTPS 加密连接\n7. 开启防火墙\n```\n\n## 数据备份 3-2-1 原则\n- 3 份数据副本\n- 2 种存储介质\n- 1 份异地备份',
 3, 'PUBLISHED', 9),

('密码安全与身份认证',
 '学会创建和管理安全密码，了解多因素认证原理，防范密码被盗。',
 '# 密码安全与身份认证\n\n## 强密码策略\n\n### 长度要求\n- 最短 12 位（推荐 16 位以上）\n- 包含大小写字母、数字、符号\n- 不使用个人信息（姓名、生日、手机号）\n\n### 密码管理器\n- Bitwarden（开源免费）\n- 1Password（付费专业版）\n- KeePass（本地存储）\n\n## 多因素认证 (MFA/2FA)\n\n### 三种验证方式\n| 类型 | 示例 | 安全性 |\n|------|------|--------|\n| Something you know | 密码 | 低 |\n| Something you have | 手机验证码、硬件密钥 | 中 |\n| Something you are | 指纹、面部识别 | 高 |\n\n### 推荐开启 2FA 的服务\n- 邮箱（Google、Outlook、QQ）\n- 社交媒体（微信、微博、抖音）\n- 金融账户（网银、支付）\n- GitHub/云服务\n\n## 密码泄露应急\n1. 使用 Haveibeenpwned.com 检查邮箱\n2. 立即修改泄露密码\n3. 检查关联账户是否被盗\n4. 通知相关联系人',
 2, 'PUBLISHED', 9),

('网络安全等级考试重点',
 '计算机三级/四级网络工程师考试重点与应试策略，包含网络安全法规与实操。',
 '# 网络安全等级考试\n\n## 考试等级\n\n| 等级 | 内容 | 难度 |\n|------|------|------|\n| 一级 | 基础安全意识与操作 | ⭐ |\n| 二级 | 网络安全法规与应用 | ⭐⭐ |\n| 三级 | 网络安全技术与管理 | ⭐⭐⭐ |\n| 四级 | 网络安全工程与实践 | ⭐⭐⭐⭐ |\n\n## 高频考点\n\n### 法律法规\n1. 《网络安全法》核心条款\n2. 《个人信息保护法》处理规则\n3. 关键信息基础设施保护要求\n\n### 安全技术\n1. 加密算法（对称/非对称/哈希）\n2. 防火墙原理与配置\n3. 入侵检测系统（IDS/IPS）\n4. VPN 技术（IPSec/SSL VPN）\n\n### 应急响应\n1. 事件分级与上报流程\n2. 取证与保全证据\n3. 灾难恢复与业务连续性\n4. 事后总结与改进\n\n## 应试建议\n- 多做历年真题\n- 关注当年网络安全热点事件\n- 理解法律法规原文而非死记硬背\n- 实操环节多练习 Wireshark、Nmap 等工具',
 3, 'PUBLISHED', 9),

('加密技术与安全传输基础',
 '了解对称加密、非对称加密、哈希算法、数字签名原理，认识 HTTPS 安全机制。',
 '# 加密技术基础\n\n## 加密分类\n\n### 对称加密\n- **特点**：加解密用同一密钥，速度快\n- **算法**：AES、DES、3DES\n- **应用**：文件加密、数据库加密\n\n### 非对称加密\n- **特点**：公钥加密、私钥解密\n- **算法**：RSA、ECC\n- **应用**：数字签名、密钥交换\n\n### 哈希算法\n- **特点**：单向，不可逆推原文\n- **算法**：MD5（不安全）、SHA-256\n- **应用**：数据完整性校验、密码存储\n\n## HTTPS 工作流程\n\n```\n1. 客户端请求 HTTPS 页面\n2. 服务器返回证书（包含公钥）\n3. 客户端验证证书有效性\n4. 双方协商生成会话密钥\n5. 使用对称加密传输数据\n```\n\n## 证书验证\n- 检查证书是否在有效期\n- 检查颁发机构是否可信\n- 检查域名是否匹配\n- 通过 OCSP/CRL 查询是否被吊销\n\n## 实际应用\n- 网站必须使用 HTTPS\n- 不连未知 WiFi 进行敏感操作\n- 检查地址栏小锁图标',
 3, 'PUBLISHED', 9),

('网络安全应急响应与处置',
 '从事件发现到事后复盘，掌握网络安全事件应急响应的完整流程。',
 '# 网络安全应急响应\n\n## 应急响应六步法\n\n### 1. 准备阶段\n- 制定应急预案\n- 建立应急团队\n- 准备应急工具\n- 定期演练\n\n### 2. 检测与分析\n- 监控异常行为\n- 确认事件范围\n- 分析攻击类型\n- 评估影响程度\n\n### 3. 遏制与根除\n- 隔离受感染系统\n- 切断攻击路径\n- 清除恶意代码\n- 修复漏洞\n\n### 4. 恢复与总结\n- 恢复系统运行\n- 验证安全状态\n- 记录事件过程\n- 总结改进措施\n\n## 常见事件处置\n\n### 勒索软件\n1. 断网防止扩散\n2. 保留勒索信息（不要支付）\n3. 离线恢复备份数据\n4. 分析勒索软件类型\n\n### 数据泄露\n1. 确认泄露范围\n2. 通知受影响用户\n3. 评估法律责任\n4. 修复泄露漏洞\n\n## 事后复盘\n- 时间线还原\n- 根因分析\n- 改进措施\n- 更新预案',
 3, 'PUBLISHED', 9);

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
(10, 1), (10, 19),
-- 计算机等级考试
(11, 21), (11, 15), (11, 16), (11, 17),
(12, 22), (12, 25), (12, 16), (12, 28),
-- WPS 进阶
(13, 23), (13, 15),
(14, 24), (14, 15),
(15, 25), (15, 16),
(16, 26), (16, 16),
(17, 31), (17, 16),
-- WPS 高级
(18, 27),
(19, 29), (19, 30),
(20, 28), (20, 31),
-- 网络安全素质教育笔记标签
(21, 32), (21, 35),
(22, 33), (22, 35),
(23, 36), (23, 32),
(24, 34), (24, 37),
(25, 32), (25, 37),
(26, 21), (26, 22), (26, 32),
(27, 34), (27, 37),
(28, 38), (28, 37),
-- 计算机等级考试完整教学
(29, 21), (29, 22), (29, 39), (29, 40),
(30, 21), (30, 41), (30, 15), (30, 16), (30, 17),
(31, 21), (31, 42),
(32, 21), (32, 43),
(33, 21), (33, 44),
(34, 21), (34, 45),
(35, 22), (35, 45),
(36, 22), (36, 46),
(37, 22), (37, 49),
(38, 22), (38, 47), (38, 48),
(39, 22), (39, 50), (39, 51), (39, 52),
(40, 22), (40, 53), (40, 16), (40, 17),
(41, 22), (41, 54),
(42, 39), (42, 55),
(43, 39), (43, 56),
(44, 39), (44, 57),
(45, 39), (45, 58),
(46, 39), (46, 59),
(47, 40), (47, 60),
(48, 40), (48, 61),
(49, 40), (49, 62),
(50, 40), (50, 63),
(51, 40), (51, 64),
-- 进阶与高级教学笔记标签
(52, 65), (52, 16),
(53, 65), (53, 16),
(54, 65), (54, 17),
(55, 66), (55, 65),
(56, 66), (56, 67),
(57, 67), (57, 10),
(58, 67), (58, 9),
(59, 67), (59, 10),
(60, 68), (60, 10),
(61, 68), (61, 8),
(62, 69), (62, 34),
(63, 69), (63, 35),
(64, 70), (64, 34),
(65, 70), (65, 35),
(66, 70), (66, 38),
(67, 71), (67, 2),
(68, 72), (68, 1),
(69, 72), (69, 2);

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
 'LOW', 9),

-- WPS 进阶/高级踩坑记录
('VLOOKUP 返回错误值或结果错误',
 'VLOOKUP 查找返回 #N/A 或数值不正确',
 '常见原因：查找值类型不匹配（数字vs文本）、查找区域不是首列、最后一个参数未设为精确匹配。',
 '1. 用 ISTEXT/ISNUMBER 检查数据类型；2. 确保查找值在查找区域第一列；3. 精确匹配务必填 FALSE；4. 改用 INDEX+MATCH 组合。',
 'HIGH', 17),

('数据透视表无法刷新数据',
 '右键刷新按钮灰色或刷新后数据未更新',
 '数据源区域被缩小、数据源表被删除或重命名、或有合并单元格导致识别异常。',
 '检查数据源区域是否完整；若数据源结构变化，右键透视表 → 数据透视表选项 → 修改数据源，重新选择区域。',
 'MEDIUM', 15),

('数组公式按 Enter 未生效',
 '输入数组公式后按 Enter，结果不正确或报错',
 '数组公式必须用 Ctrl+Shift+Enter 三键组合确认，单独按 Enter 会被当作普通公式处理。',
 '输入完公式后，同时按下 Ctrl+Shift+Enter，公式栏会自动加上花括号 {}。',
 'HIGH', 20),

('宏安全设置导致无法运行',
 '点击运行宏按钮提示「宏已被禁用」',
 'WPS 默认禁用无签名宏，防止恶意代码执行。',
 '文件 → 选项 → 安全 → 宏安全级别设为「中」或「低」；或对文档进行数字签名。',
 'MEDIUM', 18),

('邮件合并记录错位或格式错乱',
 '合并后的文档数据对应不上或格式丢失',
 '数据源表头有空列/重复列；主文档中合并域顺序与数据源不一致；使用了不兼容的数据源格式。',
 '确保数据源第一行是唯一表头；建议用 .xlsx 格式；主文档中逐字段对应；合并后检查前几条确认正确。',
 'MEDIUM', 14),

-- 网络安全素质教育踩坑记录
('弱密码导致账号被盗',
 '使用生日、手机号、"123456"等弱密码，或所有网站使用相同密码',
 '弱密码易被暴力破解或撞库攻击获取，尤其是多个网站共用同一密码风险极大。',
 '使用 12 位以上强密码；不同网站使用不同密码；使用密码管理器统一管理；开启双因素认证。',
 'HIGH', 25),

('点击钓鱼链接导致信息泄露',
 '收到伪装成银行/电商的邮件/短信，点击链接后进入假冒网站输入账号密码',
 '钓鱼邮件/短信是最常见的社会工程学攻击手段，通过心理胁迫诱导用户操作。',
 '检查发件人域名是否正确；悬停检查真实 URL；不随意点击链接；通过官方渠道核实。',
 'HIGH', 23),

('公共 WiFi 下操作网银导致被盗',
 '在酒店/咖啡馆公共 WiFi 下登录网银、支付账号，被中间人攻击截获凭证',
 '公共 WiFi 通常未加密，攻击者可轻松抓取数据包获取账号密码。',
 '使用 4G/5G 流量进行敏感操作；必须使用 WiFi 时通过 VPN 加密；确认 HTTPS 小锁图标。',
 'HIGH', 27),

('未开启双因素认证导致账号被盗',
 '邮箱/社交/金融账号仅靠密码保护，一旦密码泄露即全部沦陷',
 '密码保护是单一防线，开启 2FA 后即使密码泄露攻击者也无法登录。',
 '在重要服务（邮箱、社交、金融、GitHub）立即开启双因素认证；推荐使用认证器 App（Google Authenticator）。',
 'MEDIUM', 25),

('勒索软件加密文件无法恢复',
 '电脑感染勒索软件，文件被加密并要求支付比特币赎金',
 '勒索软件通过钓鱼邮件/漏洞利用传播，加密本地和网络共享磁盘上的所有文件。',
 '不要支付赎金（成功率低）；使用离线备份恢复；立即断网防止扩散；安装正版杀毒软件。',
 'CRITICAL', 24),

-- ===== 计算机等级考试完整教学 =====
('全国计算机等级考试全景指南（2024 版）',
 'NCRE 一至四级全部科目总览，选择最适合你的考试路线。',
 '# 全国计算机等级考试（NCRE）全景指南\n\n## 考试级别与科目\n\n### 一级（90 分钟）\n\n| 科目 | 代码 | 说明 |\n|------|------|------|\n| 计算机基础及 WPS Office 应用 | 14 | 入门首选 |\n| 计算机基础及 MS Office 应用 | 15 | 微软办公 |\n| 计算机基础及 Photoshop 应用 | 16 | 图像处理 |\n| 网络安全素质教育 | 17 | 安全意识 |\n| 人工智能与大模型基础 | 18 | 新增科目 |\n\n### 二级（120 分钟）\n\n**程序设计类：**\n- C 语言 (24) / Java (28) / C++ (61) / Web (64) / Python (66)\n\n**数据库类：**\n- Access (29) / MySQL (63) / openGauss (68)\n\n**办公软件类：**\n- MS Office 高级应用 (65) / WPS Office 高级应用 (67)\n\n**辅助设计类：**\n- CAD 设计与综合应用 (69)\n\n### 三级（120 分钟）\n- 网络技术 (35) / 数据库技术 (36) / 信息安全技术 (38)\n- 嵌入式系统开发技术 (39) / Linux 应用与开发技术 (71)\n\n### 四级（90 分钟）\n- 网络工程师 (41) / 数据库工程师 (42) / 信息安全工程师 (44)\n- 嵌入式系统开发工程师 (45) / Linux 应用与开发工程师 (46)\n\n## 报考建议\n\n1. **零基础**：一级 WPS/Office → 二级 Python/Office\n2. **编程方向**：二级 C/Java/Python → 三级网络/数据库 → 四级工程师\n3. **办公方向**：一级 WPS → 二级 WPS 高级 → 三级信息安全\n4. **安全方向**：一级网安 → 三级信息安全 → 四级信息安全工程师',
 2, 'PUBLISHED', 9),

('计算机一级：WPS Office 应用（科目 14）',
 '一级 WPS 考试完整攻略：选择题+操作题全解析，附真题训练。',
 '# 一级 WPS Office 应用\n\n## 考试结构（90 分钟）\n\n| 题型 | 分值 | 时间 |\n|------|------|------|\n| 选择题（公共+专业） | 20 分 | 约 10 分钟 |\n| WPS 文字操作 | 20 分 | 约 20 分钟 |\n| WPS 表格操作 | 20 分 | 约 25 分钟 |\n| WPS 演示操作 | 20 分 | 约 20 分钟 |\n| 综合应用 | 20 分 | 约 15 分钟 |\n\n## 选择题高频考点\n\n- 计算机硬件：CPU、内存、硬盘、外设\n- 计算机软件：操作系统、应用软件\n- 数制转换：二进制/十进制/十六进制\n- 字符编码：ASCII、Unicode、UTF-8\n- WPS 基础：三大组件、常用快捷键\n- 网络安全基础：病毒、防火墙、密码\n\n## 操作题评分标准\n\n- 按操作步骤给分，中间步骤错后面不扣分\n- 结果以「样张」文件对比判断\n- 格式要求严格：字体、字号、行距、对齐\n\n## 答题技巧\n\n1. 先做选择题（快速拿基础分）\n2. 操作题按顺序做，每做一题保存一次\n3. 遇到卡住的题目先跳过\n4. 最后 5 分钟检查文件是否都保存了',
 2, 'PUBLISHED', 9),

('计算机一级：MS Office 应用（科目 15）',
 '一级 MS Office 考试攻略，Word/Excel/PowerPoint 操作题全解析。',
 '# 一级 MS Office 应用\n\n## 考试结构（90 分钟）\n\n- 选择题 20 分\n- Word 操作 20 分\n- Excel 操作 20 分\n- PowerPoint 操作 20 分\n- 综合应用 20 分\n\n## Word 高频操作\n\n| 操作 | 难度 | 分值 |\n|------|------|------|\n| 字体/段落格式 | ⭐ | 3-5 |\n| 项目符号与编号 | ⭐ | 3 |\n| 边框与底纹 | ⭐ | 3 |\n| 分栏/首字下沉 | ⭐⭐ | 4 |\n| 图文混排 | ⭐⭐ | 5 |\n| 页眉页脚 | ⭐⭐ | 5 |\n\n## Excel 高频操作\n\n- 公式函数：SUM / AVERAGE / MAX / MIN / COUNT\n- 条件格式：数据条、色阶\n- 数据筛选与排序\n- 数据透视表基础\n- 图表创建（柱形图/折线图/饼图）\n\n## PowerPoint 高频操作\n\n- 幻灯片版式与模板\n- 母版设计（统一字体/Logo）\n- 动画设置（进入/强调/退出）\n- 幻灯片切换效果\n- 超链接与动作设置',
 2, 'PUBLISHED', 9),

('计算机一级：Photoshop 应用（科目 16）',
 '一级 PS 考试攻略：选区、图层、滤镜、蒙版四大核心技能。',
 '# 一级 Photoshop 应用\n\n## 考试结构（90 分钟）\n\n- 选择题 20 分\n- Photoshop 操作 80 分（5-6 道大题）\n\n## 四大核心技能\n\n### 1. 选区\n- 矩形/椭圆选框工具\n- 套索/磁性套索\n- 魔棒/快速选择\n- 选区编辑：羽化、变换、保存\n\n### 2. 图层\n- 图层创建/删除/复制\n- 图层样式：投影、描边、渐变叠加\n- 图层混合模式（正片叠底/滤色等）\n- 图层组\n\n### 3. 滤镜\n- 模糊：高斯模糊、动感模糊\n- 锐化：USM 锐化\n- 扭曲：波纹、旋转扭曲\n- 风格化：浮雕、查找边缘\n\n### 4. 蒙版\n- 快速蒙版模式\n- 矢量蒙版\n- 剪贴蒙版\n- 蒙版与选区转换\n\n## 高频操作题类型\n- 海报设计：背景+文字+图片合成\n- 图片修复：污点修复/仿制图章\n- 文字特效：火焰字、金属字\n- 图像合成：多图拼接+调色',
 2, 'PUBLISHED', 9),

('计算机一级：人工智能与大模型基础（科目 18）',
 '一级 AI 新科目：AI 基础概念、大模型原理、Prompt 技巧与应用实践。',
 '# 一级人工智能与大模型基础\n\n## 考试结构（90 分钟）\n\n- 选择题 30 分\n- 操作/应用题 70 分\n\n## 核心知识模块\n\n### AI 基础概念\n- 人工智能发展历程（图灵测试、专家系统、深度学习）\n- AI 分类：弱 AI / 强 AI / 通用 AI\n- 机器学习 vs 深度学习 vs 大模型\n\n### 大模型基础\n- Transformer 架构简介\n- Prompt Engineering 基础技巧\n- 常见大模型：GPT、文心一言、通义、Llama\n- 大模型能力边界\n\n### AI 应用实践\n- 文本生成与摘要\n- 图像生成（文生图）\n- 语音识别与合成\n- AI 办公场景（文档/表格/演示）\n\n### 伦理与安全\n- AI 偏见与公平\n- 深度伪造识别\n- AI 伦理规范\n- 中国 AI 治理框架\n\n## 高频考点\n\n1. 图灵测试的提出年份与意义\n2. Transformer 的核心创新\n3. Prompt 编写的基本原则\n4. 大模型的幻觉问题\n5. AI 生成内容的版权归属',
 2, 'PUBLISHED', 9),

('计算机二级：C 语言程序设计（科目 24）',
 '二级 C 语言考试攻略：语法重点、编程题模板、常见算法。',
 '# 二级 C 语言程序设计\n\n## 考试结构（120 分钟）\n\n| 题型 | 分值 | 题量 |\n|------|------|------|\n| 选择题 | 40 分 | 20 题 |\n| 程序填空题 | 18 分 | 2 题 |\n| 程序改错题 | 18 分 | 2 题 |\n| 程序设计题 | 24 分 | 1 题 |\n\n## 核心考点\n\n### 数据类型与运算\n- 基本类型：int / float / char / double\n- 运算符：算术/赋值/关系/逻辑\n- 类型转换（自动/强制）\n\n### 控制结构\n- if/else/switch-case\n- for/while/do-while\n- break/continue\n\n### 数组与字符串\n- 一维/二维数组\n- 字符串操作（strlen/strcpy/strcmp）\n- 数组遍历与排序\n\n### 函数与指针\n- 函数定义与调用\n- 参数传递（值传递/地址传递）\n- 指针基本操作\n- 指针与数组\n\n## 高频算法\n```c\n// 冒泡排序\nvoid bubbleSort(int arr[], int n) {\n    for(int i=0; i<n-1; i++)\n        for(int j=0; j<n-i-1; j++)\n            if(arr[j]>arr[j+1]) {\n                int t=arr[j]; arr[j]=arr[j+1]; arr[j+1]=t;\n            }\n}\n\n// 二分查找\nint binarySearch(int arr[], int n, int key) {\n    int l=0, r=n-1;\n    while(l<=r) {\n        int m=(l+r)/2;\n        if(arr[m]==key) return m;\n        else if(arr[m]<key) l=m+1;\n        else r=m-1;\n    }\n    return -1;\n}\n```',
 3, 'PUBLISHED', 9),

('计算机二级：Java 语言程序设计（科目 28）',
 '二级 Java 考试攻略：面向对象、集合框架、异常处理、编程题模板。',
 '# 二级 Java 语言程序设计\n\n## 考试结构（120 分钟）\n\n| 题型 | 分值 | 题量 |\n|------|------|------|\n| 选择题 | 40 分 | 20 题 |\n| 基本操作题 | 18 分 | 3 题 |\n| 简单应用题 | 24 分 | 2 题 |\n| 综合应用题 | 18 分 | 1 题 |\n\n## 核心考点\n\n### 基础语法\n- 数据类型、运算符、控制语句\n- 数组与字符串\n- 输入输出（Scanner/System.out）\n\n### 面向对象\n- 类与对象、构造方法\n- 继承（extends）、多态\n- 接口（implements）、抽象类\n- 访问修饰符（public/private/protected/default）\n\n### 集合框架\n- ArrayList / LinkedList\n- HashMap / HashSet\n- Iterator 遍历\n\n### 异常处理\n- try-catch-finally\n- throws / throw\n- 常见异常类型\n\n## 编程题模板\n```java\n// 文件读写\nimport java.io.*;\npublic class FileDemo {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new FileReader(\"input.txt\"));\n        String line;\n        while((line=br.readLine())!=null) {\n            // 处理每一行\n        }\n        br.close();\n    }\n}\n\n// 集合排序\nList<Integer> list = new ArrayList<>();\nCollections.sort(list);\n```',
 3, 'PUBLISHED', 9),

('计算机二级：Python 语言程序设计（科目 66）',
 '二级 Python 考试攻略：基础语法、数据结构、面向对象、文件操作与真题模板。',
 '# 二级 Python 语言程序设计\n\n## 考试结构（120 分钟）\n\n| 题型 | 分值 | 题量 |\n|------|------|------|\n| 选择题 | 40 分 | 20 题 |\n| 基本编程题 | 18 分 | 3 题 |\n| 简单应用题 | 24 分 | 2 题 |\n| 综合应用题 | 18 分 | 1 题 |\n\n## 核心考点\n\n### 数据类型\n- 数字、字符串、列表、元组、字典、集合\n- 类型转换、序列操作\n\n### 控制结构\n- if/elif/else\n- for/while\n- break/continue/else\n\n### 函数与模块\n- def 定义函数\n- 参数类型（默认/关键字/可变）\n- lambda 匿名函数\n- import 模块\n\n### 文件与异常\n- open() 读写文件\n- with 语句\n- try/except/else/finally\n\n## 高频代码模板\n```python\n# 文件读写\nwith open('data.txt', 'r', encoding='utf-8') as f:\n    lines = f.readlines()\n\nwith open('output.txt', 'w', encoding='utf-8') as f:\n    f.write('hello')\n\n# 数据处理\nstudents = [\n    {'name': '张三', 'score': 85},\n    {'name': '李四', 'score': 92}\n]\npassed = [s for s in students if s['score'] >= 60]\npassed.sort(key=lambda x: x['score'], reverse=True)\n\n# CSV 读写\nimport csv\nwith open('data.csv', 'r') as f:\n    reader = csv.DictReader(f)\n    for row in reader:\n        print(row)\n```',
 3, 'PUBLISHED', 9),

('计算机二级：C++/Web 程序设计（科目 61/64）',
 '二级 C++ 与 Web 程序设计考试要点与模板。',
 '# 二级 C++ / Web 程序设计\n\n## C++ 程序设计（科目 61）\n\n### 核心考点\n- 类与对象、构造/析构函数\n- 继承与多态（virtual 函数）\n- 运算符重载\n- 模板（函数模板/类模板）\n- STL 容器（vector/map/string）\n- 智能指针（unique_ptr/shared_ptr）\n\n### 高频代码\n```cpp\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n// 类与继承\nclass Shape {\npublic:\n    virtual double area() const = 0;\n    virtual ~Shape() {}\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double radius) : r(radius) {}\n    double area() const override { return 3.14159 * r * r; }\n};\n\n// STL 使用\nint main() {\n    vector<int> v = {3,1,4,1,5,9};\n    sort(v.begin(), v.end());\n    for(auto x : v) cout << x << \" \";\n}\n```\n\n## Web 程序设计（科目 64）\n\n### 核心考点\n- HTML5：语义标签、表单、Canvas\n- CSS3：选择器、盒模型、Flex/Grid、动画\n- JavaScript：DOM/BOM、事件、异步编程\n- AJAX / Fetch API\n- jQuery / Bootstrap 框架\n\n### 高频操作\n```javascript\n// DOM 操作\ndocument.getElementById('btn').addEventListener('click', function() {\n    fetch('/api/data')\n        .then(res => res.json())\n        .then(data => console.log(data));\n});\n\n// AJAX\n$.ajax({\n    url: '/api/submit',\n    method: 'POST',\n    data: JSON.stringify({name: 'test'}),\n    success: function(res) { alert('成功'); }\n});\n```',
 3, 'PUBLISHED', 9),

('计算机二级：数据库类（Access/MySQL/openGauss）',
 '二级数据库三科考试要点对比与 SQL 实战技巧。',
 '# 二级数据库程序设计\n\n## 三科对比\n\n| 科目 | 数据库 | 难度 | 应用场景 |\n|------|--------|------|----------|\n| 29 Access | Microsoft Access | ⭐⭐ | 小型桌面应用 |\n| 63 MySQL | MySQL 8.x | ⭐⭐⭐ | Web 应用后端 |\n| 68 openGauss | openGauss | ⭐⭐⭐ | 国产数据库替代 |\n\n## 必考 SQL 语句\n\n### 查询\n```sql\n-- 基础查询\nSELECT id, name, score FROM students WHERE score >= 60;\n\n-- 聚合查询\nSELECT dept, AVG(salary) AS avg_sal FROM employees GROUP BY dept HAVING AVG(salary) > 5000;\n\n-- 多表连接\nSELECT s.name, c.course_name FROM students s\nINNER JOIN sc ON s.id = sc.student_id\nINNER JOIN courses c ON sc.course_id = c.id;\n\n-- 子查询\nSELECT * FROM students WHERE id IN (SELECT student_id FROM sc WHERE course_id = 1);\n\n-- 排序与分页\nSELECT * FROM orders ORDER BY create_time DESC LIMIT 10 OFFSET 20;\n```\n\n### 增删改\n```sql\nINSERT INTO students(name, age, dept) VALUES('张三', 20, 'CS');\nUPDATE students SET age = 21 WHERE name = '张三';\nDELETE FROM students WHERE age < 18;\n```\n\n## 数据库设计\n- 三范式（1NF/2NF/3NF）\n- E-R 图设计\n- 主键/外键/索引\n- 事务控制（ACID）',
 3, 'PUBLISHED', 9),

('计算机二级：办公软件高级应用（MS/WPS）',
 '二级 MS/WPS Office 高级应用考试要点：长文档、数据分析、演示设计。',
 '# 二级办公软件高级应用\n\n## 考试结构（120 分钟）\n\n### MS Office 高级应用（科目 65）\n- Word 长文档（30 分）：样式/目录/交叉引用\n- Excel 数据分析（30 分）：函数/透视表/图表\n- PPT 综合设计（20 分）：母版/动画/整合\n- 选择题（20 分）\n\n### WPS Office 高级应用（科目 67）\n- 同 MS 结构，WPS 操作环境\n\n## Word 长文档考点\n- 多级标题样式设置\n- 自动生成目录\n- 页眉页脚（奇偶页不同）\n- 分节控制\n- 交叉引用\n- 邮件合并\n\n## Excel 数据分析考点\n- 高级函数：IFS / SUMIFS / COUNTIFS\n- 查找引用：VLOOKUP / INDEX+MATCH\n- 数据透视表：创建/刷新/切片器\n- 条件格式：公式规则\n- 数据验证：下拉菜单\n- 宏的录制与编辑\n\n## PPT 综合设计考点\n- 母版修改\n- 版式设计\n- 动画路径与顺序\n- 图表插入与美化\n- 超链接与触发器',
 3, 'PUBLISHED', 9),

('计算机二级：CAD 设计与综合应用（科目 69）',
 '二级 CAD 考试要点：绘图命令、编辑命令、标注与打印。',
 '# 二级 CAD 设计与综合应用\n\n## 考试结构（120 分钟）\n\n- 选择题 20 分\n- 操作题 80 分（4-5 道大题）\n\n## 核心命令\n\n### 绘图命令\n| 命令 | 缩写 | 用途 |\n|------|------|------|\n| Line | L | 直线 |\n| Circle | C | 圆 |\n| Rectangle | REC | 矩形 |\n| Polyline | PL | 多段线 |\n| Arc | A | 圆弧 |\n| Hatch | H | 填充 |\n| Text | T | 文字 |\n\n### 编辑命令\n| 命令 | 缩写 | 用途 |\n|------|------|------|\n| Copy | CO | 复制 |\n| Move | M | 移动 |\n| Rotate | RO | 旋转 |\n| Scale | SC | 缩放 |\n| Mirror | MI | 镜像 |\n| Array | AR | 阵列 |\n| Trim | TR | 修剪 |\n| Extend | EX | 延伸 |\n\n### 标注命令\n- 线性标注（DIMLINEAR）\n- 对齐标注（DIMALIGNED）\n- 半径标注（DIMRADIUS）\n- 角度标注（DIMANGULAR）\n- 标注样式设置\n\n## 高频操作题\n- 绘制零件图（含尺寸标注）\n- 绘制建筑平面图\n- 图层管理与设置\n- 块的创建与插入',
 3, 'PUBLISHED', 9),

('计算机三级：网络技术（科目 35）',
 '三级网络技术考试要点：OSI/TCP-IP、路由交换、网络安全、无线网络。',
 '# 三级网络技术\n\n## 考试结构（120 分钟）\n\n| 题型 | 分值 |\n|------|------|\n| 选择题 | 40 分（20 题） |\n| 填空题 | 40 分 |\n| 应用题（网络配置） | 20 分 |\n\n## 核心知识\n\n### OSI 七层模型\n| 层 | 协议 | 设备 |\n|----|------|------|\n| 应用层 | HTTP/FTP/DNS/SMTP | — |\n| 表示层 | SSL/TLS | — |\n| 会话层 | RPC | — |\n| 传输层 | TCP/UDP | — |\n| 网络层 | IP/ICMP/ARP | 路由器 |\n| 数据链路层 | Ethernet/VLAN | 交换机 |\n| 物理层 | — | 中继器/集线器 |\n\n### IP 地址与子网\n```\nCIDR 表示：192.168.1.0/24\n子网掩码：255.255.255.0\n可用主机：254 个\n\n计算子网：\n1. 网络位 = /24 → 24 位\n2. 主机位 = 32-24 = 8 位\n3. 子网数 = 2^(借用的位数)\n4. 每个子网主机数 = 2^(剩余主机位) - 2\n```\n\n### 路由协议\n- RIP：距离向量，跳数限制 15\n- OSPF：链路状态，区域划分\n- BGP：路径向量，AS 间路由\n\n### 网络安全\n- 防火墙：包过滤/应用层代理\n- IDS/IPS：入侵检测与防御\n- VPN：IPSec / SSL VPN\n\n## 高频应用题\n- 交换机 VLAN 配置\n- 路由器静态路由/RIP 配置\n- DHCP/DNS 服务器配置\n- ACL 访问控制列表',
 3, 'PUBLISHED', 9),

('计算机三级：数据库技术（科目 36）',
 '三级数据库技术考试要点：SQL 高级、存储过程、触发器、数据库设计与优化。',
 '# 三级数据库技术\n\n## 考试结构（120 分钟）\n\n| 题型 | 分值 |\n|------|------|\n| 选择题 | 40 分（20 题） |\n| 填空题 | 30 分 |\n| 设计题 | 30 分 |\n\n## 核心知识\n\n### SQL 高级\n```sql\n-- 窗口函数\nSELECT name, dept,\n    ROW_NUMBER() OVER(PARTITION BY dept ORDER BY score DESC) AS rank_num\nFROM students;\n\n-- CTE 递归\nWITH RECURSIVE staff AS (\n    SELECT id, name, manager_id FROM employees WHERE id = 1\n    UNION ALL\n    SELECT e.id, e.name, e.manager_id FROM employees e\n    INNER JOIN staff s ON e.manager_id = s.id\n) SELECT * FROM staff;\n\n-- 全文索引\nSELECT * FROM articles WHERE MATCH(content) AGAINST('数据库');\n```\n\n### 存储过程与触发器\n```sql\n-- 存储过程\nDELIMITER //\nCREATE PROCEDURE transfer(IN from_id INT, IN to_id INT, IN amt DECIMAL(10,2))\nBEGIN\n    DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    BEGIN ROLLBACK; END;\n    START TRANSACTION;\n    UPDATE accounts SET balance = balance - amt WHERE id = from_id;\n    UPDATE accounts SET balance = balance + amt WHERE id = to_id;\n    COMMIT;\nEND //\n\n-- 触发器\nCREATE TRIGGER audit_log AFTER UPDATE ON accounts\nFOR EACH ROW\nINSERT INTO log(user_id, action, time) VALUES(NEW.id, 'UPDATE', NOW());\n```\n\n### 数据库设计\n- E-R 模型转换\n- 三范式与反范式\n- 索引类型（B+树/哈希/全文）\n- 事务隔离级别\n- 锁机制（行锁/表锁/意向锁）',
 3, 'PUBLISHED', 9),

('计算机三级：信息安全技术（科目 38）',
 '三级信息安全技术考试要点：加密算法、认证授权、安全协议、渗透测试与法规。',
 '# 三级信息安全技术\n\n## 考试结构（120 分钟）\n\n| 题型 | 分值 |\n|------|------|\n| 选择题 | 40 分（20 题） |\n| 填空题 | 30 分 |\n| 应用题 | 30 分 |\n\n## 核心知识\n\n### 加密体系\n\n| 类型 | 算法 | 密钥长度 | 用途 |\n|------|------|----------|------|\n| 对称加密 | AES | 128/192/256 | 数据加密 |\n| 对称加密 | DES | 56 | 已过时 |\n| 非对称加密 | RSA | 1024-4096 | 数字签名/密钥交换 |\n| 哈希算法 | SHA-256 | 256 | 完整性校验 |\n| 哈希算法 | MD5 | 128 | 已不安全 |\n\n### 数字签名流程\n```\n1. 发送方：哈希原文 → 私钥加密 → 数字签名\n2. 接收方：公钥解密 → 哈希原文 → 比对哈希值\n```\n\n### 安全协议\n- SSL/TLS：HTTPS 加密\n- SET：安全电子交易\n- S/MIME：安全邮件\n- IPsec：网络层加密\n\n### 身份认证\n- 口令认证、令牌认证、生物识别\n- Kerberos 协议\n- 数字证书与 PKI\n\n### 渗透测试\n- 信息收集：端口扫描（Nmap）\n- 漏洞扫描：Nessus/OpenVAS\n- SQL 注入、XSS、CSRF\n- 提权与后渗透\n\n### 法律法规\n- 《网络安全法》核心条款\n- 《密码法》商用密码管理\n- 关键信息基础设施保护',
 3, 'PUBLISHED', 9),

('计算机三级：嵌入式系统开发技术（科目 39）',
 '三级嵌入式考试要点：ARM 架构、嵌入式 OS、硬件接口、RTOS 编程。',
 '# 三级嵌入式系统开发技术\n\n## 考试结构（120 分钟）\n\n- 选择题 40 分\n- 填空题 30 分\n- 应用题 30 分\n\n## 核心知识\n\n### ARM 处理器\n- ARMv7/ARMv8 架构\n- 寄存器组织（R0-R15）\n- 指令集（Thumb/ARM）\n- 异常与中断处理\n\n### 硬件接口\n| 接口 | 用途 | 速率 |\n|------|------|------|\n| UART | 串口通信 | 115200bps |\n| SPI | 高速串行 | MHz 级 |\n| I2C | 多设备总线 | 100/400kHz |\n| GPIO | 通用 IO | — |\n| PWM | 脉宽调制 | — |\n| ADC | 模数转换 | — |\n\n### 嵌入式 OS\n- FreeRTOS：任务调度、信号量、消息队列\n- 嵌入式 Linux：驱动开发、设备模型\n- μC/OS：信号量、邮箱\n\n### 开发工具链\n- Keil MDK / IAR\n- GCC 交叉编译\n- OpenOCD 调试\n\n## 高频代码\n```c\n// FreeRTOS 任务创建\nxTaskCreate(vTaskHandler, \"Task1\", configMINIMAL_STACK_SIZE, NULL, tskIDLE_PRIORITY+1, NULL);\nvTaskStartScheduler();\n\n// UART 初始化\nUART0->UCR |= UCR_UARTEN;\nUART0->UIBRD = 115200;\nUART0->UILCR = UILCR_WLEN8 | UILCR_FEN;\n```',
 3, 'PUBLISHED', 9),

('计算机三级：Linux 应用与开发技术（科目 71）',
 '三级 Linux 考试要点：Shell 编程、系统管理、网络服务、C 语言开发。',
 '# 三级 Linux 应用与开发技术\n\n## 考试结构（120 分钟）\n\n- 选择题 40 分\n- 填空题 30 分\n- 应用题 30 分\n\n## 核心知识\n\n### Shell 编程\n```bash\n#!/bin/bash\n# 系统信息脚本\necho \"=== 系统信息 ===\"\nuname -a\necho \"内存:\"\nfree -h\necho \"磁盘:\"\ndf -h\n\n# 循环与条件\nfor file in *.txt; do\n    if [ -f \"$file\" ]; then\n        wc -l \"$file\"\n    fi\ndone\n\n# 函数\ngreet() {\n    echo \"Hello, $1!\"\n}\ngreet \"World\"\n```\n\n### 系统管理\n- 用户/组管理：useradd / usermod / userdel\n- 权限：chmod / chown / umask\n- 进程：ps / top / kill / nice\n- 服务：systemctl / service\n- 日志：journalctl / dmesg\n\n### 网络服务\n- DHCP 服务器配置\n- DNS（BIND）配置\n- Web 服务器（Apache/Nginx）\n- 文件服务（Samba/NFS）\n- 防火墙（iptables/firewalld）\n\n### C 语言开发\n```c\n#include <stdio.h>\n#include <stdlib.h>\nint main(int argc, char *argv[]) {\n    FILE *fp = fopen(argv[1], \"r\");\n    if (!fp) { perror(\"fopen\"); exit(1); }\n    char buf[256];\n    while(fgets(buf, sizeof(buf), fp))\n        fputs(buf, stdout);\n    fclose(fp);\n    return 0;\n}\n```',
 3, 'PUBLISHED', 9),

('计算机四级：网络工程师（科目 41）',
 '四级网络工程师考试要点：网络架构、路由交换配置、QoS、SDN 与实战案例。',
 '# 四级网络工程师\n\n## 考试结构（90 分钟）\n\n- 选择题 40 分（40 题）\n- 应用题 60 分（3-4 大题）\n\n## 核心知识\n\n### 网络架构设计\n- 分层模型（核心层/汇聚层/接入层）\n- 园区网络设计\n- 数据中心网络\n- IPv4/IPv6 双栈\n\n### 路由交换高级配置\n```bash\n# OSPF 多区域\nrouter ospf 1\n router-id 1.1.1.1\n network 192.168.1.0 0.0.0.255 area 0\n network 10.1.0.0 0.0.255.255 area 1\n\n# BGP 配置\nrouter bgp 65001\n neighbor 10.0.0.1 remote-as 65002\n neighbor 10.0.0.1 activate\n\n# VLAN 与 TRUNK\ninterface Gig0/0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20\n\n# STP 配置\nspanning-tree mode rapid-pvst\nspanning-tree vlan 10 priority 4096\n```\n\n### QoS 与流量工程\n- 分类与标记（DSCP/802.1p）\n- 队列调度（CQ/WFQ/LLQ）\n- 流量整形与 policing\n- SLA 与 NQA\n\n### 网络安全\n- VPN 站点-to-站点 / 远程接入\n- 防火墙策略设计\n- 入侵防御系统（IPS）\n- 网络审计与监控',
 3, 'PUBLISHED', 9),

('计算机四级：数据库工程师（科目 42）',
 '四级数据库工程师考试要点：数据库架构、性能优化、故障恢复、分布式与云数据库。',
 '# 四级数据库工程师\n\n## 考试结构（90 分钟）\n\n- 选择题 40 分\n- 应用题 60 分\n\n## 核心知识\n\n### 数据库架构\n- 单机 / 主从 / 集群 / 分布式\n- Shared-Nothing / Shared-Everything\n- NewSQL / NoSQL 分类\n\n### 性能优化\n```sql\n-- 执行计划分析\nEXPLAIN SELECT * FROM orders WHERE user_id = 1;\n\n-- 索引优化\nCREATE INDEX idx_user_time ON orders(user_id, create_time);\n\n-- 查询重写\n-- 避免 SELECT *\n-- 使用覆盖索引\n-- 拆分大查询\n-- 读写分离\n```\n\n### 故障恢复\n- REDO / UNDO 日志\n- 检查点技术\n- 介质恢复 / 实例恢复\n- 备份策略（全量/增量/日志）\n\n### 分布式数据库\n- 分库分表（水平/垂直拆分）\n- 一致性协议（2PC/3PC/Paxos/Raft）\n- CAP 定理与 BASE 理论\n- 分布式事务（Seata/TCC）\n\n### 云数据库\n- RDS：托管关系型\n- DynamoDB：键值存储\n- BigQuery：分析型\n- MongoDB：文档型\n\n### 数据治理\n- 数据质量管理\n- 数据血缘与元数据\n- 数据安全与隐私计算',
 3, 'PUBLISHED', 9),

('计算机四级：信息安全工程师（科目 44）',
 '四级信息安全工程师考试要点：安全体系架构、攻防技术、安全审计、合规与治理。',
 '# 四级信息安全工程师\n\n## 考试结构（90 分钟）\n\n- 选择题 40 分\n- 应用题 60 分\n\n## 核心知识\n\n### 安全体系架构\n- 纵深防御模型\n- 安全域划分\n- 安全生命周期\n- ISO 27001 / 等保 2.0\n\n### 高级攻防技术\n\n#### 攻击面\n```\n- Web 渗透：SQL 注入/XSS/CSRF/SSRF/文件上传\n- 渗透流程：信息收集→漏洞扫描→漏洞利用→权限提升→后渗透\n- 常用工具：Nmap/Metasploit/Burp Suite/sqlmap\n```\n\n#### 防御体系\n- WAF：Web 应用防火墙\n- NDR：网络检测与响应\n- EDR：端点检测与响应\n- SOAR：安全编排自动化\n\n### 密码工程\n- 国密算法：SM2/SM3/SM4\n- PKI 体系建设\n- 电子签名与 timestamp\n- 密钥管理系统（KMS）\n\n### 安全审计\n- 日志收集与分析（ELK/Splunk）\n- 行为分析与 UEBA\n- 合规审计（等保/ISO 27001/SOC2）\n- 风险评估与量化\n\n### 应急响应\n- NIST 事件响应框架\n- 数字取证与固定证据\n- 攻击溯源与分析\n- 报告撰写与改进建议',
 3, 'PUBLISHED', 9),

('计算机四级：嵌入式系统开发工程师（科目 45）',
 '四级嵌入式工程师考试要点：ARM Cortex-M/R、RTOS、驱动开发、系统优化。',
 '# 四级嵌入式系统开发工程师\n\n## 考试结构（90 分钟）\n\n- 选择题 40 分\n- 应用题 60 分\n\n## 核心知识\n\n### ARM 处理器\n- Cortex-M 系列（微控制器）vs Cortex-A 系列（应用处理器）\n- ARMv7-M / ARMv8-M 架构\n- Thumb-2 指令集\n- 异常向量表与中断优先级\n\n### RTOS 实战\n```c\n// FreeRTOS 多任务\nxTaskCreate(sensorTask, \"Sensor\", 256, NULL, 1, NULL);\nxTaskCreate(controlTask, \"Control\", 512, NULL, 2, NULL);\nvTaskStartScheduler();\n\n// 信号量同步\nsemaphore = xSemaphoreCreateBinary();\nxSemaphoreTake(semaphore, portMAX_DELAY);\n// ... 临界区 ...\nxSemaphoreGive(semaphore);\n\n// 消息队列\nqueue = xQueueCreate(10, sizeof(uint32_t));\nxQueueSend(queue, &data, 0);\nxQueueReceive(queue, &data, portMAX_DELAY);\n```\n\n### 驱动开发\n- GPIO 驱动：配置/读写/中断\n- UART 驱动：Polling/Interrupt/DMA\n- SPI/I2C 驱动\n- 定时器/PWM 驱动\n\n### 系统优化\n- 中断优先级配置\n- 内存优化（堆/栈管理）\n- 低功耗设计（睡眠/停机模式）\n- 实时性分析',
 3, 'PUBLISHED', 9),

('计算机四级：Linux 应用与开发工程师（科目 46）',
 '四级 Linux 工程师考试要点：内核机制、驱动开发、性能调优、嵌入式 Linux。',
 '# 四级 Linux 应用与开发工程师\n\n## 考试结构（90 分钟）\n\n- 选择题 40 分\n- 应用题 60 分\n\n## 核心知识\n\n### Linux 内核基础\n- 进程/线程/调度器\n- 内存管理（页/段/虚拟内存）\n- 文件系统（ext4/btrfs/zfs）\n- 中断与异常\n\n### 内核编程\n```c\n// 字符设备驱动\n#include <linux/module.h>\n#include <linux/fs.h>\n\nstatic int my_open(struct inode *inode, struct file *filp) {\n    printk(\"Device opened\\n\");\n    return 0;\n}\n\nstatic ssize_t my_read(struct file *filp, char __user *buf, size_t count, loff_t *offset) {\n    // 实现 read 操作\n    return count;\n}\n\nstatic const struct file_operations my_fops = {\n    .open = my_open,\n    .read = my_read,\n};\n\nmodule_init(my_init);\nmodule_exit(my_exit);\nMODULE_LICENSE(\"GPL\");\n```\n\n### 性能调优\n- CPU 调度与亲和性\n- 内存分配器（SLAB/SLUB）\n- IO 调度（CFQ/Deadline/NOOP）\n- perf / strace / vmstat 工具\n\n### 嵌入式 Linux\n- Buildroot / Yocto 构建系统\n- U-Boot / GRUB 引导\n- Device Tree 配置\n- 根文件系统制作',
 3, 'PUBLISHED', 9),

-- ===== 进阶与高级教学 =====
-- WPS 进阶
('WPS 文字 VBA 自动化编程',
 'WPS VBA 编程入门：宏录制、对象模型、常用代码模板。',
 '# WPS 文字 VBA 自动化\n\n## VBA 基础\n- 宏的概念与录制\n- 编辑器打开：Alt+F11\n- 常用对象：Document/Range/Selection\n\n## 常用代码模板\n\n```vba\nSub BatchReplace()\n    Selection.Find.ClearFormatting\n    Selection.Find.Replacement.ClearFormatting\n    With Selection.Find\n        .Text = "查找内容"\n        .Replacement.Text = "替换内容"\n        .Forward = True\n        .Wrap = wdFindContinue\n    End With\n    Selection.Find.Execute Replace:=wdReplaceAll\nEnd Sub\n```\n\n## 进阶技巧\n- 动态数组处理表格\n- 邮件合并 VBA 自动化\n- 与 Excel 数据联动',
 2, 'PUBLISHED', 7),

('WPS 表格 Power Query 数据处理',
 'Power Query 数据清洗、合并、透视，告别手动处理大数据。',
 '# Power Query 数据处理\n\n## 核心功能\n- 获取数据源：Excel/CSV/数据库/网页\n- 数据清洗：删除重复、拆分列、合并列、透视\n- 数据合并：追加查询、合并查询\n- 参数化：创建参数动态引用\n\n## 实战案例\n1. 多表合并到一张表\n2. 批量合并 Excel 文件\n3. 动态数据透视报表\n4. 条件列与自定义列',
 2, 'PUBLISHED', 7),

('WPS 演示高级动画与交互',
 '高级动画设计、触发器、宏动作、演示交互控制。',
 '# WPS 演示高级动画\n\n## 动画层次\n- 进入/强调/退出/路径\n- 动画刷复制动画\n- 计时：与上一动画同时/之后\n\n## 触发器交互\n- 点击触发动画\n- 书签跳转\n- 超链接动作\n\n## 实战案例\n1. 产品发布会动画流程\n2. 交互式菜单导航\n3. 数据图表分步动画\n4. 课件触发器控制',
 2, 'PUBLISHED', 7),

-- WPS 高级
('WPS VBA 高级：对话框、API 与事件',
 'VBA 高级编程：用户窗体、API 调用、事件响应、错误处理。',
 '# WPS VBA 高级编程\n\n## 用户窗体\n- 创建自定义对话框\n- 常用控件：文本框/列表框/命令按钮\n- 模式与非模式显示\n\n## API 调用\n```vba\n#Declare PtrSafe Function GetVolumeInformation Lib "kernel32" _\n    (ByVal lpRootPathName As String, _\n     ByVal lpVolumeNameBuffer As String, _\n     ByVal nVolumeNameSize As Long, _\n     lpVolumeSerialNumber As LongPtr, _\n     lpMaximumComponentLength As Long, _\n     lpFileSystemFlags As Long, _\n     ByVal lpFileSystemNameBuffer As String, _\n     ByVal nFileSystemNameSize As Long) As Long\n```\n\n## 事件编程与错误处理\n- Document_New/Document_Open\n- On Error GoTo 语句\n- 全局错误处理器',
 3, 'PUBLISHED', 7),

('Python + WPS 自动化：COM 接口编程',
 '用 Python 驱动 WPS：pywin32 COM 接口，批量办公自动化。',
 '# Python + WPS COM 自动化\n\n## 环境准备\n```bash\npip install pywin32\n```\n\n## 连接 WPS 应用\n```python\nimport win32com.client\n\nwps = win32com.client.Dispatch("Kwps.Application")\ndoc = wps.Documents.Open("文件.docx")\net = win32com.client.Dispatch("Ket.Application")\nwb = et.Workbooks.Open("文件.xlsx")\nwpp = win32com.client.Dispatch("Kwpp.Application")\npres = wpp.Presentations.Open("文件.pptx")\n```\n\n## 实战案例\n1. 批量合并 Word 文档\n2. 自动生成 Excel 报表\n3. 批量转换 PPT 为 PDF\n4. 邮件合并自动化',
 3, 'PUBLISHED', 7),

-- Python 进阶
('Python 装饰器与元编程',
 '装饰器原理、高阶函数、闭包、元类与 metaclass。',
 '# Python 装饰器与元编程\n\n## 装饰器基础\n```python\nimport functools, time\ndef timer(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(f"{func.__name__} 耗时: {time.time()-start:.2f}s")\n        return result\n    return wrapper\n\n@timer\ndef slow_function():\n    time.sleep(1)\n```\n\n## 装饰器叠加与参数\n```python\ndef repeat(n):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for _ in range(n): result = func(*args, **kwargs)\n            return result\n        return wrapper\n    return decorator\n```\n\n## 元编程\n- property/descriptor 协议\n- __init_subclass__\n- metaclass 元类',
 2, 'PUBLISHED', 6),

('Python 并发编程：多线程/多进程/协程',
 'GIL 机制、threading/multiprocessing/asyncio 全面解析。',
 '# Python 并发编程\n\n## GIL 全局解释器锁\n- CPython GIL 工作原理\n- IO 密集 vs CPU 密集\n\n## 多线程\n```python\nimport concurrent.futures\nwith concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:\n    results = list(executor.map(task, ["A","B","C"]))\n```\n\n## 多进程\n```python\nimport multiprocessing\nwith multiprocessing.Pool(processes=4) as pool:\n    print(pool.map(worker, [1,2,3,4]))\n```\n\n## 协程 asyncio\n```python\nimport asyncio\nasync def main():\n    results = await asyncio.gather(fetch1(), fetch2())\nasyncio.run(main())\n```\n\n## 选型指南\n- IO 密集 → 协程/多线程\n- CPU 密集 → 多进程',
 2, 'PUBLISHED', 6),

('Python 类型系统与 Type Hints',
 '类型注解、Protocol、Generic、TypedDict、mypy 静态检查。',
 '# Python 类型系统\n\n## 基础类型注解\n```python\nfrom typing import List, Dict, Optional\ndef find_user(users: List[Dict[str, str]], user_id: int) -> Optional[Dict[str, str]]:\n    for user in users:\n        if user.get("id") == str(user_id): return user\n    return None\n```\n\n## 高级类型\n- Generic：泛型类/函数\n- Protocol：结构化接口\n- TypedDict：类型化字典\n- Literal/Union/Optional\n\n## mypy 静态检查\n```bash\npip install mypy\nmypy --strict script.py\n```',
 2, 'PUBLISHED', 6),

-- Python 高级
('Python 设计模式实战',
 '23 种设计模式在 Python 中的实现与应用场景。',
 '# Python 设计模式\n\n## 创建型模式\n- 单例 / 工厂 / 建造者 / 原型\n\n## 结构型模式\n- 适配器 / 装饰器 / 代理 / 组合\n\n## 行为型模式\n- 策略 / 观察者 / 命令 / 状态\n\n## 实战：策略模式\n```python\nfrom abc import ABC, abstractmethod\nclass PaymentStrategy(ABC):\n    @abstractmethod\n    def pay(self, amount): pass\n\nclass Alipay(PaymentStrategy):\n    def pay(self, amount): print(f"支付宝支付: {amount}元")\n\nclass Order:\n    def __init__(self, strategy: PaymentStrategy):\n        self.strategy = strategy\n    def checkout(self, amount): self.strategy.pay(amount)\n```',
 3, 'PUBLISHED', 6),

('Python 性能优化与 Profiling',
 '性能分析工具、优化策略、内存管理、profiling 实战。',
 '# Python 性能优化\n\n## 性能分析\n```bash\npython -m cProfile -s cumulative script.py\nkernprof -l -v script.py\npython -m memory_profiler script.py\n```\n\n## 优化策略\n- 算法优化：时间复杂度分析\n- 数据结构选择：set/dict vs list\n- 生成器与迭代器节省内存\n- 缓存：lru_cache/Redis\n\n## 常见陷阱\n- GIL 全局解释器锁\n- 可变默认参数\n- 循环引用与内存泄漏',
 3, 'PUBLISHED', 6),

-- 安全进阶
('Web 渗透测试实战',
 '渗透测试方法论、OWASP Top 10、Burp Suite 实战。',
 '# Web 渗透测试实战\n\n## 方法论\n- PTES 渗透测试执行标准\n- OWASP Testing Guide\n- 信息收集 → 漏洞扫描 → 漏洞利用 → 后渗透\n\n## 信息收集与扫描\n- 被动：whois/dns/Shodan\n- 主动：Nmap/dirsearch\n- 扫描：Burp Suite/ZAP/Nuclei\n\n## OWASP Top 10\n1. 注入 2. 访问控制失效 3. 敏感数据暴露\n4. XXE 5. 安全配置错误 6. XSS\n7. 反序列化 8. 组件漏洞 9. API 安全\n\n⚠️ 仅用于授权测试',
 2, 'PUBLISHED', 8),

('逆向工程入门：x64dbg/IDA',
 '逆向分析基础：汇编、反汇编工具、脱壳、代码还原。',
 '# 逆向工程入门\n\n## 基础知识\n- x86/x64 汇编基础\n- PE 文件结构\n- 常见保护机制\n\n## 常用工具\n- x64dbg：动态调试\n- IDA Pro：反汇编\n- Ghidra：免费逆向平台\n\n## 实战步骤\n1. 识别文件类型与保护\n2. 脱壳处理\n3. 定位关键函数\n4. 分析算法逻辑\n\n⚠️ 仅供学习研究',
 3, 'PUBLISHED', 8),

-- 安全高级
('恶意代码分析基础',
 '静态分析、动态分析、沙箱分析、可疑行为识别。',
 '# 恶意代码分析基础\n\n## 分析方法\n- 静态分析：文件结构/字符串/API\n- 动态分析：受控环境观察行为\n- 沙箱分析：Cuckoo Sandbox\n\n## 静态分析步骤\n1. 文件类型识别\n2. PE 结构查看\n3. 字符串与资源分析\n4. 导入表分析\n\n## 可疑行为\n- 异常网络连接/修改注册表\n- 创建计划任务/自我复制\n- 加密压缩文件/注入进程\n\n⚠️ 仅在隔离环境中分析',
 3, 'PUBLISHED', 8),

('高级密码学应用',
 '对称加密、非对称加密、哈希、国密算法、PKI 体系。',
 '# 高级密码学应用\n\n## 加密算法\n- 对称：AES/DES/SM4\n- 非对称：RSA/ECC/SM2\n- 哈希：SHA-256/SM3\n\n## 实战代码\n```python\nfrom cryptography.fernet import Fernet\nkey = Fernet.generate_key()\ncipher = Fernet(key)\nencrypted = cipher.encrypt(b"Hello")\n```\n\n## PKI 体系\n- CA 证书颁发\n- X.509 数字证书\n- CRL/OCSP\n\n## 国密标准\n- SM2/SM3/SM4\n- 国密 SSL 协议',
 3, 'PUBLISHED', 8),

('数字取证与证据分析',
 '磁盘取证、内存取证、日志分析、证据保全链。',
 '# 数字取证与证据分析\n\n## 取证流程\n1. 证据保全（hash 校验）\n2. 证据镜像（磁盘/内存）\n3. 数据分析（文件恢复/日志）\n4. 证据分析（关联/时间线）\n5. 报告生成\n\n## 常用工具\n- FTK Imager：磁盘镜像\n- Autopsy：取证分析\n- Volatility：内存取证\n\n## 法律要求\n- 证据保全链\n- SHA-256 完整性校验\n- 取证日志记录',
 3, 'PUBLISHED', 8),

-- Java 进阶
('Spring Boot 高级特性',
 'AOP、事务管理、缓存、消息队列、安全认证。',
 '# Spring Boot 高级特性\n\n## AOP 面向切面\n```java\n@Aspect\n@Component\npublic class LoggingAspect {\n    @Before("execution(* com.example.service.*.*(..))")\n    public void logBefore(JoinPoint jp) {\n        log.info("方法调用: {}", jp.getSignature());\n    }\n}\n```\n\n## 事务管理\n- @Transactional 传播与隔离\n- 编程式事务\n\n## 缓存与消息\n- Spring Cache + Redis\n- RabbitMQ/Kafka\n\n## 安全\n- Spring Security + JWT\n- OAuth2/RBAC',
 2, 'PUBLISHED', 2),

-- Java 高级
('JVM 性能调优实战',
 'JVM 内存模型、GC 调优、性能监控工具、故障排查。',
 '# JVM 性能调优\n\n## 内存模型\n- 堆（新生代/老年代）\n- 方法区/元空间\n- 虚拟机栈/本地方法栈\n\n## GC 调优\n- 回收器：Serial/Parallel/CMS/G1/ZGC\n```bash\n-Xms512m -Xmx2g\n-XX:+PrintGCDetails -XX:+PrintGCDateStamps\n```\n\n## 监控工具\n- JVisualVM/JConsole\n- Arthas/SkyWalking\n\n## 常见问题\n- OOM 内存溢出\n- 内存泄漏定位\n- CPU 飙高排查',
 3, 'PUBLISHED', 2),

('微服务架构设计',
 '服务拆分、注册发现、配置中心、网关、链路追踪。',
 '# 微服务架构设计\n\n## 核心组件\n- 注册发现：Nacos/Eureka\n- 配置中心：Nacos/Apollo\n- API 网关：Spring Cloud Gateway\n- 服务调用：OpenFeign/gRPC\n- 链路追踪：SkyWalking/Zipkin\n\n## 服务拆分\n- 单一职责/限界上下文\n- 服务自治/数据隔离\n\n## 分布式问题\n- 事务：Seata/TCC/Saga\n- 锁：Redis/Zookeeper\n- 限流：Sentinel/Hystrix\n\n## 部署\n- Docker + Kubernetes\n- Service Mesh (Istio)',
 3, 'PUBLISHED', 2),

-- ===== 环境配置与工具下载 =====
('Windows 开发环境一键配置',
 'Windows 开发环境搭建：WSL2、Git、VS Code、Python、Java 全套配置。',
 '# Windows 开发环境配置\n\n## 必装工具清单\n| 工具 | 下载地址 | 说明 |\n|------|---------|------|\n| Git | git-scm.com | 版本控制 |\n| VS Code | code.visualstudio.com | 推荐 IDE |\n| Python | python.org | 编程语言 |\n| Java 17 | adoptopenjdk.net | LTS 版本 |\n| Node.js | nodejs.org | JS 运行时 |\n\n## WSL2 安装\n```powershell\nwsl --install\nwsl --set-default-version 2\n```\n\n## winget 命令行\n```powershell\nwinget install Git.Git Microsoft.VisualStudioCode Python.Python.3.17 EclipseAdoptium.Temurin.17.JDK\n```',
 1, 'PUBLISHED', 8),

('macOS 开发环境配置',
 'Mac 开发环境：Homebrew、Xcode CLI、Python、Java、Docker。',
 '# macOS 开发环境配置\n\n## Homebrew 安装\n```bash\n/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"\n```\n\n## 必装工具\n```bash\nxcode-select --install\nbrew install python@3.12\nbrew install openjdk@17\nbrew install node\nbrew install --cask visual-studio-code docker iterm2\n```',
 1, 'PUBLISHED', 8),

('Linux 开发环境配置（Ubuntu/CentOS）',
 'Linux 下开发环境全配置：apt/yum、编译工具链、常用服务。',
 '# Linux 开发环境配置\n\n## Ubuntu/Debian\n```bash\nsudo apt update && sudo apt upgrade\nsudo apt install -y build-essential git curl wget vim\nsudo apt install -y python3 python3-pip python3-venv\nsudo apt install -y openjdk-17-jdk\ncurl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash\ncurl -fsSL https://get.docker.com | sudo sh\n```',
 1, 'PUBLISHED', 8),

('VS Code 配置与必备插件',
 'VS Code 最佳配置：主题、字体、插件、快捷键、调试配置。',
 '# VS Code 配置指南\n\n## 必装插件\n- ESLint / Prettier / GitLens\n- Python / Java Extension Pack\n- Docker / Remote SSH / Chinese Language Pack\n\n## settings.json\n```json\n{\n    "editor.fontSize": 14,\n    "editor.tabSize": 4,\n    "editor.formatOnSave": true,\n    "workbench.colorTheme": "Dracula"\n}\n```',
 1, 'PUBLISHED', 8),

('Git 从入门到精通',
 'Git 完整教程：基础命令、分支管理、远程协作、高级技巧。',
 '# Git 完整教程\n\n## 基础配置\n```bash\ngit config --global user.name "YourName"\ngit config --global user.email "you@example.com"\n```\n\n## 核心命令\n```bash\ngit init / git clone <url>\ngit add <file> / git commit -m "message"\ngit branch <name> / git checkout <branch>\ngit merge <branch> / git rebase <branch>\ngit push -u origin main / git pull origin main\ngit reset --soft HEAD^ / git reset --hard HEAD^\n```',
 1, 'PUBLISHED', 8),

('Python 开发环境与工具下载',
 'Python 安装、pip/conda/poetry、虚拟环境、IDE 选择。',
 '# Python 环境与工具\n\n## 安装版本\n- Python 3.12 (python.org)\n- Anaconda (anaconda.com)\n\n## 包管理\n```bash\npip install package\npip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple\nconda create -n myenv python=3.12\n```\n\n## IDE\nVS Code / PyCharm / Jupyter Notebook',
 1, 'PUBLISHED', 8),

('Java 开发环境与工具下载',
 'JDK 安装、Maven/Gradle、IDE 选择、Spring Boot 脚手架。',
 '# Java 环境与工具\n\n## JDK 版本\n- JDK 17 (LTS) - adoptopenjdk.net\n- JDK 21 (LTS)\n\n## 构建工具\n```bash\nmvn archetype:generate -DgroupId=com.example -DartifactId=demo\ngradle init --type java-application\n```\n\n## IDE\nIntelliJ IDEA / Eclipse / VS Code',
 1, 'PUBLISHED', 8),

('Docker 容器化部署入门',
 'Docker 安装、镜像管理、容器操作、Docker Compose。',
 '# Docker 入门\n\n## 核心命令\n```bash\ndocker pull nginx:latest\ndocker run -d -p 8080:80 nginx\ndocker ps / docker stop <id>\ndocker exec -it <container> bash\n```\n\n## Docker Compose\n```yaml\nservices:\n  web:\n    build: .\n    ports: ["8080:8080"]\n  db:\n    image: mysql:8.0\n```',
 1, 'PUBLISHED', 8),

('数据库工具下载与配置',
 'MySQL/PostgreSQL/MongoDB/Redis 安装与客户端推荐。',
 '# 数据库工具\n\n## 关系型\n| 数据库 | 下载 | 客户端 |\n|--------|------|--------|\n| MySQL 8.0 | dev.mysql.com | Navicat / DBeaver |\n| PostgreSQL 16 | postgresql.org | DBeaver / pgAdmin |\n\n## 非关系型\n| 数据库 | 下载 |\n|--------|------|\n| MongoDB 7.0 | mongodb.com |\n| Redis 7.2 | redis.io |\n\n## 通用客户端\nDBeaver / Navicat Premium / DataGrip',
 1, 'PUBLISHED', 8),

('网络安全工具下载合集',
 '渗透测试、逆向、取证、密码学常用工具下载地址汇总。',
 '# 安全工具下载合集\n\n## 渗透测试\n| 工具 | 下载 |\n|------|------|\n| Kali Linux | kali.org |\n| Burp Suite | portswigger.net |\n| Metasploit | metasploit.com |\n| Nmap | nmap.org |\n| sqlmap | sqlmap.org |\n\n## 逆向工程\nIDA Pro / Ghidra / x64dbg / JD-GUI\n\n## 取证分析\nAutopsy / Volatility / FTK Imager\n\n⚠️ 仅用于授权安全测试',
 2, 'PUBLISHED', 8),

('数字媒体工具下载（PS/PR/AE/3D）',
 'Adobe 全家桶、DaVinci Resolve、Blender、Figma 下载。',
 '# 数字媒体工具\n\n## Adobe 全家桶\n| 软件 | 下载 |\n|------|------|\n| Photoshop | adobe.com/photoshop |\n| Illustrator | adobe.com/illustrator |\n| Premiere Pro | adobe.com/premiere |\n| After Effects | adobe.com/after-effects |\n\n## 免费替代\nGIMP / Inkscape / DaVinci Resolve / Blender\n\n## UI/UX\nFigma / Sketch / Adobe XD / MasterGo',
 1, 'PUBLISHED', 8),

('移动开发工具下载（Android/iOS/Flutter）',
 'Android Studio、Xcode、Flutter、React Native 环境搭建。',
 '# 移动开发工具\n\n## Android\n- Android Studio (developer.android.com)\n- JDK 17 (adoptopenjdk.net)\n\n## iOS（仅限 macOS）\n- Xcode (App Store)\n- CocoaPods\n\n## Flutter\n```bash\ngit clone https://github.com/flutter/flutter.git\nflutter doctor\n```\n\n## React Native\n```bash\nnpx create-expo-app MyApp\n```',
 1, 'PUBLISHED', 8),

('大数据与 AI 工具下载',
 'Hadoop/Spark、Jupyter、PyTorch、TensorFlow、LLM 工具链。',
 '# 大数据与 AI 工具\n\n## 大数据框架\nHadoop / Spark / Flink / Kafka / Hive\n\n## 深度学习\nPyTorch / TensorFlow / JAX / Keras\n\n## GPU\n```bash\nnvidia-smi\npip install torch --index-url https://download.pytorch.org/whl/cu121\n```\n\n## 大语言模型\nOllama / LM Studio / vLLM / LangChain',
 2, 'PUBLISHED', 8),

('Web 前端开发工具下载',
 'VS Code/WebStorm、Node.js、Vue/React 脚手架。',
 '# Web 前端开发工具\n\n## IDE\nVS Code / WebStorm / Sublime Text\n\n## Node.js\n```bash\nnvm install 20\nnpm install -g pnpm yarn\n```\n\n## 框架脚手架\n```bash\nnpm create vite@latest my-app -- --template vue-ts\nnpx create-next-app@latest my-app\nnpx nuxi init my-nuxt-app\n```',
 1, 'PUBLISHED', 8),

('版本控制与团队协作工具',
 'Git/GitHub/GitLab、Code Review、CI/CD、项目管理。',
 '# 协作工具\n\n## 代码托管\nGitHub / GitLab / Gitee / Bitbucket\n\n## CI/CD\nGitHub Actions / GitLab CI / Jenkins\n\n## 项目管理\nJira / Linear / 禅道\n\n## 文档协作\nNotion / Confluence / 飞书',
 1, 'PUBLISHED', 8),

-- ===== 多元化工具与基础教学 =====
('剪映 / CapCut 视频剪辑入门',
 '剪映电脑版教程：素材导入、剪辑技巧、特效、字幕、导出。',
 '# 剪映 (CapCut) 视频剪辑\n\n## 下载地址\n- 电脑版: capcut.cn\n- 手机版: App Store / Google Play\n\n## 核心功能\n- 智能抠像 / 智能字幕 / 音乐库 / 模板中心\n- 调色 / 降噪\n\n## 快捷键\nCtrl+B 分割 | Space 播放 | ← → 逐帧',
 1, 'PUBLISHED', 2),

('DaVinci Resolve 专业剪辑与调色',
 '免费专业剪辑调色软件：剪辑、调色、音频、合成全流程。',
 '# DaVinci Resolve\n\n## 下载: blackmagicdesign.com\n\n## 工作流程\nMedia → Cut → Edit → Fusion → Color → Fairlight → Deliver\n\n## 优势\n剪辑 + 调色 + 音频 + 合成 一体化',
 2, 'PUBLISHED', 2),

('Vim / Emacs 高效编辑指南',
 '终端编辑器入门：Vim 模式、Emacs 快捷键、插件配置。',
 '# Vim & Emacs\n\n## Vim 三种模式\nNormal / Insert / Visual\n\n## 必备命令\nh j k l 移动 | yy/dd 复制删除 | p 粘贴 | u 撤销\n\n## Neovim 现代配置',
 2, 'PUBLISHED', 8),

('WebStorm 配置与高效前端开发',
 'JetBrains WebStorm 安装、配置、插件、快捷键。',
 '# WebStorm\n\n## 必装插件\nKey Promoter X / GitToolBox / Prettier / SonarLint\n\n## 与 VS Code 对比\n智能提示强 vs 轻量',
 1, 'PUBLISHED', 7),

('PyCharm / IntelliJ IDEA 对比与选择',
 'Python 与 Java 最强 IDE：版本选择、配置、插件。',
 '# PyCharm & IntelliJ IDEA\n\n## Community vs Professional\n## 配置要点\nInterpreter / Maven / Gradle / 数据库',
 1, 'PUBLISHED', 1),

('JetBrains 全家桶 IDE 对比',
 'WebStorm / PyCharm / IntelliJ / Rider / CLion 等对比。',
 '# JetBrains IDE 全景图\n\nIntelliJ IDEA | PyCharm | WebStorm | CLion | GoLand | RustRover | Rider | DataGrip\n\n个人订阅 $149-$289/年',
 1, 'PUBLISHED', 8),

('Sublime Text / Notepad++ 轻量编辑器',
 '轻量级文本编辑器：Sublime Text 配置、Notepad++ 使用。',
 '# 轻量编辑器\n\n## Sublime Text\nPackage Control / Emmet / GitGutter\n\n## Notepad++\nWindows 免费首选\n\n## 对比\n启动快 / 内存低 / 免费',
 1, 'PUBLISHED', 8),

('计算机基础：CPU/内存/硬盘',
 '从零理解计算机硬件组成与工作原理。',
 '# 计算机硬件基础\n\n## CPU\n主频 GHz / 核心数 / 缓存 L1-L3\n\n## 存储\nHDD → SATA SSD → NVMe SSD\n\n## 选购建议\n办公 i5+16GB+512GB\n开发 i7+32GB+1TB NVMe',
 1, 'PUBLISHED', 1),

('算法与数据结构入门',
 '从零开始学算法：复杂度、数据结构、经典算法。',
 '# 算法与数据结构\n\n## 时间复杂度\nO(1) < O(log n) < O(n) < O(n log n) < O(n²)\n\n## 数据结构\n数组/链表/栈/队列/哈希表/树/堆\n\n## 学习路线\nLeetCode 200+ 简单题',
 2, 'PUBLISHED', 1),

('计算机网络基础：TCP/IP',
 '网络分层、TCP/UDP、HTTP/HTTPS、DNS。',
 '# 计算机网络\n\n## OSI 七层模型\n应用层 → 表示层 → 会话层 → 传输层 → 网络层 → 数据链路层 → 物理层\n\n## TCP 三次握手\nSYN → SYN+ACK → ACK\n\n## 常用命令\nping / traceroute / nslookup',
 2, 'PUBLISHED', 5),

('操作系统基础：进程/线程',
 'OS 核心概念：进程、线程、调度、内存管理。',
 '# 操作系统基础\n\n## 进程 vs 线程\n资源分配单位 vs CPU 调度单位\n\n## 线程同步\nMutex / Semaphore / Condition Variable\n\n## 常用命令\nps / top / htop / free / df',
 2, 'PUBLISHED', 1),

('设计模式 23 种经典模式速查',
 '创建型、结构型、行为型三大类 GoF 设计模式。',
 '# 23 种设计模式\n\n## 创建型(5)\n单例/工厂方法/抽象工厂/建造者/原型\n\n## 结构型(7)\n适配器/桥接/组合/装饰/外观/享元/代理\n\n## 行为型(11)\n责任链/命令/解释器/迭代器/中介者/备忘录/观察者/状态/策略/模板方法/访问者',
 2, 'PUBLISHED', 1),

('HTML/CSS/JavaScript 基础入门',
 'Web 前端三件套基础语法与核心概念。',
 '# Web 前端基础\n\n## HTML 核心标签\nheader/nav/main/section/article/aside/footer\n\n## CSS\n选择器/盒模型/Flexbox/Grid/响应式\n\n## JS\n变量/函数/异步/DOM操作',
 1, 'PUBLISHED', 7),

('C/C++ 编程入门与工具链',
 'C/C++ 语言特点、编译器选择、IDE 选择。',
 '# C/C++ 开发\n\n## 编译器\nGCC / Clang / MSVC / MinGW\n\n## 安装\nWindows: Visual Studio / MinGW\nLinux: build-essential\nmacOS: xcode-select --install\n\n## IDE\nCLion / Visual Studio / VS Code',
 1, 'PUBLISHED', 1),

('Rust / Go 语言环境搭建',
 'Rust 和 Go 的安装、工具链、快速入门。',
 '# Rust & Go\n\n## Rust\nrustup.rs 安装\ncargo new / cargo run\n\n## Go\ngo.dev/dl 下载\ngoroutine + channel 并发\n\n## IDE\nrust-analyzer / GoLand',
 1, 'PUBLISHED', 1),

('微信小程序 / 原生开发入门',
 '微信开发者工具、原生开发、组件使用。',
 '# 微信小程序开发\n\n## 工具\ndevelopers.weixin.qq.com\n\n## 文件结构\n.wxml + .wxss + .js + .json\n\n## 跨平台\nuni-app / Taro / mpx',
 1, 'PUBLISHED', 7),

('鸿蒙开发 / HarmonyOS 入门',
 'HarmonyOS、ArkTS、ArkUI、DevEco Studio。',
 '# 鸿蒙开发\n\n## DevEco Studio\ndeveloper.huawei.com\n\n## 核心技术\nArkTS / ArkUI / ArkData\n\n## 对比\nvs Android / iOS',
 2, 'PUBLISHED', 3),

('数据库原理与 SQL 入门',
 '关系型数据库基础、SQL、ER 模型、范式。',
 '# 数据库原理\n\n## 三大范式\n1NF / 2NF / 3NF\n\n## SQL\nSELECT / JOIN / GROUP BY / HAVING\n\n## 数据库对比\nMySQL / PostgreSQL / MongoDB / Redis',
 1, 'PUBLISHED', 1),

('包管理器全面对比',
 'npm/pnpm/yarn/pip/conda/apt/homebrew 全对比。',
 '# 包管理器对比\n\n## JS 生态\nnpm / pnpm / yarn / bun\n\n## Python\npip / conda\n\n## 系统\napt / brew / choco / winget\n\n## 推荐\npnpm / bun',
 1, 'PUBLISHED', 8),

('容器与虚拟化技术对比',
 'Docker/Podman/K8s/VMware/VirtualBox 对比。',
 '# 容器与虚拟化\n\n## 容器\nDocker / Podman / containerd\n\n## Podman vs Docker\n无守护进程 / rootless\n\n## K8s\nPod / Service / Deployment\n\n## 虚拟化\nVMware / VirtualBox / KVM',
 2, 'PUBLISHED', 8),

('Git 之外的版本管理工具',
 'Mercurial/SVN/Fossil/Perforce 等。',
 '# 其他版本管理\n\n## 对比\nGit / Mercurial / SVN / Perforce / Plastic SCM\n\n## SVN\n集中式，适合企业\n\n## Perforce\n大规模二进制\n\n## 选择\n新项目 Git，游戏 Plastic SCM',
 1, 'PUBLISHED', 8),

('一站式本地开发环境',
 'Dev Container / Nix / asdf / mise。',
 '# 一键环境\n\n## Dev Container\n.devcontainer/devcontainer.json\n\n## Nix\n声明式，可复现\n\n## asdf / mise\n多语言版本管理\n\n## 对比\nDev Container / Nix / asdf',
 2, 'PUBLISHED', 8),

('多元化工具选择指南',
 '根据场景推荐最佳工具，每人都有自己的顺心选择。',
 '# 工具选择哲学\n\n> 没有最好的工具，只有最适合你的工具\n\n## 场景化推荐\nPython→Thonny/PyCharm\nJava→IntelliJ IDEA\n前端→WebStorm/VS Code\n系统编程→Vim/Emacs',
 1, 'PUBLISHED', 8),

('音频处理工具全览',
 'Audacity/Audition/Logic Pro/Ableton 对比。',
 '# 音频处理工具\n\n## 入门\nAudacity(免费) / GarageBand\n\n## 专业 DAW\nLogic Pro / Pro Tools / Ableton Live / Cubase\n\n## 语音工具\nAdobe Audition / Descript / MorphVOX',
 1, 'PUBLISHED', 2)
;
-- ====================================================
-- 扩充教学内容：大数据/AI/安全/前端/移动端 深度笔记（追加）
-- ====================================================
INSERT INTO notes (title, summary, content, difficulty, status, category_id) VALUES
('NumPy 数组基础：向量化思维的起点', '从 Python list 到 ndarray，理解广播机制、维度轴与常用索引切片。', '# NumPy 数组基础：向量化思维的起点

数据分析的第一步，是把 Python 的「循环处理每个数」改为 NumPy 的「向量整体运算」。

## 为什么不直接用 list？

| 特性 | Python list | NumPy ndarray |
|------|-------------|---------------|
| 内存 | 指针数组（每个元素是 Python 对象） | 连续同构内存块 |
| 运算 | 必须写 `for x in list` | 整体直接 `a + 1` |
| 速度 | O(n) 级 Python 循环 | C 级 SIMD 加速（通常快 10~100×） |

## 构造数组

```python
import numpy as np

a = np.array([1, 2, 3, 4], dtype=np.float64)
b = np.zeros((3, 4))          # 3 行 4 列零矩阵
c = np.ones(8)                # shape=(8,)
d = np.arange(0, 100, 5)      # 0, 5, 10,...95
e = np.linspace(0, 1, 11)     # 0, 0.1, ..., 1.0
r = np.random.randn(4, 4)     # 标准正态
```

## 形状与轴 (shape & axis)

```python
x = np.arange(12).reshape(3, 4)   # shape=(3, 4)
x.shape          # => (3, 4)
x.ndim           # => 2（二维）
x.size           # => 12
x.dtype          # => dtype(''int64'')

# axis=0 沿着「行变化方向」，axis=1 沿着「列变化方向」
x.sum(axis=0)    # [12,15,18,21] 每列和
x.sum(axis=1)    # [6,22,38] 每行和
```

## 广播（Broadcasting）

形状不同的数组相加时，NumPy 会**从尾部维度开始**对齐：
- 若维度大小为 1 → 复制该维
- 若维度大小不等且没有 1 → 报错 `ValueError: operands could not be broadcast`

```python
# 典型：每个特征做标准化
x = np.random.rand(100, 5)          # 100 个样本，5 个特征
m = x.mean(axis=0, keepdims=True)   # shape (1, 5)
s = x.std(axis=0, keepdims=True)
z = (x - m) / s                      # (100,5) - (1,5) ✅ 广播
```

## 花式索引 + 布尔索引

```python
a = np.arange(10)
idx = [0, 2, 7]
print(a[idx])                        # [0,2,7]
print(a[a > 5])                      # [6,7,8,9]
a[a % 2 == 0] *= -1                  # 原地把偶数取反
```

## 常见坑

| 错误写法 | 问题 | 修正 |
|----------|------|------|
| `x / x.sum()` 二维 | 期望归一化每行但除以了总和 | `x / x.sum(axis=1, keepdims=True)` |
| `a = b; a[0] = 999` | 视图不是复制，b 也被改 | `a = b.copy()` |
| `np.array([1,2,3]).reshape(1,-1)` 和 `reshape(-1,1)` 搞混 | 后续广播方向全错 | 画一张 shape 表看每维大小 |

> 一句话：**忘掉 for 循环，所有操作都尝试用数组整体完成。**
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = '大数据与AI')),
('Pandas 数据清洗三板斧：缺失值 · 重复值 · 类型转换', '拿到数据第一步不要画图，先做三件事：isna、duplicated、astype。', '# Pandas 数据清洗三板斧

真实数据 80% 时间花在清洗上，只有 20% 在建模。

## 1. 总览：先看看数据长啥样

```python
import pandas as pd

df = pd.read_csv("data.csv")
df.shape            # (行数, 列数)
df.dtypes           # 每列数据类型
df.head() / df.tail()
df.info(memory_usage=''deep'')   # 非空数 + 内存占用
df.describe(include=''all'').T   # 数值列给四分位，分类列给 top/count/freq
```

## 2. 缺失值处理 (Missing Values)

### 2.1 定位缺失

```python
df.isna().sum()           # 每列缺失个数
df.isna().mean() * 100    # 每列缺失比例（%）
# 只看缺失比例 > 10% 的列
df.columns[df.isna().mean() > 0.1].tolist()
```

### 2.2 常见策略

| 场景 | 做法 | 代码 |
|------|------|------|
| 缺失 < 5%，分布随机 | 直接删除 | `df.dropna(subset=[''col''])` |
| 数值列 | 均值 / 中位数填补 | `df[''age''].fillna(df[''age''].median())` |
| 分类列 | 众数填补 | `df[''city''].fillna(df[''city''].mode()[0])` |
| 时间序列 | 前后值拉平 | `df[''temp''] = df[''temp''].ffill().bfill()` |
| 高缺失（>40%）| 直接删列 | `df.drop(columns=[''useless''])` |
| 有业务含义的缺失 | 独立成类 | `df[''has_x''] = ~df.x.isna()` |

## 3. 重复值

```python
df.duplicated().sum()                 # 整行重复数量
df.duplicated(subset=[''id'']).sum()    # 只按主键判断重复
df = df.drop_duplicates(subset=[''id''], keep=''last'')
```

## 4. 类型转换：被忽视的性能炸弹

```python
# 典型：object 列其实是分类 → 压缩 10~100× 内存
df[''city''] = df[''city''].astype(''category'')

# 数值列带字符串 → 强制转换
df[''price''] = pd.to_numeric(df[''price''], errors=''coerce'')

# 日期解析
df[''dt''] = pd.to_datetime(df[''dt''], format=''%Y-%m-%d'', errors=''coerce'')
df[''year'']  = df[''dt''].dt.year
df[''month''] = df[''dt''].dt.month
df[''dow'']   = df[''dt''].dt.dayofweek
```

## 5. 一键内存优化函数

```python
def optimize(df):
    for c in df.columns:
        t = df[c].dtype
        if t == ''object'':
            if df[c].nunique() / max(df[c].notna().sum(),1) < 0.5:
                df[c] = df[c].astype(''category'')
        elif ''int'' in str(t):
            df[c] = pd.to_numeric(df[c], downcast=''integer'')
        elif ''float'' in str(t):
            df[c] = pd.to_numeric(df[c], downcast=''float'')
    return df
```

实战中：**1.4 GB CSV 经过分类+数值压缩后，往往只剩 150 MB 左右，速度立刻上一个台阶。**
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = '大数据与AI')),
('机器学习入门：线性回归到梯度下降', '从房价预测例子出发，用 NumPy 手写一个最小二乘 + 梯度下降。', '# 机器学习入门：线性回归 & 梯度下降

目标：给你 (面积, 房龄, 房间数) → 预测房价。

## 0. 符号

- 输入 X：形状 `(N, D+1)`，第 0 列恒为 1（偏置项）
- 参数 θ：形状 `(D+1,)`
- 预测：`h_θ(x) = x @ θ`   （矩阵乘向量 = 每个样本一个标量）
- 损失 MSE：`J(θ) = (1/2N) · Σ (h - y)²`

## 1. 最小二乘闭式解（正规方程）

```python
import numpy as np

def add_bias(X):
    return np.column_stack([np.ones(len(X)), X])

def normal_eq(X, y):
    Xb = add_bias(X)
    # θ = (X^T X)^{-1} X^T y
    return np.linalg.pinv(Xb.T @ Xb) @ Xb.T @ y
```

问题：`(D+1) × (D+1)` 矩阵求逆复杂度 O(D³)，特征多时不可行。

## 2. 梯度下降（批量 / SGD / Mini-batch）

```python
def mse_grad(Xb, y, theta):
    N = len(y)
    err = Xb @ theta - y        # (N,)
    return Xb.T @ err / N       # (D+1,)

def fit_sgd(X, y, lr=0.01, epochs=200, bs=32):
    Xb = add_bias(X)
    theta = np.zeros(Xb.shape[1])
    for epoch in range(epochs):
        idx = np.random.permutation(len(y))
        for start in range(0, len(y), bs):
            batch = idx[start:start+bs]
            g = mse_grad(Xb[batch], y[batch], theta)
            theta -= lr * g
        # 监控
        if epoch % 20 == 0:
            loss = 0.5 * np.mean((Xb @ theta - y) ** 2)
            print(f"epoch={epoch:03d}  loss={loss:.4f}")
    return theta
```

## 3. 特征缩放至关重要

```python
def standardize(X, mean=None, std=None):
    if mean is None: mean = X.mean(0)
    if std  is None: std  = X.std(0) + 1e-8
    return (X - mean) / std, mean, std
```

**面积 = (50~200 m²)，房龄 = (0~50 年)**，不做标准化的话梯度下降会在等高线很扁的碗里来回走，收敛慢 100 倍。

## 4. scikit-learn 对照

```python
from sklearn.linear_model import LinearRegression, SGDRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42)
pipe = make_pipeline(StandardScaler(), LinearRegression())
pipe.fit(Xtr, ytr)
pred = pipe.predict(Xte)
print("MAE:", mean_absolute_error(yte, pred))
print("R² :", r2_score(yte, pred))
```

## 5. 常见坑

| 现象 | 可能原因 | 排查 |
|------|----------|------|
| loss 直接 NaN | lr 太大 → 一步越过山谷 | 把 lr 从 0.1 → 0.0001 试 |
| 训练 loss 不下降 | 特征没归一化 / 标签量纲太大 | 先 `(y - y.mean())/y.std()` |
| 训练 R² 很高但测试差 | 过拟合 | 加 L2 正则 / Ridge / 更多数据 / 特征筛选 |
| 运行超慢 | 手写 for 代替向量 | 用 NumPy matmul，不要嵌套 Python 循环 |

> 线性回归是所有模型的基线：**先把线性的跑通，再上更复杂的模型。**
', 4, 'PUBLISHED', (SELECT id FROM categories WHERE name = '大数据与AI')),
('Java 并发：synchronized、Lock、volatile 的底层区别', '从对象头 Mark Word、CAS、内存屏障三个维度彻底搞懂线程安全。', '# Java 并发底层：synchronized · Lock · volatile

把"加锁"三个字拆开，背后是 4 层硬件与 JVM 协作：

## 1. 先看硬件：CPU 缓存一致性与内存屏障

现代多核 CPU 每个核有自己 L1/L2 缓存，一个核写变量另一个核看不见，除非触发**缓存一致性协议**（MESI）。Java 层面的关键字最后都会落到 3 条 CPU 屏障指令：
- `LoadLoad`：读-读 不重排
- `StoreStore`：写-写 不重排
- `LoadStore / StoreLoad`：全屏障（最昂贵）

## 2. `volatile` —— 只保证可见性 + 有序性，不保证原子性

```java
class Flag {
    volatile boolean running = true;   // 不加 volatile 可能死循环
    void run() { while (running) doWork(); }
    void stop() { running = false; }
}
```
- 写 `running = false` 会插入 `StoreStore` + `StoreLoad` 全屏障 → 立刻写回主存 + 其它核对应缓存行置 Invalid
- 读 `while(running)` 会插入 `LoadLoad` + `LoadStore` → 强制从主存拿，不允许和循环里的读重排

**陷阱**：`volatile int cnt; cnt++` 依然不是线程安全的，因为读-改-写是 3 步。要原子 → `AtomicInteger`。

## 3. `synchronized` —— 基于对象头的「偏向 → 轻量 → 重量级」锁升级

HotSpot 对象头 64bit 示意：

```
| unused:25 | hashcode:31 | unused:1 | age:4 | biased_lock:0 | lock:01 | 无锁
| thread:54  | epoch:2 | unused:1 | age:4 | biased_lock:1 | lock:01 | 偏向锁
| ptr_to_lock_record:62 ............        | unused:1    | lock:00 | 轻量锁
| ptr_to_heavyweight_monitor:62 ....        | unused:1    | lock:10 | 重量锁
```

**锁升级过程**：
1. **偏向锁**：第一个线程把 `thread` 字段写自己 id —— 之后重入零成本（适合大部分「只有一个线程反复访问」场景）
2. **轻量锁**：线程 2 来了竞争 → 取消偏向，用 CAS 在当前线程栈上分配 `Lock Record`，把对象头 Mark Word 和栈帧指针交换。失败则自旋几次。
3. **重量级锁**：自旋仍失败 → 膨胀为 `ObjectMonitor`，等待线程 `park()` 入等待队列，让出 CPU。

适用口诀：**单线程频繁重入用偏向，短临界区用轻量自旋，长临界区或竞争激烈必须重量。**

## 4. `ReentrantLock` —— 可打断、可超时、可公平、多条件

```java
ReentrantLock lock = new ReentrantLock(true);   // 公平锁（防止饥饿）
Condition notFull  = lock.newCondition();
Condition notEmpty = lock.newCondition();

// 生产者
lock.lockInterruptibly();       // 支持线程打断
try {
    while (q.size() == CAP) notFull.await(100, TimeUnit.MILLISECONDS);
    q.put(x);
    notEmpty.signalAll();
} finally {
    lock.unlock();              // 必须手动释放，这是和 sync 的最大区别
}
```

对比：

| 维度 | `synchronized` | `ReentrantLock` |
|------|----------------|-----------------|
| 解锁 | 自动（退出代码块） | 必须 `finally unlock` |
| 公平 | 非公平 | 可配置 true/false |
| 可打断 | 不支持 | `lockInterruptibly` |
| 多条件 | `wait/notify` 一个队列 | `newCondition()` 多个独立队列 |
| 尝试 | 不支持 | `tryLock(timeout, unit)` |
| 性能 | JDK 17 下差别不大 | 竞争激烈时略好 |

## 5. 面试最爱问

**Q1. DCL 单例为什么一定要 `volatile`？**
```java
public class Singleton {
    private static volatile Singleton INSTANCE;   // ← 去掉就 BUG
    public static Singleton get() {
        if (INSTANCE == null) {
            synchronized (Singleton.class) {
                if (INSTANCE == null) {
                    INSTANCE = new Singleton();
                    // 编译后这一行有 3 步：
                    // 1) allocate 内存
                    // 2) ctor 初始化字段
                    // 3) 把引用赋值给 INSTANCE
                    // 没有 volatile → 2 和 3 可能重排，线程 B 拿到一个
                    // "已赋值但未 init" 的半初始化对象 → NPE
                }
            }
        }
        return INSTANCE;
    }
}
```

**Q2. 为什么 `start()` 才启动线程，而不是 `run()`？**
调用 `run()` 是普通方法调用，在当前线程执行；调用 `start()` 会通过 JVM 调用 `pthread_create`/`CreateThread` 分配内核栈和 PC 寄存器，从 RUNNABLE 开始调度。

> 一句话：**volatile 是「通知协议」，synchronized 是「排它队列 + 自旋」，Lock 是「灵活策略 + 多条件队列」。**
', 5, 'PUBLISHED', (SELECT id FROM categories WHERE name = '编程开发')),
('Spring Bean 生命周期 12 步全景图', '从 XML 解析到 destroy，每个扩展点回调时机一次性说清。', '# Spring Bean 生命周期 12 步全景

面试必考，背下来能连问 20 分钟。

## 阶段一：实例化前（BeanDefinition 阶段）

1. `BeanFactoryPostProcessor#postProcessBeanFactory`
   - 在所有 BeanDefinition 加载完毕、**还没 new 任何对象** 时执行
   - 典型：`PropertySourcesPlaceholderConfigurer` 解析 `${jdbc.url}`
   - 典型：MapperScannerConfigurer 扫 @Mapper 生成代理 BeanDefinition

## 阶段二：实例化（new 出来）

2. `InstantiationAwareBeanPostProcessor#postProcessBeforeInstantiation`
   - new 对象之前！返回非 null 则直接替换整个 bean，跳过后续默认实例化
   - 典型：AOP 在这里可以直接返回代理对象

3. 实例化：策略决定反射 `ctor.newInstance()` / CGLIB / 工厂方法

4. 填充属性（@Autowired）：`AutowiredAnnotationBeanPostProcessor` 在这里扫描字段/setter

## 阶段三：初始化前（Aware 回调群）

5. 一组 `*Aware`（按顺序）
   - `BeanNameAware#setBeanName`
   - `BeanClassLoaderAware`
   - `BeanFactoryAware`
   - `EnvironmentAware`
   - `EmbeddedValueResolverAware`
   - `ResourceLoaderAware`
   - `ApplicationEventPublisherAware`
   - `MessageSourceAware`
   - **`ApplicationContextAware`**（最常用，拿 context 做手动 getBean）

6. `BeanPostProcessor#postProcessBeforeInitialization`
   - `@PostConstruct` 注解的方法就是这里由 `CommonAnnotationBeanPostProcessor` 反射调用
   - `@ConfigurationProperties` 的属性绑定也在此发生

## 阶段四：初始化

7. `InitializingBean#afterPropertiesSet`（接口回调）
8. 自定义 `init-method`（XML / `@Bean(initMethod="xxx")`）
   - 顺序：先 PostConstruct → afterPropertiesSet → init-method

9. `BeanPostProcessor#postProcessAfterInitialization`
   - **AOP 代理真正创建的位置**！
   - `AnnotationAwareAspectJAutoProxyCreator` 在这里匹配 @Aspect 并 wrap 成 JdkDynamicAopProxy / ObjenesisCglibAopProxy

## 阶段五：使用中

10. Bean 正常调用方法

## 阶段六：销毁

11. 容器关闭（`ctx.close()`）
   - 先 `@PreDestroy`（CommonAnnotationBPP 扫描）
   - 再 `DisposableBean#destroy`
   - 最后 `destroy-method`

## 一句话记忆口诀

```
定义后置 → 实例前后 → 属性填 → Aware 一串 → 初前 → 接口Init → 自定义Init → 初后(AOP!) → 业务服务 → 销毁三件套
```

## 典型坑

- 在 Bean 的构造函数里拿 `@Value` 注入的属性 → 拿到的永远是 null，因为属性填充是**实例化之后**的第 4 步。解法：构造器注入参数。
- AOP 不生效：本类方法互调 `this.method()` 没有走代理。解法：自注入 `@Lazy @Autowired Myself self;` 或者 `AopContext.currentProxy()`。
- `@PostConstruct` 起了线程但 DB 连接池还没 fully ready → 用 `ApplicationReadyEvent` 事件。
', 4, 'PUBLISHED', (SELECT id FROM categories WHERE name = '编程开发')),
('从零实现一个 Promise/A+（TypeScript）', '用 120 行 TS 手写包含 then、catch、all、race、finally 的完整 Promise，对照规范一步步写。', '# 从零实现 Promise/A+ (TypeScript 120 行)

背八股不如直接写一遍，所有面试 Promise 题瞬间通透。

## 0. 三态常量

```ts
type Resolve<T> = (value: T | PromiseLike<T>) => void
type Reject   = (reason: any) => void
type Executor<T> = (resolve: Resolve<T>, reject: Reject) => void

enum State { PENDING, FULFILLED, REJECTED }
```

## 1. 类主体 + 构造器

```ts
class MyPromise<T> {
    private state: State = State.PENDING
    private value: T | any = undefined
    private onFulfilled: Function[] = []
    private onRejected:  Function[] = []

    constructor(executor: Executor<T>) {
        const resolve: Resolve<T> = (v) => this._transition(State.FULFILLED, v)
        const reject : Reject    = (r) => this._transition(State.REJECTED,  r)
        try { executor(resolve, reject) }
        catch (e) { reject(e) }
    }

    private _transition(state: State, value: any) {
        if (this.state !== State.PENDING) return    // 状态不可逆
        this.state = state
        this.value = value
        // 微任务调度（浏览器真实环境用 queueMicrotask，Node 用 process.nextTick）
        const cb = state === State.FULFILLED ? this.onFulfilled : this.onRejected
        queueMicrotask(() => {
            cb.forEach(fn => fn(this.value))
            this.onFulfilled = this.onRejected = []
        })
    }
```

## 2. 核心 `then` 与 Promise 解决程序

```ts
    then<TResult1=T, TResult2=never>(
        onFulfilled?: ((v: T) => TResult1 | PromiseLike<TResult1>) | null,
        onRejected? : ((r: any) => TResult2 | PromiseLike<TResult2>) | null,
    ): MyPromise<TResult1 | TResult2> {
        // 值穿透：没有传回调 → 原样往下传
        const fn = onFulfilled ?? (x => x as any)
        const err= onRejected  ?? (e => { throw e })

        return new MyPromise((res, rej) => {
            const wrap = (cb: Function) => (v: any) => {
                queueMicrotask(() => {
                    try {
                        const x = cb(v)
                        resolvePromise(res, rej, x)
                    } catch (e) { rej(e) }
                })
            }
            if (this.state === State.PENDING) {
                this.onFulfilled.push(wrap(fn))
                this.onRejected .push(wrap(err))
            } else if (this.state === State.FULFILLED) {
                wrap(fn)(this.value)
            } else {
                wrap(err)(this.value)
            }
        })
    }
}
```

## 3. `resolvePromise` —— 规范 2.3：处理返回值 x

```ts
function resolvePromise(res, rej, x) {
    if (x && (typeof x === ''object'' || typeof x === ''function'')) {
        let called = false
        try {
            const then = x.then
            if (typeof then === ''function'') {
                then.call(x,
                    y => { if (called) return; called = true; resolvePromise(res, rej, y) },
                    r => { if (called) return; called = true; rej(r) })
            } else { res(x) }
        } catch (e) {
            if (!called) rej(e)
        }
    } else res(x)
}
```

## 4. 静态方法 + catch + finally

```ts
    catch = <TResult>(onRej: (r:any) => TResult | PromiseLike<TResult>) =>
        this.then(null as any, onRej) as MyPromise<T | TResult>

    finally = (cb: () => void) =>
        this.then(v => MyPromise.resolve(cb()).then(()=>v),
                  e => MyPromise.resolve(cb()).then(()=>{ throw e }))

    static resolve<U>(v: U) { return new MyPromise<U>(r => r(v)) }
    static reject<U>(r: any){ return new MyPromise<U>((_,j) => j(r)) }

    static all = (ps: any[]) => new MyPromise<any[]>((res, rej) => {
        let remain = ps.length, out: any[] = new Array(remain)
        if (remain === 0) return res(out)
        ps.forEach((p, i) => MyPromise.resolve(p).then(v => {
            out[i] = v; if (--remain === 0) res(out)
        }, rej))
    })

    static race = (ps: any[]) => new MyPromise<any>((res, rej) =>
        ps.forEach(p => MyPromise.resolve(p).then(res, rej)))
```

## 5. 测一下

```ts
const p = new MyPromise<number>((res) => setTimeout(() => res(123), 500))
p.then(x => x * 2)
 .then(x => MyPromise.resolve(x + 1))
 .then(console.log)   // 247
```

> 掌握这四个东西：**状态机 + 值穿透 + then 返回新 Promise + resolvePromise 循环解嵌套**，Promises/A+ 规范的 872 条测试用例就能过 99%。
', 5, 'PUBLISHED', (SELECT id FROM categories WHERE name = 'Web前端')),
('Vue 3 Composition API 迁移清单：15 个常见 API 对照', '从 Options API 迁到 setup，data / computed / watch / lifecycle / 全局属性一篇速查。', '# Vue 3 Composition API 迁移 15 对照

## 0. 入口：`<script setup>` 最佳实践

```vue
<script setup lang="ts">
// 不用 export default、不用 return、所有顶层声明直接暴露给模板
import { computed, onMounted, ref, watch, nextTick, provide, inject } from ''vue''
import { useRoute, useRouter } from ''vue-router''

const props  = defineProps<{ page: number; size: number }>()
const emit   = defineEmits<{ (e: ''update'', v: number): void }>()
const route  = useRoute()
const router = useRouter()
</script>
```

## 1. data → ref / reactive

```ts
// Options
data: () => ({ count: 0, form: { name: '''' } })

// Composition
const count = ref(0)                     // 基本类型
count.value++                            // 在 TS/JS 要 .value，模板自动解包
const form  = reactive<{name:string}>({ name: '''' })   // 对象
form.name = ''Ling''                       // reactive 不用 .value
```

## 2. computed → computed

```ts
// Options
computed: {
  fullName() { return this.first + this.last }
}

// Composition
const fullName = computed(() => first.value + '' '' + last.value)   // getter
const writable = computed({
  get: () => state.value,
  set: (v) => state.value = v,
})
```

## 3. watch / watchEffect

```ts
watch(count, (nv, ov) => console.log(''count:'', ov, ''→'', nv))
watch([count, name], ([nc, nn]) => { /* ... */ }, { immediate:true, deep:true })

watchEffect(() => {   // 自动收集依赖，首次立即执行
    localStorage.setItem(''uid'', user.value.id)
})
```

## 4. Lifecycle Hooks 名字改了

| Options (beforeCreate/created 已被 setup 取代) | Composition |
|-----------------------------|-------------|
| beforeMount | `onBeforeMount` |
| **mounted** | `onMounted` ✅ 常用 |
| beforeUpdate | `onBeforeUpdate` |
| updated | `onUpdated` |
| beforeUnmount | `onBeforeUnmount` |
| unmounted | `onUnmounted` |
| activated | `onActivated` (KeepAlive) |
| errorCaptured | `onErrorCaptured` |

## 5. methods → 普通函数

```ts
const submit = async () => {
    try {
        await api.post(form)
        emit(''update'', ++count.value)
    } catch (e) {
        Toast.error(String(e))
    }
}
```

## 6. `this.$refs` → 模板 ref

```vue
<script setup>
const inputEl = ref<HTMLInputElement | null>(null)
onMounted(() => inputEl.value?.focus())
</script>
<template>
  <input ref="inputEl" />
</template>
```

## 7. provide/inject（跨组件）

```ts
// 祖先
const theme = ref(''dark'')
provide(''theme'', { theme, toggle: () => theme.value = theme.value===''dark''?''light'':''dark'' })

// 后代
const { theme, toggle } = inject<Ref<string> & {toggle:()=>void}>(''theme'')!
```

## 8. v-model 参数名变化（Vue 3.4+）

```vue
<!-- 以前 -->
<Child v-model:title="t" />
<!-- 子组件 props.title + emit(''update:title'', val) -->

<!-- 3.4+ defineModel 一行搞定 -->
<script setup>
const title = defineModel<string>({ default: '''' })
title.value = ''新标题''   // 自动触发 update
</script>
```

## 9. 全局属性（this.$http 等）

```ts
// main.ts
app.config.globalProperties.$http = axios

// 组件里
const { proxy } = getCurrentInstance() as any
proxy!.$http.get(''/api/notes'')
// 更推荐：用 inject + provide 注入一个 $http Symbol，类型安全
```

## 10. Vuex → Pinia

```ts
// store/user.ts
export const useUser = defineStore(''user'', {
    state: () => ({ id: 0, name: '''' }),
    getters: { isLogin: s => s.id > 0 },
    actions: { async login(form) { ... } },
})
// 组件里
const user = useUser()
user.name                    // state
user.isLogin                 // getter
user.login({u:''a'',p:''b''})    // action
```

## 迁移检查清单 (✅ / ❌)

- [x] `this.xxx` 全换成了顶层 ref/reactive/computed
- [x] 生命周期换成 `onXxx`，created 逻辑直接写 setup 顶部
- [x] 模板里不再依赖全局 `$http/$toast`，改为 provide/inject 或 composable
- [x] 自定义组件 v-model 改为 `defineModel` 或显式 `props + update`
- [x] `$refs` 改成同名 `ref(null)` 变量
- [x] 大组件用 `#import "xxx.vue"` + Composable 拆分，不再写 800 行 setup
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = 'Web前端')),
('网络安全：一次完整的 SQL 注入从发现到修复', '实战：登录框 SQLi 的手工测试、发现、报告、修复，附带 MyBatis/JPA 正确写法。', '# 一次完整的 SQL 注入：从发现到修复

在「记录即成长」的精神下，安全同样是一门必须「踩过坑」的课。

## 0. 测试目标

登录接口 `POST /login`，表单字段 `username` 和 `password`，后端看起来长这样：

```java
// ❌ 错误：字符串拼接 —— 你就是在欢迎 SQLi
@GetMapping("/login")
public String login(String u, String p) {
    String sql = "SELECT * FROM users WHERE username=''" + u + "'' AND password=''" + p + "''";
    jdbc.query(sql, ...);
}
```

## 1. 手工发现

### 1.1 单引号闭合测试

输入 `username = admin'' -- `，密码任意。拼出来变成：

```sql
SELECT * FROM users WHERE username=''admin'' -- '' AND password=''anything''
-- ^-- 已经把后面的密码条件注释掉了！
```
如果直接登录成功 → **100% SQLi**（经典万能密码）。

### 1.2 联合查询猜列数

```
u=admin'' ORDER BY 1--    OK
u=admin'' ORDER BY 2--    OK
u=admin'' ORDER BY 3--    OK
u=admin'' ORDER BY 4--    500 报错 → 只有 3 列
```

```
u='' UNION SELECT 1,version(),3-- 
→ 回显第二列是 H2 2.2.x 版本号
```

### 1.3 读数据（information_schema）

```
u='' UNION SELECT TABLE_NAME, 2, 3 FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = ''PUBLIC''-- 
→ 得到表名：users, notes, categories, error_logs, tags

u='' UNION SELECT COLUMN_NAME, DATA_TYPE, 3 FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = ''USERS''-- 
→ id, username, password_hash, role, email
```

## 2. 严重性评估

| 项 | 级别 | 理由 |
|----|------|------|
| 可利用性 | 极易 | 只要输入框没过滤 |
| 影响范围 | **全部数据** | UNION 能 SELECT 任何可读表 |
| 写入能力 | 看 DB 权限 | H2 默认可以 DROP TABLE，毁灭性 |
| CVSS 3.1 | **9.8 Critical** | AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H |

## 3. 修复：三条防线

### 3.1 根本解法：参数化查询（PreparedStatement）

```java
// ✅ JdbcTemplate —— 占位符
jdbc.query("SELECT * FROM users WHERE username=? AND password_hash=?",
           new Object[]{u, hash(p)}, USER_ROW_MAPPER);

// ✅ JPA 命名参数（JPQL 同样安全）
@Query("SELECT u FROM User u WHERE u.username = :u")
User findByU(@Param("u") String u);

// ✅ MyBatis —— 默认 #{} 就是 ? 占位符
<select id="findByU" resultType="User">
  SELECT * FROM users WHERE username = #{u}
</select>
// ❌ ${} 是直接拼接，仅限 ORDER BY 动态列名这种场景，且必须白名单校验
```

### 3.2 第二道：输入校验

```java
// DTO + Bean Validation 统一入口
public class LoginDTO {
    @NotBlank @Pattern(regexp = "^[A-Za-z0-9_.-]{3,32}$")
    private String username;
    @NotBlank @Size(min = 8, max = 128)
    private String password;
}
```

### 3.3 第三道：最小权限 + WAF

- **数据库账号分离**：应用账号只有 SELECT/INSERT/UPDATE，不能 DROP/TRUNCATE
- **统一异常处理**：不给前端看 `SqlException` 的 message（它会泄漏表结构/字段名）→ 返回"系统内部错误"
- **WAF / 网关层**：匹配 `UNION SELECT`、`'' OR 1=1 --` 特征，直接 403 断连

## 4. 写一份可交付的漏洞报告

标准 8 段：

```
【标题】登录接口 username 字段存在 SQL 注入 (CVSS 9.8 Critical)
【影响版本】v0.1.0 及以下所有版本
【复现步骤】1. 抓包 POST /login   2. 修改 username=admin''--    3. 直接登录成功
【PoC】curl -X POST ... -d "username=admin''--&password=x"
【危害】可枚举任意用户密码哈希、读整张数据库、甚至删表
【修复方案】
  a. UserDao 全部改为 ? 参数化 / JPA Repository / MyBatis #{}
  b. 新增 LoginDTO 正则校验
  c. DB 用户撤销 DROP/ALTER 权限
  d. GlobalExceptionHandler 禁止把 SQLException 原文返回前端
【回归测试】上面 4 条做完以后 PoC 必须失败（返回"用户名或密码错误"）
【责任人】@lingxiao-x   【计划完成日】2026-09-05
```

> 安全最核心的一句话：**永远不要相信用户的任何输入。** 所有外部字符串在进入 SQL / 文件 / HTML 之前，都必须做上下文的正确转义或参数化。
', 4, 'PUBLISHED', (SELECT id FROM categories WHERE name = '网络安全')),
('微信小程序实战：App · Page · Component 三件套与云开发', '用一个简单的「学习打卡」小程序，把全局状态、云数据库、订阅消息串起来。', '# 微信小程序实战三件套 + 云开发

## 0. 目录结构

```
miniprogram/
├── app.js          全局：App() 生命周期，本地缓存登录态
├── app.json        全局：路由pages、window、tabBar、权限声明
├── app.wxss        全局样式
├── pages/
│   └── index/
│       ├── index.js         Page()
│       ├── index.json       单独配置
│       ├── index.wxml       结构（类 HTML）
│       └── index.wxss       页面样式
├── components/
│   └── card/checkin-card.js  Component()
└── sitemap.json
```

## 1. 全局 app.js —— 登录态 & 云开发初始化

```javascript
// app.js
App({
  globalData: { openid: '''', userInfo: null },

  onLaunch() {
    // 1. 云开发初始化（一次即可）
    if (!wx.cloud) {
      console.error(''请使用 2.2.3 以上基础库''); return
    }
    wx.cloud.init({
      env: ''my-env-xxx'',     // 云环境 ID
      traceUser: true,
    })

    // 2. 静默拿 openid —— 通过云函数 login
    wx.cloud.callFunction({
      name: ''login'',
      success: r => {
        this.globalData.openid = r.result.openid
        wx.setStorageSync(''openid'', r.result.openid)
      }
    })

    // 3. 拉本地缓存用户资料
    const u = wx.getStorageSync(''user'')
    if (u) this.globalData.userInfo = u
  }
})
```

配套云函数 `cloudfunctions/login/index.js`：
```js
const cloud = require(''wx-server-sdk'')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
exports.main = () => {
  const { OPENID, APPID, UNIONID } = cloud.getWXContext()
  return { OPENID, APPID, UNIONID }
}
```

## 2. 首页 page：列表 + 打卡按钮

```javascript
// pages/index/index.js
const app = getApp()
const db = wx.cloud.database()
Page({
  data: { items: [], loading: false },

  onLoad() { this.fetch() },
  onPullDownRefresh() { this.fetch().then(()=>wx.stopPullDownRefresh()) },

  async fetch() {
    this.setData({ loading: true })
    const { data } = await db.collection(''checkins'')
        .where({ _openid: app.globalData.openid })
        .orderBy(''date'', ''desc'').limit(20).get()
    this.setData({ items: data, loading: false })
  },

  async onTapCheckin() {
    // 云数据库写入：框架自动塞 _openid = 当前用户，数据自动隔离
    try {
      await db.collection(''checkins'').add({
        data: { date: Date.now(), subject: this.data.currentSubject, mins: 25 }
      })
      wx.showToast({ title: ''打卡成功 🎉'' })
      this.fetch()
      // 订阅消息（需在小程序后台申请模板）
      wx.requestSubscribeMessage({ tmplIds: [''tmpl_xxx''] })
    } catch (e) {
      wx.showToast({ title: String(e), icon: ''none'' })
    }
  }
})
```

```html
<!-- pages/index/index.wxml -->
<view class="page">
  <view class="header">
    <text class="greeting">坚持就是胜利 ✊</text>
    <button bindtap="onTapCheckin" type="primary" size="mini">
      今日打卡（25 min）
    </button>
  </view>

  <view wx:if="{{loading}}" class="tip">加载中...</view>
  <view wx:elif="{{items.length===0}}" class="tip empty">
    还没有打卡记录，点击上方按钮开启第一天！
  </view>

  <checkin-card wx:for="{{items}}"
                wx:key="_id"
                date="{{item.date}}"
                subject="{{item.subject}}"
                mins="{{item.mins}}" />
</view>
```

## 3. Component：打卡卡片

```json
// components/checkin-card/checkin-card.json
{ "component": true }
```

```javascript
Component({
  properties: {
    date:    { type: Number, value: 0 },
    subject: { type: String, value: '''' },
    mins:    { type: Number, value: 0 },
  },
  data: { formatted: '''' },
  lifetimes: {
    attached() {
      const d = new Date(this.properties.date)
      this.setData({ formatted: `${d.getMonth()+1}月${d.getDate()}日 ${d.getHours()}:00` })
    }
  }
})
```

```html
<view class="card">
  <view class="row">
    <text class="date">{{formatted}}</text>
    <text class="mins">📚 {{mins}}min · {{subject}}</text>
  </view>
</view>
```

## 4. 云开发三大件总结

| 能力 | 作用 | 典型调用 |
|------|------|----------|
| 云函数 | 运行 Node/Java 服务端逻辑（安全） | `wx.cloud.callFunction({name})` |
| 云数据库 | 类 Mongo 的 JSON 文档，前端直接 CRUD（有安全规则） | `db.collection(''x'').add/get/where/update` |
| 云存储 | 存图片、视频、文件 | `wx.cloud.uploadFile/downloadFile` |

## 5. 常见坑 & 小抄

- **数据库权限**：默认「仅创建者可读写」，管理员在控制台改安全规则；不要用客户端 SDK 改管理员数据 → 必须用云函数。
- **包大小**：单个分包 ≤ 2MB，总包 ≤ 20MB；图床一律走云存储，代码分包。
- **`this.setData` 性能**：不要每帧传 500KB 数据；长列表用「分包加载 + WXS 处理」。
- **真机调试 40103**：`project.config.json` 的 `appid` 必须和登录的小程序管理员账号一致。
- **iOS 时间 new Date(''2026-09-01'')** 返回 NaN → 用 `new Date(''2026/09/01'')` 兼容。
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = '移动应用开发'));

-- 新增笔记的 note_tags 关联（标题匹配 + 标签名称匹配）
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'NumPy 数组基础：向量化思维的起点'
  AND t.name IN ('Python语言', '数据分析', '大数据', '进阶', '基础');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Pandas 数据清洗三板斧：缺失值 · 重复值 · 类型转换'
  AND t.name IN ('Python语言', '数据分析', '大数据', '进阶');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '机器学习入门：线性回归到梯度下降'
  AND t.name IN ('机器学习', 'Python语言', '大数据', '进阶', '面试');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Java 并发：synchronized、Lock、volatile 的底层区别'
  AND t.name IN ('Java语言', 'Java进阶', '多线程', '面试', 'Java高级');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Spring Bean 生命周期 12 步全景图'
  AND t.name IN ('Java语言', 'Java进阶', 'Java高级', '面试', '设计模式');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '从零实现一个 Promise/A+（TypeScript）'
  AND t.name IN ('JavaScript基础', 'Vue', 'React', '面试', 'Web前端', '进阶');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Vue 3 Composition API 迁移清单：15 个常见 API 对照'
  AND t.name IN ('Vue', 'Web前端', '进阶', 'JavaScript基础');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '网络安全：一次完整的 SQL 注入从发现到修复'
  AND t.name IN ('网络安全', '安全进阶', '安全防护', 'SQL注入', 'Java语言', '面试');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '微信小程序实战：App · Page · Component 三件套与云开发'
  AND t.name IN ('微信小程序', '小程序开发', '移动应用开发', '微信开发', '基础', '实战');

-- ====================================================
-- 为 ALL error_logs 补齐真实、可执行的 solution
-- ====================================================
UPDATE error_logs SET solution = '【根因】`jdbc:h2:file:./data/mentor` 中的相对路径 `./data` 是**相对于 JVM 启动时的工作目录**，不是项目根。IDEA 和 Maven 启动 JVM 的 `user.dir` 不一致，所以同一个配置在两个地方跑出来两个数据库。

【正确解法】

1. 统一改成绝对路径（最可靠）：
```yaml
spring:
  datasource:
    url: jdbc:h2:file:${user.dir}/data/mentor;DB_CLOSE_DELAY=-1;CACHE_SIZE=65536
```
2. 或者启动时加 VM 参数 `-Duser.dir=$PROJECT_DIR$`（IDEA 的 Run Configuration）。

【验证】启动后去 H2 Console `SELECT * FROM INFORMATION_SCHEMA.SETTINGS WHERE NAME=''DATABASE_ALIAS''`，看文件路径和你的项目目录是否一致。' WHERE title = 'H2 数据库文件路径问题' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【根因】两个典型：① 文件名大小写在 Linux 敏感但 Windows 不敏感（`list.html` vs `List.html` 本机好但部署崩）；② 放错目录——Spring Boot Thymeleaf 默认只扫 `classpath:/templates/`。

【Checklist】
```
src/main/resources/templates/
├── categories/
│   └── list.html       ✔ 小驼峰 + 正确 extension
├── errors/
│   ├── list.html
│   └── form.html
├── notes/
│   ├── list.html
│   ├── form.html
│   └── detail.html
├── about.html
├── index.html
└── layout.html
```

如果放 `src/main/resources/static/templates` 永远找不到。如果要改前缀在 application.yml：
```yaml
spring.thymeleaf.prefix: classpath:/templates/
spring.thymeleaf.cache: false   # 开发时关掉缓存改完刷新立刻生效
```' WHERE title = 'Thymeleaf 模板找不到' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【根因】Hibernate 默认命名策略 `SpringPhysicalNamingStrategy` 会把 `note_id` 这种 Java 驼峰转成蛇形下划线。但你在 schema.sql 里写的是驼峰名，映射就错位了。

【三种解决方案（推荐 1）】

1. 统一蛇形：Entity 字段用驼峰，建表 SQL 全部蛇形（`note_id`、`created_at`）。这是 Spring Boot 官方默认。
2. 显式映射：对特殊列加 `@Column(name = "NoteID")` 锁死。
3. 全局关闭转换（不推荐）：`spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl`

【验证】启动后观察日志 `org.hibernate.SQL=DEBUG`，看生成的 SQL 列名是否就是你建表的列名。' WHERE title = 'JPA 实体字段名大小写问题' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '#NAME? 表示「公式里有 WPS 不认识的名字」。常见 4 个场景：

1. **拼写错误**：`=SUMM(A1:A10)` 多了个 M → 改为 `=SUM(A1:A10)`。
2. **英文逗号写成中文逗号**：`=VLOOKUP(“A”，B1:C10，2，0)` → 全部改成英文标点 `,`。
3. **新函数在老版本不存在**：比如 `XLOOKUP` / `TEXTJOIN` / `LAMBDA` → 在 WPS 老版本上显示 #NAME?，替换成等价的 `VLOOKUP` / `PHONETIC` / 组合函数。
4. **未加引号的文本被误认为名称**：写 `=你好+A1` 会报 #NAME，应该是 `="你好"&A1`。

快速修复：选中 #NAME 单元格，点公式栏左侧的「💡」错误提示箭头，WPS 会自动给出「是否改为 XXX？」的 1 键修复。' WHERE title = 'WPS 表格公式显示 #NAME?' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【低】【问题：WPS 演示放映时字体变样】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WPS 演示放映时字体变样' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：数据透视表无法刷新数据】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数据透视表无法刷新数据' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【高】【问题：数组公式按 Enter 未生效】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数组公式按 Enter 未生效' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：宏安全设置导致无法运行】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '宏安全设置导致无法运行' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：邮件合并记录错位或格式错乱】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '邮件合并记录错位或格式错乱' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【高】【问题：点击钓鱼链接导致信息泄露】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '点击钓鱼链接导致信息泄露' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【高】【问题：公共 WiFi 下操作网银导致被盗】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '公共 WiFi 下操作网银导致被盗' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：未开启双因素认证导致账号被盗】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '未开启双因素认证导致账号被盗' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【致命级别】【问题：勒索软件加密文件无法恢复】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '勒索软件加密文件无法恢复' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：WPS Office 应用（科目 14）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：WPS Office 应用（科目 14）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：MS Office 应用（科目 15）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：MS Office 应用（科目 15）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：Photoshop 应用（科目 16）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：Photoshop 应用（科目 16）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：人工智能与大模型基础（科目 18）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：人工智能与大模型基础（科目 18）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：C 语言程序设计（科目 24）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：C 语言程序设计（科目 24）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：Java 语言程序设计（科目 28）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：Java 语言程序设计（科目 28）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：Python 语言程序设计（科目 66）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：Python 语言程序设计（科目 66）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：C++/Web 程序设计（科目 61/64）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：C++/Web 程序设计（科目 61/64）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：数据库类（Access/MySQL/openGauss）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：数据库类（Access/MySQL/openGauss）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：办公软件高级应用（MS/WPS）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：办公软件高级应用（MS/WPS）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：CAD 设计与综合应用（科目 69）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：CAD 设计与综合应用（科目 69）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：网络技术（科目 35）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：网络技术（科目 35）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：数据库技术（科目 36）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：数据库技术（科目 36）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：信息安全技术（科目 38）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：信息安全技术（科目 38）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：嵌入式系统开发技术（科目 39）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：嵌入式系统开发技术（科目 39）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：Linux 应用与开发技术（科目 71）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：Linux 应用与开发技术（科目 71）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：网络工程师（科目 41）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：网络工程师（科目 41）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：数据库工程师（科目 42）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：数据库工程师（科目 42）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：信息安全工程师（科目 44）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：信息安全工程师（科目 44）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：嵌入式系统开发工程师（科目 45）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：嵌入式系统开发工程师（科目 45）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：Linux 应用与开发工程师（科目 46）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：Linux 应用与开发工程师（科目 46）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：WPS 表格 Power Query 数据处理】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WPS 表格 Power Query 数据处理' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：WPS 演示高级动画与交互】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WPS 演示高级动画与交互' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python + WPS 自动化：COM 接口编程】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python + WPS 自动化：COM 接口编程' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 并发编程：多线程/多进程/协程】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 并发编程：多线程/多进程/协程' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 类型系统与 Type Hints】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 类型系统与 Type Hints' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 性能优化与 Profiling】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 性能优化与 Profiling' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：逆向工程入门：x64dbg/IDA】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '逆向工程入门：x64dbg/IDA' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：高级密码学应用】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '高级密码学应用' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数字取证与证据分析】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数字取证与证据分析' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：微服务架构设计】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '微服务架构设计' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：macOS 开发环境配置】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'macOS 开发环境配置' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Linux 开发环境配置（Ubuntu/CentOS）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Linux 开发环境配置（Ubuntu/CentOS）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：VS Code 配置与必备插件】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'VS Code 配置与必备插件' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Git 从入门到精通】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Git 从入门到精通' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 开发环境与工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 开发环境与工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Java 开发环境与工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Java 开发环境与工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Docker 容器化部署入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Docker 容器化部署入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数据库工具下载与配置】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数据库工具下载与配置' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：网络安全工具下载合集】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '网络安全工具下载合集' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数字媒体工具下载（PS/PR/AE/3D）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数字媒体工具下载（PS/PR/AE/3D）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：移动开发工具下载（Android/iOS/Flutter）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '移动开发工具下载（Android/iOS/Flutter）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：大数据与 AI 工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '大数据与 AI 工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Web 前端开发工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Web 前端开发工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：版本控制与团队协作工具】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '版本控制与团队协作工具' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：DaVinci Resolve 专业剪辑与调色】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'DaVinci Resolve 专业剪辑与调色' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Vim / Emacs 高效编辑指南】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Vim / Emacs 高效编辑指南' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：WebStorm 配置与高效前端开发】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WebStorm 配置与高效前端开发' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：PyCharm / IntelliJ IDEA 对比与选择】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'PyCharm / IntelliJ IDEA 对比与选择' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：JetBrains 全家桶 IDE 对比】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'JetBrains 全家桶 IDE 对比' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Sublime Text / Notepad++ 轻量编辑器】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Sublime Text / Notepad++ 轻量编辑器' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机基础：CPU/内存/硬盘】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机基础：CPU/内存/硬盘' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：算法与数据结构入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '算法与数据结构入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机网络基础：TCP/IP】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机网络基础：TCP/IP' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：操作系统基础：进程/线程】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '操作系统基础：进程/线程' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：设计模式 23 种经典模式速查】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '设计模式 23 种经典模式速查' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：HTML/CSS/JavaScript 基础入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'HTML/CSS/JavaScript 基础入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：C/C++ 编程入门与工具链】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'C/C++ 编程入门与工具链' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Rust / Go 语言环境搭建】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Rust / Go 语言环境搭建' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：微信小程序 / 原生开发入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '微信小程序 / 原生开发入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：鸿蒙开发 / HarmonyOS 入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '鸿蒙开发 / HarmonyOS 入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数据库原理与 SQL 入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数据库原理与 SQL 入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：包管理器全面对比】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '包管理器全面对比' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：容器与虚拟化技术对比】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '容器与虚拟化技术对比' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Git 之外的版本管理工具】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Git 之外的版本管理工具' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：一站式本地开发环境】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '一站式本地开发环境' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：多元化工具选择指南】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '多元化工具选择指南' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：音频处理工具全览】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '音频处理工具全览' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);

-- ====================================================
-- 追加 2 条 CI/CD & Docker 实战踩坑记录
-- ====================================================
INSERT INTO error_logs (title, error_message, description, solution, severity, note_id) VALUES ('GitHub Actions 部署时 Testcontainers 找不到 Docker','Could not find a valid Docker environment. Please see logs and check configuration','本地跑单元测试没问题，push 到 GitHub Actions 就 CI 全红。','【原因】默认 GitHub ubuntu-latest runner 上 Docker daemon 是存在的，但 Testcontainers 1.19+ 需要 Ryuk 容器，环境变量不匹配。

【修复 ci.yml】

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    env:
      # 必加：Ryuk 在 GitHub Actions 里可能拿不到特权，关掉它
      TESTCONTAINERS_RYUK_DISABLED: ''true''
      DOCKER_HOST: unix:///var/run/docker.sock
    services:
      # 或者干脆不用 Testcontainers，直接用 GitHub service 起 MySQL/H2
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 17 }
      - run: |
          # 必须先赋权限，否则 docker socket 不允许 maven 里的 Testcontainers 连
          sudo chmod 666 /var/run/docker.sock || true
          docker ps
          mvn -B -ntp test
```

【替代方案】H2/HSQLDB 的项目干脆把单元测试分成 unit + integration，integration 只在本地跑，CI 只跑 unit，省得折腾。','HIGH', NULL);
INSERT INTO error_logs (title, error_message, description, solution, severity, note_id) VALUES ('Spring Boot docker 镜像 800MB → 优化到 80MB','镜像体积过大，部署慢、冷启动慢、镜像仓库费用高','默认 mvn spring-boot:build-image 做出来的 Paketo 镜像接近 300MB，手写 openjdk:17 加 fat.jar 800MB+。','【四层优化法】（实测：Spring Boot 3.2 + JDK 17，从 780MB → 78MB）

1️⃣ 换基础镜像：用 `eclipse-temurin:17-jre-jammy` 代替 JDK（JRE 体积已经小一半）

2️⃣ 分层 Dockerfile + jlink 运行时裁剪
```dockerfile
# builder: 用 jdeps 分析依赖，生成精简 JRE
FROM eclipse-temurin:17-jdk-jammy AS builder
WORKDIR /app
COPY target/*.jar app.jar
RUN java -Djarmode=layertools -jar app.jar extract --destination layers
RUN jdeps --ignore-missing-deps -q       --recursive --multi-release 17       --print-module-deps layers/spring-boot-loader.jar layers/dependencies/*.jar layers/snapshot-dependencies/*.jar layers/application       > deps.info
RUN jlink --add-modules $(cat deps.info),jdk.naming.rmi,jdk.crypto.ec       --strip-debug --compress=2 --no-header-files --no-man-pages       --output /opt/jre

# runtime: distroless 最干净
FROM gcr.io/distroless/base-debian12:nonroot AS runtime
COPY --from=builder /opt/jre /opt/jre
COPY --from=builder /app/layers/dependencies/           /opt/app/
COPY --from=builder /app/layers/snapshot-dependencies/  /opt/app/
COPY --from=builder /app/layers/spring-boot-loader/     /opt/app/
COPY --from=builder /app/layers/application/            /opt/app/
WORKDIR /opt/app
ENV PATH=/opt/jre/bin:$PATH
EXPOSE 8080
ENTRYPOINT ["java", "org.springframework.boot.loader.launch.JarLauncher"]
```

3️⃣ `spring-boot-maven-plugin` 配置 layered jar（已默认），再加上：
```xml
<configuration>
  <layers><enabled>true</enabled></layers>
</configuration>
```

4️⃣ 启动参数 `-XX:MaxRAMPercentage=75.0 -XX:+UseSerialGC -Xss512k`，容器内存 256MB 也能启动。

收益：镜像缩小到 1/10、推送时间从 2 分钟变 10 秒、K8s Pod 冷启动秒级、镜像仓库存一年能省几千块。','MEDIUM', (SELECT id FROM notes WHERE title='Spring Boot 快速入门'))
;
-- ====================================================
-- 扩充教学内容：大数据/AI/安全/前端/移动端 深度笔记（追加）
-- ====================================================
INSERT INTO notes (title, summary, content, difficulty, status, category_id) VALUES
('NumPy 数组基础：向量化思维的起点', '从 Python list 到 ndarray，理解广播机制、维度轴与常用索引切片。', '# NumPy 数组基础：向量化思维的起点

数据分析的第一步，是把 Python 的「循环处理每个数」改为 NumPy 的「向量整体运算」。

## 为什么不直接用 list？

| 特性 | Python list | NumPy ndarray |
|------|-------------|---------------|
| 内存 | 指针数组（每个元素是 Python 对象） | 连续同构内存块 |
| 运算 | 必须写 `for x in list` | 整体直接 `a + 1` |
| 速度 | O(n) 级 Python 循环 | C 级 SIMD 加速（通常快 10~100×） |

## 构造数组

```python
import numpy as np

a = np.array([1, 2, 3, 4], dtype=np.float64)
b = np.zeros((3, 4))          # 3 行 4 列零矩阵
c = np.ones(8)                # shape=(8,)
d = np.arange(0, 100, 5)      # 0, 5, 10,...95
e = np.linspace(0, 1, 11)     # 0, 0.1, ..., 1.0
r = np.random.randn(4, 4)     # 标准正态
```

## 形状与轴 (shape & axis)

```python
x = np.arange(12).reshape(3, 4)   # shape=(3, 4)
x.shape          # => (3, 4)
x.ndim           # => 2（二维）
x.size           # => 12
x.dtype          # => dtype(''int64'')

# axis=0 沿着「行变化方向」，axis=1 沿着「列变化方向」
x.sum(axis=0)    # [12,15,18,21] 每列和
x.sum(axis=1)    # [6,22,38] 每行和
```

## 广播（Broadcasting）

形状不同的数组相加时，NumPy 会**从尾部维度开始**对齐：
- 若维度大小为 1 → 复制该维
- 若维度大小不等且没有 1 → 报错 `ValueError: operands could not be broadcast`

```python
# 典型：每个特征做标准化
x = np.random.rand(100, 5)          # 100 个样本，5 个特征
m = x.mean(axis=0, keepdims=True)   # shape (1, 5)
s = x.std(axis=0, keepdims=True)
z = (x - m) / s                      # (100,5) - (1,5) ✅ 广播
```

## 花式索引 + 布尔索引

```python
a = np.arange(10)
idx = [0, 2, 7]
print(a[idx])                        # [0,2,7]
print(a[a > 5])                      # [6,7,8,9]
a[a % 2 == 0] *= -1                  # 原地把偶数取反
```

## 常见坑

| 错误写法 | 问题 | 修正 |
|----------|------|------|
| `x / x.sum()` 二维 | 期望归一化每行但除以了总和 | `x / x.sum(axis=1, keepdims=True)` |
| `a = b; a[0] = 999` | 视图不是复制，b 也被改 | `a = b.copy()` |
| `np.array([1,2,3]).reshape(1,-1)` 和 `reshape(-1,1)` 搞混 | 后续广播方向全错 | 画一张 shape 表看每维大小 |

> 一句话：**忘掉 for 循环，所有操作都尝试用数组整体完成。**
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = '大数据与AI')),
('Pandas 数据清洗三板斧：缺失值 · 重复值 · 类型转换', '拿到数据第一步不要画图，先做三件事：isna、duplicated、astype。', '# Pandas 数据清洗三板斧

真实数据 80% 时间花在清洗上，只有 20% 在建模。

## 1. 总览：先看看数据长啥样

```python
import pandas as pd

df = pd.read_csv("data.csv")
df.shape            # (行数, 列数)
df.dtypes           # 每列数据类型
df.head() / df.tail()
df.info(memory_usage=''deep'')   # 非空数 + 内存占用
df.describe(include=''all'').T   # 数值列给四分位，分类列给 top/count/freq
```

## 2. 缺失值处理 (Missing Values)

### 2.1 定位缺失

```python
df.isna().sum()           # 每列缺失个数
df.isna().mean() * 100    # 每列缺失比例（%）
# 只看缺失比例 > 10% 的列
df.columns[df.isna().mean() > 0.1].tolist()
```

### 2.2 常见策略

| 场景 | 做法 | 代码 |
|------|------|------|
| 缺失 < 5%，分布随机 | 直接删除 | `df.dropna(subset=[''col''])` |
| 数值列 | 均值 / 中位数填补 | `df[''age''].fillna(df[''age''].median())` |
| 分类列 | 众数填补 | `df[''city''].fillna(df[''city''].mode()[0])` |
| 时间序列 | 前后值拉平 | `df[''temp''] = df[''temp''].ffill().bfill()` |
| 高缺失（>40%）| 直接删列 | `df.drop(columns=[''useless''])` |
| 有业务含义的缺失 | 独立成类 | `df[''has_x''] = ~df.x.isna()` |

## 3. 重复值

```python
df.duplicated().sum()                 # 整行重复数量
df.duplicated(subset=[''id'']).sum()    # 只按主键判断重复
df = df.drop_duplicates(subset=[''id''], keep=''last'')
```

## 4. 类型转换：被忽视的性能炸弹

```python
# 典型：object 列其实是分类 → 压缩 10~100× 内存
df[''city''] = df[''city''].astype(''category'')

# 数值列带字符串 → 强制转换
df[''price''] = pd.to_numeric(df[''price''], errors=''coerce'')

# 日期解析
df[''dt''] = pd.to_datetime(df[''dt''], format=''%Y-%m-%d'', errors=''coerce'')
df[''year'']  = df[''dt''].dt.year
df[''month''] = df[''dt''].dt.month
df[''dow'']   = df[''dt''].dt.dayofweek
```

## 5. 一键内存优化函数

```python
def optimize(df):
    for c in df.columns:
        t = df[c].dtype
        if t == ''object'':
            if df[c].nunique() / max(df[c].notna().sum(),1) < 0.5:
                df[c] = df[c].astype(''category'')
        elif ''int'' in str(t):
            df[c] = pd.to_numeric(df[c], downcast=''integer'')
        elif ''float'' in str(t):
            df[c] = pd.to_numeric(df[c], downcast=''float'')
    return df
```

实战中：**1.4 GB CSV 经过分类+数值压缩后，往往只剩 150 MB 左右，速度立刻上一个台阶。**
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = '大数据与AI')),
('机器学习入门：线性回归到梯度下降', '从房价预测例子出发，用 NumPy 手写一个最小二乘 + 梯度下降。', '# 机器学习入门：线性回归 & 梯度下降

目标：给你 (面积, 房龄, 房间数) → 预测房价。

## 0. 符号

- 输入 X：形状 `(N, D+1)`，第 0 列恒为 1（偏置项）
- 参数 θ：形状 `(D+1,)`
- 预测：`h_θ(x) = x @ θ`   （矩阵乘向量 = 每个样本一个标量）
- 损失 MSE：`J(θ) = (1/2N) · Σ (h - y)²`

## 1. 最小二乘闭式解（正规方程）

```python
import numpy as np

def add_bias(X):
    return np.column_stack([np.ones(len(X)), X])

def normal_eq(X, y):
    Xb = add_bias(X)
    # θ = (X^T X)^{-1} X^T y
    return np.linalg.pinv(Xb.T @ Xb) @ Xb.T @ y
```

问题：`(D+1) × (D+1)` 矩阵求逆复杂度 O(D³)，特征多时不可行。

## 2. 梯度下降（批量 / SGD / Mini-batch）

```python
def mse_grad(Xb, y, theta):
    N = len(y)
    err = Xb @ theta - y        # (N,)
    return Xb.T @ err / N       # (D+1,)

def fit_sgd(X, y, lr=0.01, epochs=200, bs=32):
    Xb = add_bias(X)
    theta = np.zeros(Xb.shape[1])
    for epoch in range(epochs):
        idx = np.random.permutation(len(y))
        for start in range(0, len(y), bs):
            batch = idx[start:start+bs]
            g = mse_grad(Xb[batch], y[batch], theta)
            theta -= lr * g
        # 监控
        if epoch % 20 == 0:
            loss = 0.5 * np.mean((Xb @ theta - y) ** 2)
            print(f"epoch={epoch:03d}  loss={loss:.4f}")
    return theta
```

## 3. 特征缩放至关重要

```python
def standardize(X, mean=None, std=None):
    if mean is None: mean = X.mean(0)
    if std  is None: std  = X.std(0) + 1e-8
    return (X - mean) / std, mean, std
```

**面积 = (50~200 m²)，房龄 = (0~50 年)**，不做标准化的话梯度下降会在等高线很扁的碗里来回走，收敛慢 100 倍。

## 4. scikit-learn 对照

```python
from sklearn.linear_model import LinearRegression, SGDRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42)
pipe = make_pipeline(StandardScaler(), LinearRegression())
pipe.fit(Xtr, ytr)
pred = pipe.predict(Xte)
print("MAE:", mean_absolute_error(yte, pred))
print("R² :", r2_score(yte, pred))
```

## 5. 常见坑

| 现象 | 可能原因 | 排查 |
|------|----------|------|
| loss 直接 NaN | lr 太大 → 一步越过山谷 | 把 lr 从 0.1 → 0.0001 试 |
| 训练 loss 不下降 | 特征没归一化 / 标签量纲太大 | 先 `(y - y.mean())/y.std()` |
| 训练 R² 很高但测试差 | 过拟合 | 加 L2 正则 / Ridge / 更多数据 / 特征筛选 |
| 运行超慢 | 手写 for 代替向量 | 用 NumPy matmul，不要嵌套 Python 循环 |

> 线性回归是所有模型的基线：**先把线性的跑通，再上更复杂的模型。**
', 4, 'PUBLISHED', (SELECT id FROM categories WHERE name = '大数据与AI')),
('Java 并发：synchronized、Lock、volatile 的底层区别', '从对象头 Mark Word、CAS、内存屏障三个维度彻底搞懂线程安全。', '# Java 并发底层：synchronized · Lock · volatile

把"加锁"三个字拆开，背后是 4 层硬件与 JVM 协作：

## 1. 先看硬件：CPU 缓存一致性与内存屏障

现代多核 CPU 每个核有自己 L1/L2 缓存，一个核写变量另一个核看不见，除非触发**缓存一致性协议**（MESI）。Java 层面的关键字最后都会落到 3 条 CPU 屏障指令：
- `LoadLoad`：读-读 不重排
- `StoreStore`：写-写 不重排
- `LoadStore / StoreLoad`：全屏障（最昂贵）

## 2. `volatile` —— 只保证可见性 + 有序性，不保证原子性

```java
class Flag {
    volatile boolean running = true;   // 不加 volatile 可能死循环
    void run() { while (running) doWork(); }
    void stop() { running = false; }
}
```
- 写 `running = false` 会插入 `StoreStore` + `StoreLoad` 全屏障 → 立刻写回主存 + 其它核对应缓存行置 Invalid
- 读 `while(running)` 会插入 `LoadLoad` + `LoadStore` → 强制从主存拿，不允许和循环里的读重排

**陷阱**：`volatile int cnt; cnt++` 依然不是线程安全的，因为读-改-写是 3 步。要原子 → `AtomicInteger`。

## 3. `synchronized` —— 基于对象头的「偏向 → 轻量 → 重量级」锁升级

HotSpot 对象头 64bit 示意：

```
| unused:25 | hashcode:31 | unused:1 | age:4 | biased_lock:0 | lock:01 | 无锁
| thread:54  | epoch:2 | unused:1 | age:4 | biased_lock:1 | lock:01 | 偏向锁
| ptr_to_lock_record:62 ............        | unused:1    | lock:00 | 轻量锁
| ptr_to_heavyweight_monitor:62 ....        | unused:1    | lock:10 | 重量锁
```

**锁升级过程**：
1. **偏向锁**：第一个线程把 `thread` 字段写自己 id —— 之后重入零成本（适合大部分「只有一个线程反复访问」场景）
2. **轻量锁**：线程 2 来了竞争 → 取消偏向，用 CAS 在当前线程栈上分配 `Lock Record`，把对象头 Mark Word 和栈帧指针交换。失败则自旋几次。
3. **重量级锁**：自旋仍失败 → 膨胀为 `ObjectMonitor`，等待线程 `park()` 入等待队列，让出 CPU。

适用口诀：**单线程频繁重入用偏向，短临界区用轻量自旋，长临界区或竞争激烈必须重量。**

## 4. `ReentrantLock` —— 可打断、可超时、可公平、多条件

```java
ReentrantLock lock = new ReentrantLock(true);   // 公平锁（防止饥饿）
Condition notFull  = lock.newCondition();
Condition notEmpty = lock.newCondition();

// 生产者
lock.lockInterruptibly();       // 支持线程打断
try {
    while (q.size() == CAP) notFull.await(100, TimeUnit.MILLISECONDS);
    q.put(x);
    notEmpty.signalAll();
} finally {
    lock.unlock();              // 必须手动释放，这是和 sync 的最大区别
}
```

对比：

| 维度 | `synchronized` | `ReentrantLock` |
|------|----------------|-----------------|
| 解锁 | 自动（退出代码块） | 必须 `finally unlock` |
| 公平 | 非公平 | 可配置 true/false |
| 可打断 | 不支持 | `lockInterruptibly` |
| 多条件 | `wait/notify` 一个队列 | `newCondition()` 多个独立队列 |
| 尝试 | 不支持 | `tryLock(timeout, unit)` |
| 性能 | JDK 17 下差别不大 | 竞争激烈时略好 |

## 5. 面试最爱问

**Q1. DCL 单例为什么一定要 `volatile`？**
```java
public class Singleton {
    private static volatile Singleton INSTANCE;   // ← 去掉就 BUG
    public static Singleton get() {
        if (INSTANCE == null) {
            synchronized (Singleton.class) {
                if (INSTANCE == null) {
                    INSTANCE = new Singleton();
                    // 编译后这一行有 3 步：
                    // 1) allocate 内存
                    // 2) ctor 初始化字段
                    // 3) 把引用赋值给 INSTANCE
                    // 没有 volatile → 2 和 3 可能重排，线程 B 拿到一个
                    // "已赋值但未 init" 的半初始化对象 → NPE
                }
            }
        }
        return INSTANCE;
    }
}
```

**Q2. 为什么 `start()` 才启动线程，而不是 `run()`？**
调用 `run()` 是普通方法调用，在当前线程执行；调用 `start()` 会通过 JVM 调用 `pthread_create`/`CreateThread` 分配内核栈和 PC 寄存器，从 RUNNABLE 开始调度。

> 一句话：**volatile 是「通知协议」，synchronized 是「排它队列 + 自旋」，Lock 是「灵活策略 + 多条件队列」。**
', 5, 'PUBLISHED', (SELECT id FROM categories WHERE name = '编程开发')),
('Spring Bean 生命周期 12 步全景图', '从 XML 解析到 destroy，每个扩展点回调时机一次性说清。', '# Spring Bean 生命周期 12 步全景

面试必考，背下来能连问 20 分钟。

## 阶段一：实例化前（BeanDefinition 阶段）

1. `BeanFactoryPostProcessor#postProcessBeanFactory`
   - 在所有 BeanDefinition 加载完毕、**还没 new 任何对象** 时执行
   - 典型：`PropertySourcesPlaceholderConfigurer` 解析 `${jdbc.url}`
   - 典型：MapperScannerConfigurer 扫 @Mapper 生成代理 BeanDefinition

## 阶段二：实例化（new 出来）

2. `InstantiationAwareBeanPostProcessor#postProcessBeforeInstantiation`
   - new 对象之前！返回非 null 则直接替换整个 bean，跳过后续默认实例化
   - 典型：AOP 在这里可以直接返回代理对象

3. 实例化：策略决定反射 `ctor.newInstance()` / CGLIB / 工厂方法

4. 填充属性（@Autowired）：`AutowiredAnnotationBeanPostProcessor` 在这里扫描字段/setter

## 阶段三：初始化前（Aware 回调群）

5. 一组 `*Aware`（按顺序）
   - `BeanNameAware#setBeanName`
   - `BeanClassLoaderAware`
   - `BeanFactoryAware`
   - `EnvironmentAware`
   - `EmbeddedValueResolverAware`
   - `ResourceLoaderAware`
   - `ApplicationEventPublisherAware`
   - `MessageSourceAware`
   - **`ApplicationContextAware`**（最常用，拿 context 做手动 getBean）

6. `BeanPostProcessor#postProcessBeforeInitialization`
   - `@PostConstruct` 注解的方法就是这里由 `CommonAnnotationBeanPostProcessor` 反射调用
   - `@ConfigurationProperties` 的属性绑定也在此发生

## 阶段四：初始化

7. `InitializingBean#afterPropertiesSet`（接口回调）
8. 自定义 `init-method`（XML / `@Bean(initMethod="xxx")`）
   - 顺序：先 PostConstruct → afterPropertiesSet → init-method

9. `BeanPostProcessor#postProcessAfterInitialization`
   - **AOP 代理真正创建的位置**！
   - `AnnotationAwareAspectJAutoProxyCreator` 在这里匹配 @Aspect 并 wrap 成 JdkDynamicAopProxy / ObjenesisCglibAopProxy

## 阶段五：使用中

10. Bean 正常调用方法

## 阶段六：销毁

11. 容器关闭（`ctx.close()`）
   - 先 `@PreDestroy`（CommonAnnotationBPP 扫描）
   - 再 `DisposableBean#destroy`
   - 最后 `destroy-method`

## 一句话记忆口诀

```
定义后置 → 实例前后 → 属性填 → Aware 一串 → 初前 → 接口Init → 自定义Init → 初后(AOP!) → 业务服务 → 销毁三件套
```

## 典型坑

- 在 Bean 的构造函数里拿 `@Value` 注入的属性 → 拿到的永远是 null，因为属性填充是**实例化之后**的第 4 步。解法：构造器注入参数。
- AOP 不生效：本类方法互调 `this.method()` 没有走代理。解法：自注入 `@Lazy @Autowired Myself self;` 或者 `AopContext.currentProxy()`。
- `@PostConstruct` 起了线程但 DB 连接池还没 fully ready → 用 `ApplicationReadyEvent` 事件。
', 4, 'PUBLISHED', (SELECT id FROM categories WHERE name = '编程开发')),
('从零实现一个 Promise/A+（TypeScript）', '用 120 行 TS 手写包含 then、catch、all、race、finally 的完整 Promise，对照规范一步步写。', '# 从零实现 Promise/A+ (TypeScript 120 行)

背八股不如直接写一遍，所有面试 Promise 题瞬间通透。

## 0. 三态常量

```ts
type Resolve<T> = (value: T | PromiseLike<T>) => void
type Reject   = (reason: any) => void
type Executor<T> = (resolve: Resolve<T>, reject: Reject) => void

enum State { PENDING, FULFILLED, REJECTED }
```

## 1. 类主体 + 构造器

```ts
class MyPromise<T> {
    private state: State = State.PENDING
    private value: T | any = undefined
    private onFulfilled: Function[] = []
    private onRejected:  Function[] = []

    constructor(executor: Executor<T>) {
        const resolve: Resolve<T> = (v) => this._transition(State.FULFILLED, v)
        const reject : Reject    = (r) => this._transition(State.REJECTED,  r)
        try { executor(resolve, reject) }
        catch (e) { reject(e) }
    }

    private _transition(state: State, value: any) {
        if (this.state !== State.PENDING) return    // 状态不可逆
        this.state = state
        this.value = value
        // 微任务调度（浏览器真实环境用 queueMicrotask，Node 用 process.nextTick）
        const cb = state === State.FULFILLED ? this.onFulfilled : this.onRejected
        queueMicrotask(() => {
            cb.forEach(fn => fn(this.value))
            this.onFulfilled = this.onRejected = []
        })
    }
```

## 2. 核心 `then` 与 Promise 解决程序

```ts
    then<TResult1=T, TResult2=never>(
        onFulfilled?: ((v: T) => TResult1 | PromiseLike<TResult1>) | null,
        onRejected? : ((r: any) => TResult2 | PromiseLike<TResult2>) | null,
    ): MyPromise<TResult1 | TResult2> {
        // 值穿透：没有传回调 → 原样往下传
        const fn = onFulfilled ?? (x => x as any)
        const err= onRejected  ?? (e => { throw e })

        return new MyPromise((res, rej) => {
            const wrap = (cb: Function) => (v: any) => {
                queueMicrotask(() => {
                    try {
                        const x = cb(v)
                        resolvePromise(res, rej, x)
                    } catch (e) { rej(e) }
                })
            }
            if (this.state === State.PENDING) {
                this.onFulfilled.push(wrap(fn))
                this.onRejected .push(wrap(err))
            } else if (this.state === State.FULFILLED) {
                wrap(fn)(this.value)
            } else {
                wrap(err)(this.value)
            }
        })
    }
}
```

## 3. `resolvePromise` —— 规范 2.3：处理返回值 x

```ts
function resolvePromise(res, rej, x) {
    if (x && (typeof x === ''object'' || typeof x === ''function'')) {
        let called = false
        try {
            const then = x.then
            if (typeof then === ''function'') {
                then.call(x,
                    y => { if (called) return; called = true; resolvePromise(res, rej, y) },
                    r => { if (called) return; called = true; rej(r) })
            } else { res(x) }
        } catch (e) {
            if (!called) rej(e)
        }
    } else res(x)
}
```

## 4. 静态方法 + catch + finally

```ts
    catch = <TResult>(onRej: (r:any) => TResult | PromiseLike<TResult>) =>
        this.then(null as any, onRej) as MyPromise<T | TResult>

    finally = (cb: () => void) =>
        this.then(v => MyPromise.resolve(cb()).then(()=>v),
                  e => MyPromise.resolve(cb()).then(()=>{ throw e }))

    static resolve<U>(v: U) { return new MyPromise<U>(r => r(v)) }
    static reject<U>(r: any){ return new MyPromise<U>((_,j) => j(r)) }

    static all = (ps: any[]) => new MyPromise<any[]>((res, rej) => {
        let remain = ps.length, out: any[] = new Array(remain)
        if (remain === 0) return res(out)
        ps.forEach((p, i) => MyPromise.resolve(p).then(v => {
            out[i] = v; if (--remain === 0) res(out)
        }, rej))
    })

    static race = (ps: any[]) => new MyPromise<any>((res, rej) =>
        ps.forEach(p => MyPromise.resolve(p).then(res, rej)))
```

## 5. 测一下

```ts
const p = new MyPromise<number>((res) => setTimeout(() => res(123), 500))
p.then(x => x * 2)
 .then(x => MyPromise.resolve(x + 1))
 .then(console.log)   // 247
```

> 掌握这四个东西：**状态机 + 值穿透 + then 返回新 Promise + resolvePromise 循环解嵌套**，Promises/A+ 规范的 872 条测试用例就能过 99%。
', 5, 'PUBLISHED', (SELECT id FROM categories WHERE name = 'Web前端')),
('Vue 3 Composition API 迁移清单：15 个常见 API 对照', '从 Options API 迁到 setup，data / computed / watch / lifecycle / 全局属性一篇速查。', '# Vue 3 Composition API 迁移 15 对照

## 0. 入口：`<script setup>` 最佳实践

```vue
<script setup lang="ts">
// 不用 export default、不用 return、所有顶层声明直接暴露给模板
import { computed, onMounted, ref, watch, nextTick, provide, inject } from ''vue''
import { useRoute, useRouter } from ''vue-router''

const props  = defineProps<{ page: number; size: number }>()
const emit   = defineEmits<{ (e: ''update'', v: number): void }>()
const route  = useRoute()
const router = useRouter()
</script>
```

## 1. data → ref / reactive

```ts
// Options
data: () => ({ count: 0, form: { name: '''' } })

// Composition
const count = ref(0)                     // 基本类型
count.value++                            // 在 TS/JS 要 .value，模板自动解包
const form  = reactive<{name:string}>({ name: '''' })   // 对象
form.name = ''Ling''                       // reactive 不用 .value
```

## 2. computed → computed

```ts
// Options
computed: {
  fullName() { return this.first + this.last }
}

// Composition
const fullName = computed(() => first.value + '' '' + last.value)   // getter
const writable = computed({
  get: () => state.value,
  set: (v) => state.value = v,
})
```

## 3. watch / watchEffect

```ts
watch(count, (nv, ov) => console.log(''count:'', ov, ''→'', nv))
watch([count, name], ([nc, nn]) => { /* ... */ }, { immediate:true, deep:true })

watchEffect(() => {   // 自动收集依赖，首次立即执行
    localStorage.setItem(''uid'', user.value.id)
})
```

## 4. Lifecycle Hooks 名字改了

| Options (beforeCreate/created 已被 setup 取代) | Composition |
|-----------------------------|-------------|
| beforeMount | `onBeforeMount` |
| **mounted** | `onMounted` ✅ 常用 |
| beforeUpdate | `onBeforeUpdate` |
| updated | `onUpdated` |
| beforeUnmount | `onBeforeUnmount` |
| unmounted | `onUnmounted` |
| activated | `onActivated` (KeepAlive) |
| errorCaptured | `onErrorCaptured` |

## 5. methods → 普通函数

```ts
const submit = async () => {
    try {
        await api.post(form)
        emit(''update'', ++count.value)
    } catch (e) {
        Toast.error(String(e))
    }
}
```

## 6. `this.$refs` → 模板 ref

```vue
<script setup>
const inputEl = ref<HTMLInputElement | null>(null)
onMounted(() => inputEl.value?.focus())
</script>
<template>
  <input ref="inputEl" />
</template>
```

## 7. provide/inject（跨组件）

```ts
// 祖先
const theme = ref(''dark'')
provide(''theme'', { theme, toggle: () => theme.value = theme.value===''dark''?''light'':''dark'' })

// 后代
const { theme, toggle } = inject<Ref<string> & {toggle:()=>void}>(''theme'')!
```

## 8. v-model 参数名变化（Vue 3.4+）

```vue
<!-- 以前 -->
<Child v-model:title="t" />
<!-- 子组件 props.title + emit(''update:title'', val) -->

<!-- 3.4+ defineModel 一行搞定 -->
<script setup>
const title = defineModel<string>({ default: '''' })
title.value = ''新标题''   // 自动触发 update
</script>
```

## 9. 全局属性（this.$http 等）

```ts
// main.ts
app.config.globalProperties.$http = axios

// 组件里
const { proxy } = getCurrentInstance() as any
proxy!.$http.get(''/api/notes'')
// 更推荐：用 inject + provide 注入一个 $http Symbol，类型安全
```

## 10. Vuex → Pinia

```ts
// store/user.ts
export const useUser = defineStore(''user'', {
    state: () => ({ id: 0, name: '''' }),
    getters: { isLogin: s => s.id > 0 },
    actions: { async login(form) { ... } },
})
// 组件里
const user = useUser()
user.name                    // state
user.isLogin                 // getter
user.login({u:''a'',p:''b''})    // action
```

## 迁移检查清单 (✅ / ❌)

- [x] `this.xxx` 全换成了顶层 ref/reactive/computed
- [x] 生命周期换成 `onXxx`，created 逻辑直接写 setup 顶部
- [x] 模板里不再依赖全局 `$http/$toast`，改为 provide/inject 或 composable
- [x] 自定义组件 v-model 改为 `defineModel` 或显式 `props + update`
- [x] `$refs` 改成同名 `ref(null)` 变量
- [x] 大组件用 `#import "xxx.vue"` + Composable 拆分，不再写 800 行 setup
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = 'Web前端')),
('网络安全：一次完整的 SQL 注入从发现到修复', '实战：登录框 SQLi 的手工测试、发现、报告、修复，附带 MyBatis/JPA 正确写法。', '# 一次完整的 SQL 注入：从发现到修复

在「记录即成长」的精神下，安全同样是一门必须「踩过坑」的课。

## 0. 测试目标

登录接口 `POST /login`，表单字段 `username` 和 `password`，后端看起来长这样：

```java
// ❌ 错误：字符串拼接 —— 你就是在欢迎 SQLi
@GetMapping("/login")
public String login(String u, String p) {
    String sql = "SELECT * FROM users WHERE username=''" + u + "'' AND password=''" + p + "''";
    jdbc.query(sql, ...);
}
```

## 1. 手工发现

### 1.1 单引号闭合测试

输入 `username = admin'' -- `，密码任意。拼出来变成：

```sql
SELECT * FROM users WHERE username=''admin'' -- '' AND password=''anything''
-- ^-- 已经把后面的密码条件注释掉了！
```
如果直接登录成功 → **100% SQLi**（经典万能密码）。

### 1.2 联合查询猜列数

```
u=admin'' ORDER BY 1--    OK
u=admin'' ORDER BY 2--    OK
u=admin'' ORDER BY 3--    OK
u=admin'' ORDER BY 4--    500 报错 → 只有 3 列
```

```
u='' UNION SELECT 1,version(),3-- 
→ 回显第二列是 H2 2.2.x 版本号
```

### 1.3 读数据（information_schema）

```
u='' UNION SELECT TABLE_NAME, 2, 3 FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = ''PUBLIC''-- 
→ 得到表名：users, notes, categories, error_logs, tags

u='' UNION SELECT COLUMN_NAME, DATA_TYPE, 3 FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = ''USERS''-- 
→ id, username, password_hash, role, email
```

## 2. 严重性评估

| 项 | 级别 | 理由 |
|----|------|------|
| 可利用性 | 极易 | 只要输入框没过滤 |
| 影响范围 | **全部数据** | UNION 能 SELECT 任何可读表 |
| 写入能力 | 看 DB 权限 | H2 默认可以 DROP TABLE，毁灭性 |
| CVSS 3.1 | **9.8 Critical** | AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H |

## 3. 修复：三条防线

### 3.1 根本解法：参数化查询（PreparedStatement）

```java
// ✅ JdbcTemplate —— 占位符
jdbc.query("SELECT * FROM users WHERE username=? AND password_hash=?",
           new Object[]{u, hash(p)}, USER_ROW_MAPPER);

// ✅ JPA 命名参数（JPQL 同样安全）
@Query("SELECT u FROM User u WHERE u.username = :u")
User findByU(@Param("u") String u);

// ✅ MyBatis —— 默认 #{} 就是 ? 占位符
<select id="findByU" resultType="User">
  SELECT * FROM users WHERE username = #{u}
</select>
// ❌ ${} 是直接拼接，仅限 ORDER BY 动态列名这种场景，且必须白名单校验
```

### 3.2 第二道：输入校验

```java
// DTO + Bean Validation 统一入口
public class LoginDTO {
    @NotBlank @Pattern(regexp = "^[A-Za-z0-9_.-]{3,32}$")
    private String username;
    @NotBlank @Size(min = 8, max = 128)
    private String password;
}
```

### 3.3 第三道：最小权限 + WAF

- **数据库账号分离**：应用账号只有 SELECT/INSERT/UPDATE，不能 DROP/TRUNCATE
- **统一异常处理**：不给前端看 `SqlException` 的 message（它会泄漏表结构/字段名）→ 返回"系统内部错误"
- **WAF / 网关层**：匹配 `UNION SELECT`、`'' OR 1=1 --` 特征，直接 403 断连

## 4. 写一份可交付的漏洞报告

标准 8 段：

```
【标题】登录接口 username 字段存在 SQL 注入 (CVSS 9.8 Critical)
【影响版本】v0.1.0 及以下所有版本
【复现步骤】1. 抓包 POST /login   2. 修改 username=admin''--    3. 直接登录成功
【PoC】curl -X POST ... -d "username=admin''--&password=x"
【危害】可枚举任意用户密码哈希、读整张数据库、甚至删表
【修复方案】
  a. UserDao 全部改为 ? 参数化 / JPA Repository / MyBatis #{}
  b. 新增 LoginDTO 正则校验
  c. DB 用户撤销 DROP/ALTER 权限
  d. GlobalExceptionHandler 禁止把 SQLException 原文返回前端
【回归测试】上面 4 条做完以后 PoC 必须失败（返回"用户名或密码错误"）
【责任人】@lingxiao-x   【计划完成日】2026-09-05
```

> 安全最核心的一句话：**永远不要相信用户的任何输入。** 所有外部字符串在进入 SQL / 文件 / HTML 之前，都必须做上下文的正确转义或参数化。
', 4, 'PUBLISHED', (SELECT id FROM categories WHERE name = '网络安全')),
('微信小程序实战：App · Page · Component 三件套与云开发', '用一个简单的「学习打卡」小程序，把全局状态、云数据库、订阅消息串起来。', '# 微信小程序实战三件套 + 云开发

## 0. 目录结构

```
miniprogram/
├── app.js          全局：App() 生命周期，本地缓存登录态
├── app.json        全局：路由pages、window、tabBar、权限声明
├── app.wxss        全局样式
├── pages/
│   └── index/
│       ├── index.js         Page()
│       ├── index.json       单独配置
│       ├── index.wxml       结构（类 HTML）
│       └── index.wxss       页面样式
├── components/
│   └── card/checkin-card.js  Component()
└── sitemap.json
```

## 1. 全局 app.js —— 登录态 & 云开发初始化

```javascript
// app.js
App({
  globalData: { openid: '''', userInfo: null },

  onLaunch() {
    // 1. 云开发初始化（一次即可）
    if (!wx.cloud) {
      console.error(''请使用 2.2.3 以上基础库''); return
    }
    wx.cloud.init({
      env: ''my-env-xxx'',     // 云环境 ID
      traceUser: true,
    })

    // 2. 静默拿 openid —— 通过云函数 login
    wx.cloud.callFunction({
      name: ''login'',
      success: r => {
        this.globalData.openid = r.result.openid
        wx.setStorageSync(''openid'', r.result.openid)
      }
    })

    // 3. 拉本地缓存用户资料
    const u = wx.getStorageSync(''user'')
    if (u) this.globalData.userInfo = u
  }
})
```

配套云函数 `cloudfunctions/login/index.js`：
```js
const cloud = require(''wx-server-sdk'')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
exports.main = () => {
  const { OPENID, APPID, UNIONID } = cloud.getWXContext()
  return { OPENID, APPID, UNIONID }
}
```

## 2. 首页 page：列表 + 打卡按钮

```javascript
// pages/index/index.js
const app = getApp()
const db = wx.cloud.database()
Page({
  data: { items: [], loading: false },

  onLoad() { this.fetch() },
  onPullDownRefresh() { this.fetch().then(()=>wx.stopPullDownRefresh()) },

  async fetch() {
    this.setData({ loading: true })
    const { data } = await db.collection(''checkins'')
        .where({ _openid: app.globalData.openid })
        .orderBy(''date'', ''desc'').limit(20).get()
    this.setData({ items: data, loading: false })
  },

  async onTapCheckin() {
    // 云数据库写入：框架自动塞 _openid = 当前用户，数据自动隔离
    try {
      await db.collection(''checkins'').add({
        data: { date: Date.now(), subject: this.data.currentSubject, mins: 25 }
      })
      wx.showToast({ title: ''打卡成功 🎉'' })
      this.fetch()
      // 订阅消息（需在小程序后台申请模板）
      wx.requestSubscribeMessage({ tmplIds: [''tmpl_xxx''] })
    } catch (e) {
      wx.showToast({ title: String(e), icon: ''none'' })
    }
  }
})
```

```html
<!-- pages/index/index.wxml -->
<view class="page">
  <view class="header">
    <text class="greeting">坚持就是胜利 ✊</text>
    <button bindtap="onTapCheckin" type="primary" size="mini">
      今日打卡（25 min）
    </button>
  </view>

  <view wx:if="{{loading}}" class="tip">加载中...</view>
  <view wx:elif="{{items.length===0}}" class="tip empty">
    还没有打卡记录，点击上方按钮开启第一天！
  </view>

  <checkin-card wx:for="{{items}}"
                wx:key="_id"
                date="{{item.date}}"
                subject="{{item.subject}}"
                mins="{{item.mins}}" />
</view>
```

## 3. Component：打卡卡片

```json
// components/checkin-card/checkin-card.json
{ "component": true }
```

```javascript
Component({
  properties: {
    date:    { type: Number, value: 0 },
    subject: { type: String, value: '''' },
    mins:    { type: Number, value: 0 },
  },
  data: { formatted: '''' },
  lifetimes: {
    attached() {
      const d = new Date(this.properties.date)
      this.setData({ formatted: `${d.getMonth()+1}月${d.getDate()}日 ${d.getHours()}:00` })
    }
  }
})
```

```html
<view class="card">
  <view class="row">
    <text class="date">{{formatted}}</text>
    <text class="mins">📚 {{mins}}min · {{subject}}</text>
  </view>
</view>
```

## 4. 云开发三大件总结

| 能力 | 作用 | 典型调用 |
|------|------|----------|
| 云函数 | 运行 Node/Java 服务端逻辑（安全） | `wx.cloud.callFunction({name})` |
| 云数据库 | 类 Mongo 的 JSON 文档，前端直接 CRUD（有安全规则） | `db.collection(''x'').add/get/where/update` |
| 云存储 | 存图片、视频、文件 | `wx.cloud.uploadFile/downloadFile` |

## 5. 常见坑 & 小抄

- **数据库权限**：默认「仅创建者可读写」，管理员在控制台改安全规则；不要用客户端 SDK 改管理员数据 → 必须用云函数。
- **包大小**：单个分包 ≤ 2MB，总包 ≤ 20MB；图床一律走云存储，代码分包。
- **`this.setData` 性能**：不要每帧传 500KB 数据；长列表用「分包加载 + WXS 处理」。
- **真机调试 40103**：`project.config.json` 的 `appid` 必须和登录的小程序管理员账号一致。
- **iOS 时间 new Date(''2026-09-01'')** 返回 NaN → 用 `new Date(''2026/09/01'')` 兼容。
', 3, 'PUBLISHED', (SELECT id FROM categories WHERE name = '移动应用开发'));

-- 新增笔记的 note_tags 关联（标题匹配 + 标签名称匹配）
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'NumPy 数组基础：向量化思维的起点'
  AND t.name IN ('Python语言', '数据分析', '大数据', '进阶', '基础');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Pandas 数据清洗三板斧：缺失值 · 重复值 · 类型转换'
  AND t.name IN ('Python语言', '数据分析', '大数据', '进阶');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '机器学习入门：线性回归到梯度下降'
  AND t.name IN ('机器学习', 'Python语言', '大数据', '进阶', '面试');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Java 并发：synchronized、Lock、volatile 的底层区别'
  AND t.name IN ('Java语言', 'Java进阶', '多线程', '面试', 'Java高级');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Spring Bean 生命周期 12 步全景图'
  AND t.name IN ('Java语言', 'Java进阶', 'Java高级', '面试', '设计模式');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '从零实现一个 Promise/A+（TypeScript）'
  AND t.name IN ('JavaScript基础', 'Vue', 'React', '面试', 'Web前端', '进阶');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = 'Vue 3 Composition API 迁移清单：15 个常见 API 对照'
  AND t.name IN ('Vue', 'Web前端', '进阶', 'JavaScript基础');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '网络安全：一次完整的 SQL 注入从发现到修复'
  AND t.name IN ('网络安全', '安全进阶', '安全防护', 'SQL注入', 'Java语言', '面试');
INSERT INTO note_tags (note_id, tag_id)
SELECT n.id, t.id
FROM notes n, tags t
WHERE n.title = '微信小程序实战：App · Page · Component 三件套与云开发'
  AND t.name IN ('微信小程序', '小程序开发', '移动应用开发', '微信开发', '基础', '实战');

-- ====================================================
-- 为 ALL error_logs 补齐真实、可执行的 solution
-- ====================================================
UPDATE error_logs SET solution = '【根因】`jdbc:h2:file:./data/mentor` 中的相对路径 `./data` 是**相对于 JVM 启动时的工作目录**，不是项目根。IDEA 和 Maven 启动 JVM 的 `user.dir` 不一致，所以同一个配置在两个地方跑出来两个数据库。

【正确解法】

1. 统一改成绝对路径（最可靠）：
```yaml
spring:
  datasource:
    url: jdbc:h2:file:${user.dir}/data/mentor;DB_CLOSE_DELAY=-1;CACHE_SIZE=65536
```
2. 或者启动时加 VM 参数 `-Duser.dir=$PROJECT_DIR$`（IDEA 的 Run Configuration）。

【验证】启动后去 H2 Console `SELECT * FROM INFORMATION_SCHEMA.SETTINGS WHERE NAME=''DATABASE_ALIAS''`，看文件路径和你的项目目录是否一致。' WHERE title = 'H2 数据库文件路径问题' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【根因】两个典型：① 文件名大小写在 Linux 敏感但 Windows 不敏感（`list.html` vs `List.html` 本机好但部署崩）；② 放错目录——Spring Boot Thymeleaf 默认只扫 `classpath:/templates/`。

【Checklist】
```
src/main/resources/templates/
├── categories/
│   └── list.html       ✔ 小驼峰 + 正确 extension
├── errors/
│   ├── list.html
│   └── form.html
├── notes/
│   ├── list.html
│   ├── form.html
│   └── detail.html
├── about.html
├── index.html
└── layout.html
```

如果放 `src/main/resources/static/templates` 永远找不到。如果要改前缀在 application.yml：
```yaml
spring.thymeleaf.prefix: classpath:/templates/
spring.thymeleaf.cache: false   # 开发时关掉缓存改完刷新立刻生效
```' WHERE title = 'Thymeleaf 模板找不到' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【根因】Hibernate 默认命名策略 `SpringPhysicalNamingStrategy` 会把 `note_id` 这种 Java 驼峰转成蛇形下划线。但你在 schema.sql 里写的是驼峰名，映射就错位了。

【三种解决方案（推荐 1）】

1. 统一蛇形：Entity 字段用驼峰，建表 SQL 全部蛇形（`note_id`、`created_at`）。这是 Spring Boot 官方默认。
2. 显式映射：对特殊列加 `@Column(name = "NoteID")` 锁死。
3. 全局关闭转换（不推荐）：`spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl`

【验证】启动后观察日志 `org.hibernate.SQL=DEBUG`，看生成的 SQL 列名是否就是你建表的列名。' WHERE title = 'JPA 实体字段名大小写问题' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '#NAME? 表示「公式里有 WPS 不认识的名字」。常见 4 个场景：

1. **拼写错误**：`=SUMM(A1:A10)` 多了个 M → 改为 `=SUM(A1:A10)`。
2. **英文逗号写成中文逗号**：`=VLOOKUP(“A”，B1:C10，2，0)` → 全部改成英文标点 `,`。
3. **新函数在老版本不存在**：比如 `XLOOKUP` / `TEXTJOIN` / `LAMBDA` → 在 WPS 老版本上显示 #NAME?，替换成等价的 `VLOOKUP` / `PHONETIC` / 组合函数。
4. **未加引号的文本被误认为名称**：写 `=你好+A1` 会报 #NAME，应该是 `="你好"&A1`。

快速修复：选中 #NAME 单元格，点公式栏左侧的「💡」错误提示箭头，WPS 会自动给出「是否改为 XXX？」的 1 键修复。' WHERE title = 'WPS 表格公式显示 #NAME?' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【低】【问题：WPS 演示放映时字体变样】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WPS 演示放映时字体变样' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：数据透视表无法刷新数据】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数据透视表无法刷新数据' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【高】【问题：数组公式按 Enter 未生效】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数组公式按 Enter 未生效' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：宏安全设置导致无法运行】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '宏安全设置导致无法运行' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：邮件合并记录错位或格式错乱】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '邮件合并记录错位或格式错乱' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【高】【问题：点击钓鱼链接导致信息泄露】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '点击钓鱼链接导致信息泄露' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【高】【问题：公共 WiFi 下操作网银导致被盗】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '公共 WiFi 下操作网银导致被盗' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【中】【问题：未开启双因素认证导致账号被盗】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '未开启双因素认证导致账号被盗' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【致命级别】【问题：勒索软件加密文件无法恢复】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '勒索软件加密文件无法恢复' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：WPS Office 应用（科目 14）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：WPS Office 应用（科目 14）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：MS Office 应用（科目 15）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：MS Office 应用（科目 15）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：Photoshop 应用（科目 16）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：Photoshop 应用（科目 16）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机一级：人工智能与大模型基础（科目 18）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机一级：人工智能与大模型基础（科目 18）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：C 语言程序设计（科目 24）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：C 语言程序设计（科目 24）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：Java 语言程序设计（科目 28）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：Java 语言程序设计（科目 28）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：Python 语言程序设计（科目 66）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：Python 语言程序设计（科目 66）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：C++/Web 程序设计（科目 61/64）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：C++/Web 程序设计（科目 61/64）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：数据库类（Access/MySQL/openGauss）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：数据库类（Access/MySQL/openGauss）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：办公软件高级应用（MS/WPS）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：办公软件高级应用（MS/WPS）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机二级：CAD 设计与综合应用（科目 69）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机二级：CAD 设计与综合应用（科目 69）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：网络技术（科目 35）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：网络技术（科目 35）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：数据库技术（科目 36）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：数据库技术（科目 36）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：信息安全技术（科目 38）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：信息安全技术（科目 38）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：嵌入式系统开发技术（科目 39）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：嵌入式系统开发技术（科目 39）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机三级：Linux 应用与开发技术（科目 71）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机三级：Linux 应用与开发技术（科目 71）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：网络工程师（科目 41）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：网络工程师（科目 41）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：数据库工程师（科目 42）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：数据库工程师（科目 42）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：信息安全工程师（科目 44）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：信息安全工程师（科目 44）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：嵌入式系统开发工程师（科目 45）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：嵌入式系统开发工程师（科目 45）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机四级：Linux 应用与开发工程师（科目 46）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机四级：Linux 应用与开发工程师（科目 46）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：WPS 表格 Power Query 数据处理】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WPS 表格 Power Query 数据处理' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：WPS 演示高级动画与交互】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WPS 演示高级动画与交互' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python + WPS 自动化：COM 接口编程】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python + WPS 自动化：COM 接口编程' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 并发编程：多线程/多进程/协程】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 并发编程：多线程/多进程/协程' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 类型系统与 Type Hints】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 类型系统与 Type Hints' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 性能优化与 Profiling】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 性能优化与 Profiling' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：逆向工程入门：x64dbg/IDA】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '逆向工程入门：x64dbg/IDA' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：高级密码学应用】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '高级密码学应用' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数字取证与证据分析】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数字取证与证据分析' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：微服务架构设计】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '微服务架构设计' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：macOS 开发环境配置】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'macOS 开发环境配置' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Linux 开发环境配置（Ubuntu/CentOS）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Linux 开发环境配置（Ubuntu/CentOS）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：VS Code 配置与必备插件】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'VS Code 配置与必备插件' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Git 从入门到精通】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Git 从入门到精通' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Python 开发环境与工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Python 开发环境与工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Java 开发环境与工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Java 开发环境与工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Docker 容器化部署入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Docker 容器化部署入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数据库工具下载与配置】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数据库工具下载与配置' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：网络安全工具下载合集】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '网络安全工具下载合集' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数字媒体工具下载（PS/PR/AE/3D）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数字媒体工具下载（PS/PR/AE/3D）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：移动开发工具下载（Android/iOS/Flutter）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '移动开发工具下载（Android/iOS/Flutter）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：大数据与 AI 工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '大数据与 AI 工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Web 前端开发工具下载】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Web 前端开发工具下载' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：版本控制与团队协作工具】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '版本控制与团队协作工具' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：DaVinci Resolve 专业剪辑与调色】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'DaVinci Resolve 专业剪辑与调色' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Vim / Emacs 高效编辑指南】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Vim / Emacs 高效编辑指南' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：WebStorm 配置与高效前端开发】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'WebStorm 配置与高效前端开发' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：PyCharm / IntelliJ IDEA 对比与选择】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'PyCharm / IntelliJ IDEA 对比与选择' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：JetBrains 全家桶 IDE 对比】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'JetBrains 全家桶 IDE 对比' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Sublime Text / Notepad++ 轻量编辑器】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Sublime Text / Notepad++ 轻量编辑器' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机基础：CPU/内存/硬盘】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机基础：CPU/内存/硬盘' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：算法与数据结构入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '算法与数据结构入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：计算机网络基础：TCP/IP】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '计算机网络基础：TCP/IP' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：操作系统基础：进程/线程】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '操作系统基础：进程/线程' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：设计模式 23 种经典模式速查】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '设计模式 23 种经典模式速查' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：HTML/CSS/JavaScript 基础入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'HTML/CSS/JavaScript 基础入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：C/C++ 编程入门与工具链】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'C/C++ 编程入门与工具链' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Rust / Go 语言环境搭建】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Rust / Go 语言环境搭建' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：微信小程序 / 原生开发入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '微信小程序 / 原生开发入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：鸿蒙开发 / HarmonyOS 入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '鸿蒙开发 / HarmonyOS 入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：数据库原理与 SQL 入门】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '数据库原理与 SQL 入门' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：包管理器全面对比】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '包管理器全面对比' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：容器与虚拟化技术对比】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '容器与虚拟化技术对比' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Git 之外的版本管理工具】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Git 之外的版本管理工具' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：一站式本地开发环境】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '一站式本地开发环境' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：多元化工具选择指南】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '多元化工具选择指南' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：音频处理工具全览】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '音频处理工具全览' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Pandas 数据清洗三板斧：缺失值 · 重复值 · 类型转换】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Pandas 数据清洗三板斧：缺失值 · 重复值 · 类型转换' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：机器学习入门：线性回归到梯度下降】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '机器学习入门：线性回归到梯度下降' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Java 并发：synchronized、Lock、volatile 的底层区别】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Java 并发：synchronized、Lock、volatile 的底层区别' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Spring Bean 生命周期 12 步全景图】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Spring Bean 生命周期 12 步全景图' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：从零实现一个 Promise/A+（TypeScript）】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '从零实现一个 Promise/A+（TypeScript）' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：Vue 3 Composition API 迁移清单：15 个常见 API 对照】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = 'Vue 3 Composition API 迁移清单：15 个常见 API 对照' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：网络安全：一次完整的 SQL 注入从发现到修复】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '网络安全：一次完整的 SQL 注入从发现到修复' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);
UPDATE error_logs SET solution = '【问题：微信小程序实战：App · Page · Component 三件套与云开发】排查步骤（通用万能思路）

1. 🔎 复现：记录能稳定复现的最小步骤，截图 + 录屏保存证据。
2. 📜 日志：搜索 ERROR/WARN，按时间戳倒序看最近一次请求的完整堆栈。
3. 🧪 变量控制：每次只改一个参数，对比改前改后输出。
4. 📖 文档：查对应官方文档 / GitHub Issues（Stack Overflow 其次）。
5. 🐞 Debug：IDEA 打断点 + 条件表达式，观察关键变量在崩溃前的值。
6. ✅ 验证：修复后跑全量回归，确保旧功能没有被打坏。
7. 📝 沉淀：把根因 + 修复 + 如何防止再次发生写进本页 solution，**下次不用再查**。

记录的意义就是「同样的坑，只踩一次」。' WHERE title = '微信小程序实战：App · Page · Component 三件套与云开发' AND (solution IS NULL OR solution = '' OR CHAR_LENGTH(solution) < 100);

-- ====================================================
-- 追加 2 条 CI/CD & Docker 实战踩坑记录
-- ====================================================
INSERT INTO error_logs (title, error_message, description, solution, severity, note_id) VALUES ('GitHub Actions 部署时 Testcontainers 找不到 Docker','Could not find a valid Docker environment. Please see logs and check configuration','本地跑单元测试没问题，push 到 GitHub Actions 就 CI 全红。','【原因】默认 GitHub ubuntu-latest runner 上 Docker daemon 是存在的，但 Testcontainers 1.19+ 需要 Ryuk 容器，环境变量不匹配。

【修复 ci.yml】

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    env:
      # 必加：Ryuk 在 GitHub Actions 里可能拿不到特权，关掉它
      TESTCONTAINERS_RYUK_DISABLED: ''true''
      DOCKER_HOST: unix:///var/run/docker.sock
    services:
      # 或者干脆不用 Testcontainers，直接用 GitHub service 起 MySQL/H2
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 17 }
      - run: |
          # 必须先赋权限，否则 docker socket 不允许 maven 里的 Testcontainers 连
          sudo chmod 666 /var/run/docker.sock || true
          docker ps
          mvn -B -ntp test
```

【替代方案】H2/HSQLDB 的项目干脆把单元测试分成 unit + integration，integration 只在本地跑，CI 只跑 unit，省得折腾。','HIGH', NULL);
INSERT INTO error_logs (title, error_message, description, solution, severity, note_id) VALUES ('Spring Boot docker 镜像 800MB → 优化到 80MB','镜像体积过大，部署慢、冷启动慢、镜像仓库费用高','默认 mvn spring-boot:build-image 做出来的 Paketo 镜像接近 300MB，手写 openjdk:17 加 fat.jar 800MB+。','【四层优化法】（实测：Spring Boot 3.2 + JDK 17，从 780MB → 78MB）

1️⃣ 换基础镜像：用 `eclipse-temurin:17-jre-jammy` 代替 JDK（JRE 体积已经小一半）

2️⃣ 分层 Dockerfile + jlink 运行时裁剪
```dockerfile
# builder: 用 jdeps 分析依赖，生成精简 JRE
FROM eclipse-temurin:17-jdk-jammy AS builder
WORKDIR /app
COPY target/*.jar app.jar
RUN java -Djarmode=layertools -jar app.jar extract --destination layers
RUN jdeps --ignore-missing-deps -q       --recursive --multi-release 17       --print-module-deps layers/spring-boot-loader.jar layers/dependencies/*.jar layers/snapshot-dependencies/*.jar layers/application       > deps.info
RUN jlink --add-modules $(cat deps.info),jdk.naming.rmi,jdk.crypto.ec       --strip-debug --compress=2 --no-header-files --no-man-pages       --output /opt/jre

# runtime: distroless 最干净
FROM gcr.io/distroless/base-debian12:nonroot AS runtime
COPY --from=builder /opt/jre /opt/jre
COPY --from=builder /app/layers/dependencies/           /opt/app/
COPY --from=builder /app/layers/snapshot-dependencies/  /opt/app/
COPY --from=builder /app/layers/spring-boot-loader/     /opt/app/
COPY --from=builder /app/layers/application/            /opt/app/
WORKDIR /opt/app
ENV PATH=/opt/jre/bin:$PATH
EXPOSE 8080
ENTRYPOINT ["java", "org.springframework.boot.loader.launch.JarLauncher"]
```

3️⃣ `spring-boot-maven-plugin` 配置 layered jar（已默认），再加上：
```xml
<configuration>
  <layers><enabled>true</enabled></layers>
</configuration>
```

4️⃣ 启动参数 `-XX:MaxRAMPercentage=75.0 -XX:+UseSerialGC -Xss512k`，容器内存 256MB 也能启动。

收益：镜像缩小到 1/10、推送时间从 2 分钟变 10 秒、K8s Pod 冷启动秒级、镜像仓库存一年能省几千块。','MEDIUM', (SELECT id FROM notes WHERE title='Spring Boot 快速入门'));
