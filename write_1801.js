                                                            {
                                                                id: 1801,
                                                                title: 'WPS 文字 VBA 自动化',
                                                                summary: '使用 VBA 宏编程自动化 WPS 文字重复性工作，涵盖常用对象、事件处理与实战案例。',
                                                                content: `# WPS 文字 VBA 自动化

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

## ⚠️ 常见问题与陷阱

### VBA 开发常见错误
| 错误类型 | 说明 | 解决方案 |
|----------|------|----------|
| 类型不匹配 | 将字符串赋值给数值变量 | 使用 Option Explicit 声明变量类型 |
| 对象未定义 | 引用不存在的对象 | 使用 Set 创建对象并检查 Nothing |
| 循环引用 | 两个宏互相调用 | 设计清晰的调用层级 |
| 死循环 | 缺少退出条件 | 使用计数器或标志变量 |
| 文档锁定 | 文档被其他进程占用 | 关闭占用程序或使用只读模式 |

### 调试技巧进阶
\\\`\\\`\\\`vba
Sub DebugDemo()
    Dim x As Integer
    x = 10
    Debug.Assert x > 0
    Debug.Print "x = " & x
End Sub
\\\`\\\`\\\`

## 🚀 进阶技巧

### 操作批注
\\\`\\\`\\\`vba
Sub AddComments()
    Dim para As Paragraph
    For Each para In ActiveDocument.Paragraphs
        If InStr(para.Range.Text, "重要") > 0 Then
            ActiveDocument.Comments.Add _
                para.Range, "需要审核的内容"
        End If
    Next para
End Sub
\\\`\\\`\\\`

### 处理页眉页脚
\\\`\\\`\\\`vba
Sub ModifyHeader()
    Dim section As Section
    For Each section In ActiveDocument.Sections
        section.Headers(wdHeaderFooterPrimary).Range.Text = _
            "机密文件 - " & ActiveDocument.Name
    Next section
End Sub
\\\`\\\`\\\`

### 邮件合并自动化
\\\`\\\`\\\`vba
Sub MailMergeAutomation()
    ActiveDocument.MailMerge.OpenDataSource _
        Name:="C:\\\\data.xlsx", _
        Connection:="Provider=Microsoft.ACE.OLEDB.12.0;Data Source=C:\\\\data.xlsx;"
    With ActiveDocument.MailMerge
        .Destination = wdSendToNewDocument
        .Execute
    End With
End Sub
\\\`\\\`\\\`

### 数据验证与交互
\\\`\\\`\\\`vba
Sub AddDataValidation()
    Dim rng As Range
    Set rng = Selection.Range
    With rng.DropDowns
        .Style = wdCombo
        .AddItem "选项一"
        .AddItem "选项二"
        .AddItem "选项三"
    End With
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

## 💡 实战进阶案例

### 案例四：自动生成周报
\\\`\\\`\\\`vba
Sub GenerateWeeklyReport()
    Dim doc As Document
    Set doc = ActiveDocument
    doc.Content.Text = ""
    doc.Content.InsertAfter "周报" & vbCr
    doc.Paragraphs(1).Range.Font.Size = 22
    doc.Paragraphs(1).Range.Font.Bold = True
    doc.Paragraphs(1).Range.ParagraphFormat.Alignment = wdAlignParagraphCenter
    Dim today As String
    today = Format(Date, "yyyy年mm月dd日")
    doc.Content.InsertAfter "报告日期: " & today & vbCr & vbCr
    doc.Content.InsertAfter "一、本周工作内容" & vbCr
    doc.Content.InsertAfter "1. 项目进展..." & vbCr
    doc.Content.InsertAfter vbCr & "二、存在的问题" & vbCr
    doc.Content.InsertAfter "1. 技术难题..." & vbCr
    doc.Content.InsertAfter vbCr & "三、下周计划" & vbCr
    doc.Content.InsertAfter "1. 继续推进..." & vbCr
    MsgBox "周报生成完成！", vbInformation
End Sub
\\\`\\\`\\\`

### 案例五：多文档批量处理
\\\`\\\`\\\`vba
Sub BatchProcessDocuments()
    Dim fileDialog As FileDialog
    Dim doc As Document
    Dim i As Integer
    Set fileDialog = Application.FileDialog(msoFileDialogFilePicker)
    With fileDialog
        .AllowMultiSelect = True
        .Filters.Clear
        .Filters.Add "Word 文档", "*.doc;*.docx"
        If .Show = -1 Then
            Application.ScreenUpdating = False
            For i = 1 To .SelectedItems.Count
                Set doc = Documents.Open(.SelectedItems(i))
                doc.Content.Font.Name = "宋体"
                doc.Save
                doc.Close
            Next i
            Application.ScreenUpdating = True
            MsgBox "批量处理完成！", vbInformation
        End If
    End With
End Sub
\\\`\\\`\\\`

## 📝 代码规范与最佳实践

### 命名约定
| 类型 | 前缀 | 示例 |
|------|------|------|
| 变量 | 类型前缀 | strName, intCount, blnFlag |
| 常量 | con | conMaxSize |
| 对象 | obj | objDoc |
| 集合 | col | colTables |

### 代码组织建议
1. 将相关过程组织在一起
2. 使用模块化结构（标准模块、类模块）
3. 添加充分的注释
4. 使用 Option Explicit 强制变量声明
5. 拆分长过程为小过程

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

### 性能优化清单
- [ ] 在循环外设置 ScreenUpdating = False
- [ ] 合理使用 With 语句减少对象引用
- [ ] 避免在循环中频繁访问集合对象
- [ ] 使用 Find/Replace 代替遍历查找
- [ ] 及时关闭不用的文档

## ✅ 学习检查清单
- [ ] 能够打开 VBA 编辑器并创建一个简单的宏
- [ ] 理解 WPS VBA 的 Application、Document、Range 对象
- [ ] 掌握 Selection 对象的常用操作
- [ ] 能够用 VBA 创建和操作表格
- [ ] 学会使用 Find/Replace 进行批量替换
- [ ] 理解文档事件的概念并能编写事件处理代码
- [ ] 掌握基本的错误处理和调试技巧
- [ ] 了解性能优化的基本原则
- [ ] 能够编写批量处理多文档的宏
- [ ] 掌握邮件合并和批注操作

## 🎯 练习任务
1. 编写一个宏，自动将文档中所有「标题2」样式的段落提取到新文档
2. 创建一个宏，在文档末尾插入一个 5 行 3 列的表格，并自动填入示例数据
3. 编写一个宏，实现文档打开时自动显示当前日期和作者信息
4. 使用 VBA 实现一个「查找并高亮所有关键词」的功能
5. 编写宏自动为文档添加页眉（左侧显示文档名，右侧显示页码）
6. 创建一个宏，将文档中所有超链接提取出来并保存到一个新文档
7. 编写宏批量处理选中的多个文档，统一设置格式
8. 实现一个带输入验证的数据录入表单
9. 编写宏自动从 Excel 数据源获取数据并填充到文档
10. 综合练习：创建一个完整的「会议纪要」模板，包含自动编号、日期填充、参与人表格、邮件合并等功能`,difficulty: 2,
                                                                status: 'PUBLISHED',
                                                                categoryId: 6,
                                                                tagIds: [15, 27, 65],
                                                                createdAt: Date.now() - 10 * 86400000,
                                                                updatedAt: Date.now() - 10 * 86400000
                                                            }`;

fs.writeFileSync('/workspace/expanded_1801.txt', content);
console.log('1801 done:', content.length);