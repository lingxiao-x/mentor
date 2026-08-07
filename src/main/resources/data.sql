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
('快捷键'), ('格式设置'), ('函数公式'),
-- 计算机等级考试
('计算机一级'), ('计算机二级'),
-- WPS 进阶
('长文档'), ('邮件合并'), ('数据透视表'), ('条件格式'),
-- WPS 高级
('宏与VBA'), ('数组公式'), ('协同办公'), ('云文档'),
-- 其他
('高级函数');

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

-- ===== 计算机等级考试 · WPS Office =====
('全国计算机一级 MS Office 冲刺（WPS 版）',
 '覆盖一级考试大纲：基础概念、WPS 文字、WPS 表格、WPS 演示四大模块重点与真题。',
 '# 全国计算机一级 MS Office 冲刺\n\n## 考试结构\n\n| 模块 | 分值 | 重点 |\n|------|------|------|\n| 选择题（公共+专业） | 20 分 | 计算机基础、WPS 常识 |\n| WPS 文字 | 20 分 | 排版、样式、图文混排 |\n| WPS 表格 | 20 分 | 公式函数、数据处理 |\n| WPS 演示 | 20 分 | 母版、动画、放映 |\n| 浏览器/邮件 | 10 分 | IE/Outlook 基本操作 |\n\n## 高频考点\n\n- **文字**：样式套用、多级列表、页眉页脚、分栏、首字下沉\n- **表格**：数据录入、公式计算（SUM/AVERAGE/VLOOKUP）、格式化条件、筛选排序\n- **演示**：模板应用、母版修改、动画顺序、幻灯片切换\n\n## 答题策略\n\n1. 先做简单题，再攻难题\n2. 每做完一个模块点保存（Ctrl+S）\n3. 巧用撤销（Ctrl+Z）避免误操作\n4. 最后 5 分钟交卷前再保存一次',
 2, 'PUBLISHED', 7),

('全国计算机二级 WPS 高级应用冲刺',
 '聚焦二级考试核心难点：长文档、数据透视表、宏、高级函数、演示整合设计。',
 '# 全国计算机二级 WPS 高级应用\n\n## 考试结构\n\n| 题型 | 分值 | 时间 |\n|------|------|------|\n| 选择题 | 20 分 | 20 分钟 |\n| WPS 文字长文档 | 30 分 | 40 分钟 |\n| WPS 表格数据分析 | 30 分 | 40 分钟 |\n| WPS 演示综合 | 20 分 | 30 分钟 |\n\n## 核心难点\n\n### 长文档\n- 多级标题自动编号\n- 自动生成目录与交叉引用\n- 分节控制页眉页脚\n\n### 数据透视表\n- 多字段行/列/值布局\n- 计算字段与自定义汇总\n- 切片器联动筛选\n\n### 高级函数\n```\nSUMIFS / COUNTIFS 多条件\nVLOOKUP + IFERROR 容错\nINDEX + MATCH 双向查找\nSUMPRODUCT 数组求和\n```\n\n### 宏\n- 录制宏修改\n- 简单 VBA 代码编辑\n- 按钮绑定宏',
 3, 'PUBLISHED', 7),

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
 3, 'PUBLISHED', 7);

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
(20, 28), (20, 31);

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
 'MEDIUM', 14);
