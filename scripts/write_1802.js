                                                            {
                                                                id: 1802,
                                                                title: 'Power Query 数据处理',
                                                                summary: 'Power Query 数据获取、清洗、转换、合并全流程实战，打造高效数据处理流水线。',
                                                                content: `# Power Query 数据处理

## 🎯 学习目标
- 理解 Power Query 的核心概念和数据处理流程
- 掌握从多种数据源获取数据的方法
- 学会使用 M 语言进行数据清洗和转换
- 能够合并多个查询、创建参数化查询
- 了解 Power Query 与 WPS 表格的集成使用

## 📖 Power Query 概述

### 什么是 Power Query
Power Query 是一款数据获取和转换工具，支持从多种数据源
（Excel/CSV/数据库/Web/API 等）导入数据，通过可视化界面
或 M 语言进行清洗、转换和整合。

### 核心概念
| 概念 | 说明 |
|------|------|
| 查询 (Query) | 对数据执行的一组转换操作 |
| 步骤 (Step) | 查询中的单个转换操作 |
| 数据源 | 数据的原始来源 |
| M 语言 | Power Query 的公式语言 |
| 合并 | 将多个查询合并为一个 |
| 参数 | 可复用的值 |

### 数据处理流程
\\\`\\\`\\\`
数据源 → 获取数据 → 清洗 → 转换 → 合并 → 加载
\\\`\\\`\\\`

## 📥 数据获取

### 从 Excel/CSV 获取
1. 打开 WPS 表格
2. 点击「数据」→「获取数据」→「自文件」
3. 选择「自 Excel 文件」或「自 CSV 文件」
4. 浏览并选择目标文件
5. 在导航器中选择要导入的工作表
6. 点击「转换数据」进入编辑器

### 从数据库获取
支持 MySQL、PostgreSQL、SQL Server、Oracle、MongoDB 等。

### 从 Web/API 获取
1. 「数据」→「获取数据」→「自 Web」
2. 输入 URL（支持 REST API）
3. Power Query 自动解析 JSON/XML 响应

## 🔧 数据清洗

### 常用清洗操作
| 操作 | 说明 | M 函数 |
|------|------|--------|
| 删除空行 | 移除全空行 | Table.SelectRows |
| 填充缺失值 | 填充空单元格 | Table.FillColumn |
| 去除重复 | 删除重复行 | Table.Distinct |
| 类型转换 | 修改列类型 | Table.TransformColumnTypes |
| 重命名列 | 批量修改列名 | Table.RenameColumns |

### 清洗实战示例
\\\`\\\`\\\`powerquery
' 删除空行
= Table.SelectRows(源, each not List.IsEmpty(
    List.Transform(Table.ColumnNames(源), 
        (col) => Record.Field(_, col)),
    each _ <> null and _ <> ""))

' 填充缺失值
= Table.FillColumn(已更改的类型, {"部门", "负责人"})

' 更改数据类型
= Table.TransformColumnTypes(上一步, {
    {"日期", type date},
    {"销售额", type number},
    {"数量", type int64}
})
\\\`\\\`\\\`

### 处理文本数据
\\\`\\\`\\\`powerquery
' 分割列
= Table.SplitColumn(源, "姓名", 
    Splitter.SplitTextByDelimiter(" ", QuoteStyle.Csv), 
    {"名字", "姓氏"})

' 合并列
= Table.AddColumn(源, "全名", 
    each [姓氏] & [名字], type text)
\\\`\\\`\\\`

## 🔄 数据转换

### 筛选和排序
\\\`\\\`\\\`powerquery
= Table.SelectRows(源, each [销售额] > 10000)
= Table.Sort(源, {{"销售额", Order.Descending}})
\\\`\\\`\\\`

### 分组聚合
\\\`\\\`\\\`powerquery
= Table.Group(源, {"部门"}, {
    {"总销售额", each List.Sum([销售额]), type number},
    {"平均销售额", each List.Average([销售额]), type number}
})
\\\`\\\`\\\`

### 透视列
\\\`\\\`\\\`powerquery
= Table.Pivot(源, List.Distinct(源[季度]), 
    "季度", "销售额", List.Sum)
\\\`\\\`\\\`

## 🔗 数据合并

### 追加查询（纵向合并）
\\\`\\\`\\\`powerquery
= Table.Combine({表1, 表2, 表3})
\\\`\\\`\\\`

### 合并查询（横向关联）
\\\`\\\`\\\`powerquery
= Table.NestedJoin(订单表, {"客户ID"}, 
    客户表, {"客户ID"}, "客户数据", JoinKind.LeftOuter)
\\\`\\\`\\\`

## ⚙️ 高级技巧

### 参数化查询
\\\`\\\`\\\`powerquery
参数 = "2024" meta [IsParameterQuery=true, Type="text"]
= Table.SelectRows(源, each Text.Start(CStr([日期]), 4) = 参数)
\\\`\\\`\\\`

### 自定义函数
\\\`\\\`\\\`powerquery
(inputDate as date) as text =>
let
    year = Date.Year(inputDate),
    month = Date.Month(inputDate)
in
    Text.From(year) & "-" & Text.From(month)
\\\`\\\`\\\`

## 📊 实战案例

### 案例一：销售数据清洗与汇总
1. 导入销售数据 Excel 文件
2. 删除空行和多余列
3. 转换日期和数值类型
4. 按部门/地区分组汇总
5. 合并客户信息表

### 案例二：多表数据合并
1. 获取 12 个月的销售数据
2. 使用「追加查询」合并为年度数据
3. 统一列名和数据类型

## ✅ 学习检查清单
- [ ] 理解 Power Query 的数据处理流程
- [ ] 能够从 Excel/CSV 导入数据
- [ ] 掌握常用的数据清洗操作
- [ ] 学会使用 M 语言编写转换逻辑
- [ ] 能够合并多个查询
- [ ] 了解参数化查询和自定义函数

## 🎯 练习任务
1. 导入一个销售数据 Excel 文件，清洗后按部门分组统计销售额
2. 创建一个查询，合并 3 个格式相同的月度数据表
3. 从天气 API 获取 JSON 数据并解析成表格
4. 使用 Power Query 将一个宽表转换为长表
5. 创建参数化查询，按年份筛选数据
6. 批量读取一个文件夹下的所有 CSV 文件并合并
7. 综合练习：从多个数据源获取数据，清洗、合并、汇总后生成年度报表`,difficulty: 2,
                                                                status: 'PUBLISHED',
                                                                categoryId: 6,
                                                                tagIds: [16, 25, 65],
                                                                createdAt: Date.now() - 9 * 86400000,
                                                                updatedAt: Date.now() - 9 * 86400000
                                                            }`;

fs.writeFileSync('/workspace/expanded_1802.txt', content);
console.log('1802 done:', content.length);