const fs = require('fs');
const path = require('path');

const storePath = '/workspace/js/store.js';
let content = fs.readFileSync(storePath, 'utf-8');

// Tutorial 1801 - expand content
const t1801Content = `# WPS 文字 VBA 自动化

## 🎯 学习目标
- 理解 WPS 文字 VBA 的对象模型和编程环境
- 掌握常用文档对象的操作（Document、Range、Selection、Table 等）
- 能够编写 VBA 宏自动化日常办公任务
- 学会使用事件驱动编程实现智能文档
- 了解 VBA 代码的调试、错误处理和优化方法

## 📖 VBA 概述

### 什么是 VBA
VBA（Visual Basic for Applications）是 WPS Office 内置的编程语言，
可以用来自动化重复性工作、扩展文档功能、创建交互式表单等。

### 为什么学习 WPS VBA
| 场景 | 说明 |
|------|------|
| 批量处理 | 批量打开/关闭/格式化文档 |
| 数据填充 | 自动填充表格、合并数据 |
| 格式统一 | 一键设置标题、页眉页脚、编号 |
| 报告生成 | 从数据源自动生成报告文档 |
| 交互表单 | 创建带输入验证的智能表单 |

### 启用 VBA 开发环境
1. 打开 WPS 文字，点击「文件」→「选项」
2. 选择「自定义功能区」，勾选「开发工具」
3. 点击「确定」，菜单栏将出现「开发工具」选项卡
4. 按 Alt + F11 打开 VBA 编辑器

## 🏗️ VBA 编辑器基础

### 编辑器界面
| 组件 | 快捷键 | 功能 |
|------|--------|------|
| 工程资源管理器 | Ctrl+R | 管理所有 VBA 项目 |
| 属性窗口 | F4 | 设置对象属性 |
| 代码窗口 | F7 | 编写和编辑代码 |
| 立即窗口 | Ctrl+G | 调试时执行代码 |
| 监视窗口 | | 监视变量值变化 |

### 第一个 VBA 宏
\\\`\\\`\\\`vba
Sub HelloWorld()
    Selection.TypeText "Hello, WPS VBA!"
    Selection.TypeParagraph
    Selection.TypeText "你好，WPS 宏编程！"
End Sub
\\\`\\\`\\\`

### 运行宏的方式
| 方式 | 操作 |
|------|------|
| 按钮 | 开发工具 → 宏 → 选择宏名 → 运行 |
| 快捷键 | 为宏指定快捷键后直接按键运行 |
| VBA 编辑器 | 按 F5 运行当前过程 |
| 嵌入事件 | 通过文档打开/保存等事件自动触发 |

## 📐 核心对象模型

### 对象层级结构
\\\`\\\`\\\`
Application (WPS 应用程序)
├── Documents (文档集合)
│   └── Document (单个文档)
│       ├── Sections (节集合)
│       ├── Paragraphs (段落集合)
│       ├── Tables (表格集合)
│       ├── Shapes (形状集合)
│       ├── Comments (批注集合)
│       └── Bookmarks (书签集合)
├── Selection (当前选择)
└── Clipboard (剪贴板)
\\\`\\\`\\\`

### Application 对象
\\\`\\\`\\\`vba
Sub ApplicationDemo()
    MsgBox "WPS 版本: " & Application.Version
    Application.ScreenUpdating = False
    ' ... 执行操作
    Application.ScreenUpdating = True
End Sub
\\\`\\\`\\\`

### Document 对象
\\\`\\\`\\\`vba
Sub DocumentOperations()
    Dim doc As Document
    Set doc = ActiveDocument
    Debug.Print "文档名: " & doc.Name
    doc.Save
    doc.Close SaveChanges:=wdSaveChanges
End Sub
\\\`\\\`\\\`

### Range 对象
\\\`\\\`\\\`vba
Sub RangeDemo()
    Dim rng As Range
    Set rng = ActiveDocument.Content
    rng.Text = "这是示例文本。"
    rng.Font.Name = "宋体"
    rng.Font.Size = 12
    rng.Font.Bold = True
    rng.Font.Color = RGB(255, 0, 0)
    rng.ParagraphFormat.Alignment = wdAlignParagraphCenter
End Sub
\\\`\\\`\\\`

### Selection 对象
\\\`\\\`\\\`vba
Sub SelectionDemo()
    Selection.InsertBefore "插入到前面的文本"
    Selection.WholeStory
    Selection.Font.Size = 14
    Selection.Font.Name = "微软雅黑"
End Sub
\\\`\\\`\\\`

### Table 对象
\\\`\\\`\\\`vba
Sub TableDemo()
    Dim tbl As Table
    Set tbl = ActiveDocument.Tables.Add( _
        Range:=Selection.Range, NumRows:=3, NumColumns:=4)
    tbl.Style = "网格型"
    Dim i As Integer
    For i = 1 To 4
        tbl.Cell(1, i).Range.Text = "列" & i
    Next i
End Sub
\\\`\\\`\\\`

## 🎨 常用自动化案例

### 案例一：批量设置标题格式
\\\`\\\`\\\`vba
Sub FormatAllHeadings()
    Dim para As Paragraph
    For Each para In ActiveDocument.Paragraphs
        If para.Range.Style = "标题 1" Then
            para.Range.Font.Name = "黑体"
            para.Range.Font.Size = 16
            para.Range.Font.Bold = True
        End If
    Next para
    MsgBox "标题格式设置完成！", vbInformation
End Sub
\\\`\\\`\\\`

### 案例二：自动生成目录
\\\`\\\`\\\`vba
Sub GenerateTOC()
    Dim rng As Range
    Set rng = ActiveDocument.Range(0, 0)
    rng.Text = "目 录" & vbCr
    rng.Font.Size = 18
    rng.Font.Bold = True
    ActiveDocument.TablesOfContents.Add _
        Range:=ActiveDocument.Range(Len("目 录" & vbCr), Len("目 录" & vbCr)), _
        UseHeadingStyles:=True, UpperHeadingLevel:=3, LowerHeadingLevel:=1
End Sub
\\\`\\\`\\\`

### 案例三：批量替换文本
\\\`\\\`\\\`vba
Sub BatchReplace()
    Dim findArr As Variant, replaceArr As Variant
    Dim i As Integer
    findArr = Array("公司A", "产品X", "日期占位符")
    replaceArr = Array("公司B", "产品Y", "2024年1月")
    For i = 0 To UBound(findArr)
        With Selection.Find
            .Text = findArr(i)
            .Replacement.Text = replaceArr(i)
            .Forward = True
            .Wrap = wdFindContinue
            .Execute Replace:=wdReplaceAll
        End With
    Next i
End Sub
\\\`\\\`\\\`

## 🎯 事件驱动编程

### 常用事件
| 事件 | 触发时机 | 典型应用 |
|------|----------|----------|
| Document_Open | 文档打开时 | 自动初始化 |
| Document_Close | 文档关闭时 | 自动保存 |
| Document_BeforeSave | 保存前 | 验证数据 |
| Selection_Change | 光标移动时 | 智能提示 |

### 文档事件示例
\\\`\\\`\\\`vba
Private Sub Document_Open()
    MsgBox "欢迎使用本模板！", vbInformation, "欢迎"
End Sub

Private Sub Document_BeforeSave(ByVal SaveAsUI As Boolean, Cancel As Boolean)
    If Len(ActiveDocument.Content.Text) < 100 Then
        If MsgBox("文档内容较少，确定要保存吗？", _
            vbQuestion + vbYesNo) = vbNo Then
            Cancel = True
        End If
    End If
End Sub
\\\`\\\`\\\`

## 🔧 错误处理与调试

### 错误处理基础
\\\`\\\`\\\`vba
Sub SafeOperation()
    On Error GoTo ErrorHandler
    Dim doc As Document
    Set doc = Documents.Open("C:\\\\Reports\\\\data.docx")
    doc.Close SaveChanges:=False
    Exit Sub
ErrorHandler:
    MsgBox "错误 #" & Err.Number & ": " & Err.Description, vbCritical
End Sub
\\\`\\\`\\\`

### 调试技巧
| 方法 | 说明 |
|------|------|
| 断点 (F9) | 代码执行到此处暂停 |
| 单步执行 (F8) | 逐行执行代码 |
| 立即窗口 (Ctrl+G) | 执行临时代码、查看变量 |
| 监视窗口 | 实时监控变量值 |

## ⚡ 性能优化

### 提升 VBA 执行效率
\\\`\\\`\\\`vba
Sub OptimizedOperations()
    Application.ScreenUpdating = False
    Application.EnableEvents = False
    With ActiveDocument
        ' 批量操作
    End With
    Application.ScreenUpdating = True
    Application.EnableEvents = True
End Sub
\\\`\\\`\\\`

## ✅ 学习检查清单
- [ ] 能够打开 VBA 编辑器并创建一个简单的宏
- [ ] 理解 WPS VBA 的 Application、Document、Range 对象
- [ ] 掌握 Selection 对象的常用操作
- [ ] 能够用 VBA 创建和操作表格
- [ ] 学会使用 Find/Replace 进行批量替换
- [ ] 理解文档事件的概念并能编写事件处理代码
- [ ] 掌握基本的错误处理和调试技巧
- [ ] 了解性能优化的基本原则

## 🎯 练习任务
1. 编写一个宏，自动将文档中所有「标题2」样式的段落提取到新文档
2. 创建一个宏，在文档末尾插入一个 5 行 3 列的表格，并自动填入示例数据
3. 编写一个宏，实现文档打开时自动显示当前日期和作者信息
4. 使用 VBA 实现一个「查找并高亮所有关键词」的功能
5. 编写宏自动为文档添加页眉（左侧显示文档名，右侧显示页码）
6. 创建一个宏，将文档中所有超链接提取出来并保存到一个新文档
7. 综合练习：创建一个「会议纪要」模板，包含自动编号、日期填充、参与人表格等功能`;

// Tutorial 1802 - expand content
const t1802Content = `# Power Query 数据处理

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
7. 综合练习：从多个数据源获取数据，清洗、合并、汇总后生成年度报表`;

// Write the expanded content for 1801 and 1802
fs.writeFileSync('/workspace/new_tutorials_content.txt', 
  '===TUTORIAL_1801===\n' + t1801Content + '\n===END===\n' +
  '===TUTORIAL_1802===\n' + t1802Content + '\n===END==='
);

console.log('Content files created successfully');
console.log('Tutorial 1801 length:', t1801Content.length);
console.log('Tutorial 1802 length:', t1802Content.length);