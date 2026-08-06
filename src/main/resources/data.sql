-- 初始分类
INSERT INTO categories (name, description, color, sort_order) VALUES
('Java', 'Java 语言学习与实践', '#ef4444', 1),
('Spring Boot', 'Spring Boot 框架学习', '#22c55e', 2),
('数据库', '数据库原理与实践', '#3b82f6', 3),
('前端', 'HTML/CSS/JS 前端技术', '#f59e0b', 4),
('工具', '开发工具与环境配置', '#8b5cf6', 5),
('其他', '其他学习记录', '#6b7280', 6);

-- 初始标签
INSERT INTO tags (name) VALUES
('基础'), ('进阶'), ('实战'), ('面试'),
('踩坑'), ('已解决'), ('待解决'),
('设计模式'), ('反射'), ('多线程'),
('RESTful'), ('JPA'), ('H2'),
('Bootstrap'), ('Thymeleaf');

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
 1, 'PUBLISHED', 5);

-- 笔记标签关联
INSERT INTO note_tags (note_id, tag_id) VALUES
(1, 1), (1, 5), (1, 11),
(2, 1), (2, 8), (2, 12),
(3, 1), (3, 5), (3, 13),
(4, 1), (4, 15),
(5, 1), (5, 3);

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
 'MEDIUM', 2);
