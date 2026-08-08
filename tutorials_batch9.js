            {
                id: 1613,
                title: '数据库工具',
                summary: '主流数据库管理工具详解：MySQL、PostgreSQL、MongoDB、Redis 的 GUI 客户端、命令行工具、可视化平台。',
                content: `# 数据库工具完整指南

## 🎯 学习目标
- 了解主流数据库管理工具的特点与适用场景
- 掌握 MySQL、PostgreSQL 的 GUI 客户端使用
- 学会 MongoDB Compass 和 Redis Insight 的操作
- 学会使用 DBeaver、TablePlus 等通用工具
- 掌握数据库迁移与备份工具
- 了解数据库性能监控与优化工具

## 📋 数据库工具生态总览

### 工具分类
| 类别 | 工具 | 适用数据库 | 推荐指数 |
|------|------|-----------|----------|
| 通用 GUI | DBeaver | 所有主流数据库 | ⭐⭐⭐⭐⭐ |
| 通用 GUI | TablePlus | 所有主流数据库 | ⭐⭐⭐⭐⭐ |
| 通用 GUI | DataGrip | 所有主流数据库 | ⭐⭐⭐⭐ |
| MySQL 专用 | MySQL Workbench | MySQL | ⭐⭐⭐⭐⭐ |
| PostgreSQL 专用 | pgAdmin | PostgreSQL | ⭐⭐⭐⭐⭐ |
| MongoDB 专用 | MongoDB Compass | MongoDB | ⭐⭐⭐⭐⭐ |
| Redis 专用 | Redis Insight | Redis | ⭐⭐⭐⭐⭐ |
| SQLite 专用 | DB Browser for SQLite | SQLite | ⭐⭐⭐⭐⭐ |
| 命令行 | mysql/psql/mongo/redis-cli | 对应数据库 | ⭐⭐⭐⭐⭐ |
| 可视化 | Navicat Premium | 所有主流数据库 | ⭐⭐⭐⭐ |

### 选择建议
- **新手入门**：MySQL Workbench / pgAdmin / MongoDB Compass
- **专业开发**：DataGrip / TablePlus
- **团队协作**：DBeaver（免费开源）
- **商业场景**：Navicat Premium
- **远程服务器**：命令行工具 + SSH 隧道

## 🗄️ MySQL 工具

### MySQL Workbench（官方推荐）

#### 安装
1. 访问 dev.mysql.com/downloads/workbench 下载
2. 支持 Windows/macOS/Linux
3. 免费使用

#### 功能特性
- 可视化 SQL 编辑器
- 数据库设计建模（ER 图）
- 服务器配置与监控
- 数据导入导出
- 用户权限管理
- 性能监控仪表盘

#### 连接配置
1. Database → Connect to Database
2. 填写连接信息：
\`\`\`
Connection Name: 本地 MySQL
Hostname: 127.0.0.1
Port: 3306
Username: root
Password: （保存密码到钥匙串）
Default Schema: mydb
\`\`\`

#### 常用操作
- **执行 SQL**：Ctrl+Enter 执行当前语句
- **查看结果**：结果表格可直接编辑
- **数据导出**：结果 → 导出结果集
- **表数据浏览**：双击表名 → 数据标签页
- **ER 图**：Database → Reverse Engineer

### MySQL 命令行
\`\`\`bash
# 连接 MySQL
mysql -u root -p
mysql -h 127.0.0.1 -P 3306 -u root -p mydb

# 常用命令
SHOW DATABASES;
USE mydb;
SHOW TABLES;
DESCRIBE users;
SHOW CREATE TABLE users;

# 执行 SQL 文件
mysql -u root -p < schema.sql
source /path/to/query.sql

# 导出数据
mysqldump -u root -p mydb > backup.sql
mysqldump -u root -p --databases db1 db2 > backup.sql
mysqldump -u root -p --all-databases > full-backup.sql

# 导入数据
mysql -u root -p mydb < backup.sql

# 查看变量
SHOW VARIABLES LIKE 'max_connections';
SHOW GLOBAL STATUS LIKE 'Threads_connected';

# 查看进程
SHOW PROCESSLIST;
KILL 123;
\`\`\`

### MySQL 配置文件
\`\`\`ini
# /etc/mysql/mysql.conf.d/mysqld.cnf
[mysqld]
# 端口
port = 3306

# 字符集
character-set-server = utf8mb4
collation-server = utf8mb4_unicode_ci

# 数据目录
datadir = /var/lib/mysql

# 最大连接数
max_connections = 500

# InnoDB 缓冲池（建议 70-80% 内存）
innodb_buffer_pool_size = 4G

# 日志
slow_query_log = 1
slow_query_log_file = /var/log/mysql/slow.log
long_query_time = 2

# 二进制日志
log_bin = /var/log/mysql/binlog
binlog_format = ROW
expire_logs_days = 7

# 时区
default-time-zone = '+08:00'
\`\`\`

### Navicat Premium（商业工具）
#### 优势
- 界面美观，操作便捷
- 支持数据模型设计
- 数据同步与结构同步
- 内置 SSH 隧道
- 支持暗黑/明亮主题

#### 连接配置
1. 连接 → MySQL
2. 常规选项卡：
   - 主机：127.0.0.1
   - 端口：3306
   - 用户名/密码
3. SSH 选项卡（远程连接）：
   - 勾选 "使用 SSH 隧道"
   - SSH 主机/端口/用户名/密码

## 🐘 PostgreSQL 工具

### pgAdmin（官方推荐）

#### 安装
\`\`\`bash
# macOS
brew install --cask pgadmin4

# Ubuntu
sudo apt install -y pgadmin4

# 访问
# macOS: 打开 pgAdmin 应用
# Linux: 访问 http://127.0.0.1/pgadmin4
\`\`\`

#### 连接 PostgreSQL
1. Servers → Register → Server
2. General 选项卡：
   - 名称：本地 PG
3. 连接选项卡：
   - 主机：127.0.0.1
   - 端口：5432
   - 数据库：postgres
   - 用户名：postgres
   - 密码

#### 常用功能
- **SQL 编辑器**：Query Tool
- **对象浏览器**：左侧树形结构
- **数据导出**：右键表 → 导出
- **服务器监控**：仪表盘
- **Backup & Restore**：备份恢复

### psql 命令行
\`\`\`bash
# 连接
psql -h 127.0.0.1 -p 5432 -U postgres -d mydb

# 常用命令
\l              # 列出数据库
\c mydb         # 切换数据库
\dt             # 列出表
\du             # 列出用户
\d users        # 查看表结构
\d+ users       # 详细表结构
\di             # 列出索引
\ds             # 列出序列
\df             # 列出函数
\dv             # 列出视图

# 执行 SQL
SELECT * FROM users;
INSERT INTO users (name, email) VALUES ('张三', 'zhang@example.com');

# 导入导出
\copy users TO '/tmp/users.csv' WITH (FORMAT csv, HEADER true)
\copy users FROM '/tmp/users.csv' WITH (FORMAT csv, HEADER true)

# 备份恢复
pg_dump -U postgres mydb > backup.sql
psql -U postgres mydb < backup.sql
pg_dumpall > full-backup.sql

# 查看版本
SELECT version();
\`\`\`

### PostgreSQL 高级工具
| 工具 | 功能 |
|------|------|
| pgBouncer | 连接池 |
| pgBarman | 备份恢复 |
| pg_stat_statements | 查询统计 |
| pgBadger | 日志分析 |
| Postgres Monitor | 性能监控 |

## 🍃 MongoDB 工具

### MongoDB Compass（官方 GUI）

#### 安装
1. 访问 mongodb.com/try/download/compass 下载
2. 免费使用

#### 连接配置
1. 打开 Compass → Connect
2. 填写连接信息：
\`\`\`
URI 连接字符串：mongodb://root:password@127.0.0.1:27017
或填写：
- Hostname: 127.0.0.1
- Port: 27017
- Authentication: 用户名/密码
- Replica Set（如有）
\`\`\`

#### 常用操作
- **数据库浏览**：左侧面板
- **文档 CRUD**：双击集合 → 添加/编辑文档
- **查询构建器**：Filter 标签页
- **聚合管道**：Aggregations 标签页
- **索引管理**：Indexes 标签页
- **模式分析**：Schema 标签页

#### 查询示例
\`\`\`javascript
// 基本查询
{ "status": "active" }

// 条件查询
{ "age": { "$gt": 18 }, "city": "北京" }

// 排序
{ "createdAt": -1 }

// 聚合
[
  { "$match": { "status": "active" } },
  { "$group": { "_id": "$city", "count": { "$sum": 1 } } },
  { "$sort": { "count": -1 } }
]
\`\`\`

### MongoDB Shell (mongosh)
\`\`\`bash
# 连接
mongosh "mongodb://root:password@127.0.0.1:27017/mydb"

# 常用命令
show dbs
use mydb
show collections

# CRUD 操作
db.users.insertOne({ name: "张三", age: 25, city: "北京" })
db.users.insertMany([...])

db.users.find()
db.users.find({ age: { $gt: 18 } })
db.users.findOne({ name: "张三" })

db.users.updateOne(
  { name: "张三" },
  { $set: { age: 26 } }
)

db.users.deleteOne({ name: "张三" })

# 聚合
db.users.aggregate([
  { $group: { _id: "$city", total: { $sum: 1 } } }
])

# 索引
db.users.createIndex({ name: 1 })
db.users.getIndexes()

# 统计
db.users.countDocuments({ status: "active" })

# 备份恢复
mongodump --uri="mongodb://root:pwd@localhost:27017" --out=/backup
mongorestore --uri="mongodb://root:pwd@localhost:27017" /backup
\`\`\`

### MongoDB 其他工具
| 工具 | 功能 |
|------|------|
| MongoDB Atlas | 云数据库服务 |
| MongoDB Realm | 后端即服务 |
| MongoDB Stitch | 无服务器后端 |
| Navicat for MongoDB | 商业 GUI |
| Robo 3T | 免费 GUI（已停止更新） |

## 🔴 Redis 工具

### Redis Insight（官方 GUI）

#### 安装
\`\`\`bash
# Docker 方式（推荐）
docker run -d --name redis-insight \\
    -p 5540:5540 \\
    redis/redisinsight:latest

# 本地安装
brew install --cask redis-insight  # macOS
# 或下载安装包
\`\`\`

#### 连接 Redis
1. 打开 Redis Insight
2. 点击 "Add Redis Database"
3. 填写连接信息：
\`\`\`
Host: 127.0.0.1
Port: 6379
Password: （如有）
Database: 0
Name: 本地 Redis
\`\`\`

#### 常用功能
- **键浏览器**：查看所有键
- **键编辑器**：编辑 String/Hash/List/Set/ZSet
- **终端**：内置 Redis CLI
- **分析工具**：内存分析、Profiler
- **慢日志**：查看慢查询
- **Pub/Sub**：订阅发布消息
- **备份**：导入导出 RDB

### Redis CLI
\`\`\`bash
# 连接
redis-cli
redis-cli -h 127.0.0.1 -p 6379 -a password

# 基本操作
SET key value
GET key
DEL key
EXISTS key
EXPIRE key 60    # 设置过期 60 秒
TTL key          # 查看剩余时间
TYPE key         # 查看类型

# String 操作
SET user:1:name "张三"
GET user:1:name
INCR counter
APPEND key "value"

# Hash 操作
HSET user:1 name "张三" age 25 city "北京"
HGET user:1 name
HMGET user:1 name age
HGETALL user:1
HKEYS user:1
HVALS user:1

# List 操作
LPUSH tasks "task1"
RPUSH tasks "task2"
LRANGE tasks 0 -1
LPOP tasks
RPOP tasks
LLEN tasks

# Set 操作
SADD tags "python" "java" "go"
SMEMBERS tags
SISMEMBER tags "python"
SREM tags "java"
SCARD tags

# Sorted Set 操作
ZADD ranking 100 "Alice" 95 "Bob" 88 "Charlie"
ZRANGE ranking 0 -1 WITHSCORES
ZRANK ranking "Alice"
ZSCORE ranking "Alice"

# 服务器信息
INFO
INFO memory
INFO stats
CLIENT LIST
CONFIG GET maxmemory
INFO commandstats

# 持久化
BGSAVE           # 后台保存 RDB
BGREWRITEAOF     # 重写 AOF
LASTSAVE         # 最后保存时间
\`\`\`

### Redis 配置
\`\`\`conf
# /etc/redis/redis.conf
bind 0.0.0.0
port 6379
requirepass your_password
daemonize yes
pidfile /var/run/redis_6379.pid
loglevel notice
logfile /var/log/redis/redis_6379.log
databases 16

# 内存限制
maxmemory 256mb
maxmemory-policy allkeys-lru

# 持久化 - RDB
save 900 1
save 300 10
save 60 10000
dbfilename dump.rdb
dir /var/lib/redis

# 持久化 - AOF
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec
auto-aof-rewrite-percentage 100
auto-aof-rewrite-min-size 64mb
\`\`\`

## 🗃️ SQLite 工具

### DB Browser for SQLite
\`\`\`bash
# 安装
# 访问 sqlitebrowser.org 下载
brew install --cask sqlitebrowser  # macOS

# 功能
# - 创建/打开 .db 文件
# - 可视化表结构
# - 执行 SQL
# - 导入/导出数据
# - 查看执行计划
\`\`\`

### SQLite 命令行
\`\`\`bash
# 打开数据库
sqlite3 mydb.db

# 常用命令
.tables                         # 列出表
.schema                         # 查看所有表结构
.schema users                   # 查看指定表结构
.headers on                     # 显示列名
.mode column                    # 列模式显示
.mode csv                       # CSV 模式
.mode insert users             # INSERT 语句模式
.mode tabs                      # Tab 分隔

# 数据操作
SELECT * FROM users;
INSERT INTO users VALUES (1, '张三', 25);
UPDATE users SET age = 26 WHERE id = 1;
DELETE FROM users WHERE id = 1;

# 导入导出
.mode csv
.once output.csv
SELECT * FROM users;
.mode list
.mode column

.import data.csv tablename

# 数据库管理
.databases                      # 查看附加数据库
ATTACH DATABASE 'other.db' AS other;
DETACH DATABASE other;

# 备份
.backup backup.db

# 退出
.quit
\`\`\`

## 🔧 通用数据库工具

### DBeaver（免费开源，推荐）

#### 安装
\`\`\`bash
# 访问 dbeaver.io 下载
brew install --cask dbeaver-community  # macOS

# 支持的数据库（200+）
# MySQL, PostgreSQL, SQLite, Oracle, SQL Server
# MongoDB, Redis, Cassandra, HBase
# ClickHouse, Redshift, Snowflake
# ...
\`\`\`

#### 使用流程
1. Database → New Database Connection
2. 选择数据库类型
3. 填写连接信息
4. 点击 "Test Connection" 验证
5. 保存连接

#### 核心功能
- 数据库导航与对象浏览
- SQL 编辑器（语法高亮、自动补全）
- ER 图与数据建模
- 数据导入导出（Excel/CSV/JSON）
- 比较与同步
- 数据筛选与排序
- SSH 隧道
- 连接池
- 插件扩展

### TablePlus（现代轻量）
\`\`\`bash
# 安装
brew install --cask tableplus  # macOS
# 访问 tableplus.io 下载
\`\`\`

#### 特点
- 界面简洁现代
- 原生 macOS 应用
- 支持多标签
- 快速启动
- 代码片段管理
- 暗黑模式

### DataGrip（JetBrains 出品）
\`\`\`bash
# 安装
# 访问 jetbrains.com/datagrip 下载
# 或通过 JetBrains Toolbox
\`\`\`

#### 特点
- 智能 SQL 补全
- 版本控制集成
- 数据对比
- 跨数据库导航
- 与 JetBrains IDE 联动

### Navicat Premium（商业全能）
#### 支持
- MySQL/PostgreSQL/SQL Server/Oracle/SQLite
- MongoDB/Redis
- 云数据库（AWS RDS, Azure, Google Cloud）

#### 核心功能
- 数据建模设计
- 数据同步与结构同步
- 数据传输与导入导出
- 定时任务与备份
- SSH/SSL 连接
- 数据可视化

## 💾 数据迁移与备份

### 数据库迁移工具
| 工具 | 说明 | 适用场景 |
|------|------|----------|
| Flyway | Java 编写，SQL 脚本管理 | Java 项目 |
| Liquibase | 支持 XML/YAML/JSON | 企业级 |
| Alembic | Python 编写，SQLAlchemy 迁移 | Python 项目 |
| Django Migrations | Django 框架自带 | Django 项目 |
| Prisma Migrate | Node.js ORM | Node.js 项目 |
| DBeaver | 通用数据传输 | 跨数据库迁移 |

### Flyway 示例
\`\`\`bash
# 安装
brew install flyway

# 目录结构
# db/migration/
#   V1__init.sql
#   V2__add_users.sql
#   V3__create_orders.sql

# 配置 flyway.conf
# flyway.url=jdbc:mysql://localhost:3306/mydb
# flyway.user=root
# flyway.password=root

# 执行迁移
flyway migrate

# 查看状态
flyway info

# 回滚（需要 undo 脚本）
flyway undo

# 清理
flyway clean
\`\`\`

### 常用备份策略
\`\`\`bash
# MySQL 定时备份
crontab -e
0 2 * * * mysqldump -u root -p'password' --all-databases | gzip > /backup/mysql-$(date +\%Y\%m\%d).sql.gz

# PostgreSQL 定时备份
0 2 * * * pg_dumpall -U postgres | gzip > /backup/pg-$(date +\%Y\%m\%d).sql.gz

# MongoDB 定时备份
0 2 * * * mongodump --out=/backup/mongo-$(date +\%Y\%m\%d)

# Redis RDB 备份
redis-cli BGSAVE
# 复制 dump.rdb 到备份目录
\`\`\`

## ⚠️ 常见问题排查

### 连接问题
| 问题 | 解决方案 |
|------|----------|
| 连接被拒绝 | 检查数据库服务是否启动 |
| 权限不足 | 检查用户权限和主机授权 |
| 端口不通 | 检查防火墙和网络配置 |
| SSL 错误 | 正确配置 SSL 证书 |

### 性能问题
| 问题 | 解决方案 |
|------|----------|
| 查询慢 | 分析执行计划，添加索引 |
| 连接数过多 | 调整连接池配置 |
| 内存占用高 | 调整内存限制参数 |

## ✅ 配置检查清单
- [ ] 至少安装 2 种数据库客户端
- [ ] 掌握命令行工具的基本操作
- [ ] 理解数据库配置文件的含义
- [ ] 学会使用 GUI 工具进行数据管理
- [ ] 了解数据迁移和备份策略
- [ ] 掌握 Redis 的五种数据类型操作

## 🎯 练习任务
1. 使用 MySQL Workbench 创建数据库、表，并导入示例数据
2. 在 MongoDB Compass 中导入 JSON 数据，编写聚合管道查询
3. 使用 Redis Insight 操作 Hash 和 Sorted Set 数据
4. 使用 DBeaver 连接 MySQL 和 PostgreSQL，对比数据
5. 编写定时备份脚本，备份所有数据库
6. 使用 Flyway 管理数据库版本迁移`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 17,
                tagIds: [172, 165, 166],
                createdAt: Date.now() - 12 * 86400000,
                updatedAt: Date.now() - 12 * 86400000
            },