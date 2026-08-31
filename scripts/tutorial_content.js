// Tutorial content for 1801-1805 (expanded) and 1901-1905 (new)
// Each tutorial has: id, title, summary, content, difficulty, categoryId, tagIds

const tutorials = [
  // ========== 1801: WPS 文字 VBA 自动化 (EXPANDED) ==========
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
    ' 第一个 VBA 宏 - 在文档中插入文本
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

### 工程资源管理器操作
| 操作 | 说明 |
|------|------|
| 插入模块 | 右键工程资源管理器 → 插入模块 |
| 插入类模块 | 右键工程资源管理器 → 插入类模块 |
| 添加用户窗体 | 右键工程资源管理器 → 插入用户窗体 |
| 导入文件 | 右键 → 导入文件（.bas/.cls/.frm） |
| 导出文件 | 右键模块 → 导出文件 |

### 代码窗口功能
| 功能 | 快捷键 | 说明 |
|------|--------|------|
| 自动完成 | Ctrl+Space | 弹出成员列表 |
| 快速信息 | Ctrl+I | 显示参数信息 |
| 插入常数 | Ctrl+Shift+I | 插入系统常量 |
| 注释/取消注释 | Ctrl+/ | 将代码标记为注释 |
| 缩进 | Tab | 增加代码缩进 |
| 取消缩进 | Shift+Tab | 减少代码缩进 |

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
    ' 获取应用信息
    MsgBox "WPS 版本: " & Application.Version
    MsgBox "用户名: " & Application.UserName

    ' 控制应用窗口
    Application.Visible = True
    Application.WindowState = wdWindowStateMaximize

    ' 屏幕更新控制（提升性能）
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

    ' 文档基本信息
    Debug.Print "文档名: " & doc.Name
    Debug.Print "路径: " & doc.FullName
    Debug.Print "字数: " & doc.Words.Count

    ' 保存和关闭
    doc.Save
    doc.Close SaveChanges:=wdSaveChanges

    ' 新建文档
    Dim newDoc As Document
    Set newDoc = Documents.Add
    newDoc.Content.Text = "新文档内容"
    newDoc.SaveAs2 "C:\\Reports\\NewDoc.docx"
End Sub
\\\`\\\`\\\`

### Range 对象
Range 是 VBA 中最常用的对象，代表文档中的一个连续区域。

\\\`\\\`\\\`vba
Sub RangeDemo()
    Dim rng As Range
    Set rng = ActiveDocument.Content

    ' 设置文本
    rng.Text = "这是示例文本。"

    ' 格式化
    rng.Font.Name = "宋体"
    rng.Font.Size = 12
    rng.Font.Bold = True
    rng.Font.Color = RGB(255, 0, 0)
    rng.ParagraphFormat.Alignment = wdAlignParagraphCenter

    ' 查找和替换
    Dim findRng As Range
    Set findRng = ActiveDocument.Content
    With findRng.Find
        .Text = "旧文本"
        .Replacement.Text = "新文本"
        .Execute Replace:=wdReplaceAll
    End With
End Sub
\\\`\\\`\\\`

### Selection 对象
\\\`\\\`\\\`vba
Sub SelectionDemo()
    ' 在当前光标位置插入内容
    Selection.InsertBefore "插入到前面的文本"
    Selection.InsertAfter "插入到后面的文本"

    ' 选择和操作
    Selection.WholeStory
    Selection.Font.Size = 14
    Selection.Font.Name = "微软雅黑"

    ' 操作光标
    Selection.MoveUp Unit:=wdLine, Count:=2
    Selection.MoveDown Unit:=wdLine, Count:=1
    Selection.HomeKey Unit:=wdLine
    Selection.EndKey Unit:=wdLine

    ' 插入特殊元素
    Selection.InsertBreak Type:=wdPageBreak
    Selection.InsertSymbol CharacterNumber:=65
End Sub
\\\`\\\`\\\`

### Paragraph 对象
\\\`\\\`\\\`vba
Sub ParagraphDemo()
    Dim para As Paragraph

    ' 遍历所有段落
    For Each para In ActiveDocument.Paragraphs
        Debug.Print para.Range.Text
        para.Range.Font.Size = 12
    Next para

    ' 添加新段落
    Dim newPara As Paragraph
    Set newPara = ActiveDocument.Paragraphs.Add
    newPara.Range.Text = "新段落内容"
    newPara.Format.Alignment = wdAlignParagraphLeft
    newPara.Format.SpaceBefore = 12
    newPara.Format.SpaceAfter = 6
End Sub
\\\`\\\`\\\`

### Table 对象
\\\`\\\`\\\`vba
Sub TableDemo()
    Dim tbl As Table

    ' 创建表格
    Set tbl = ActiveDocument.Tables.Add( _
        Range:=Selection.Range, _
        NumRows:=3, _
        NumColumns:=4)

    ' 设置表格样式
    tbl.Style = "网格型"
    tbl.Rows(1).HeadingFormat = True

    ' 填充表头
    Dim i As Integer
    For i = 1 To 4
        tbl.Cell(1, i).Range.Text = "列" & i
    Next i

    ' 填充数据
    Dim r As Integer, c As Integer
    For r = 2 To 3
        For c = 1 To 4
            tbl.Cell(r, c).Range.Text = r & "-" & c
        Next c
    Next r

    ' 格式化
    tbl.Borders.Enable = True
    tbl.Rows(1).Range.Font.Bold = True
    tbl.Rows(1).Range.Shading.BackgroundPatternColor = RGB(200, 200, 200)
End Sub
\\\`\\\`\\\`

## 🎨 常用自动化案例

### 案例一：批量设置标题格式
\\\`\\\`\\\`vba
Sub FormatAllHeadings()
    ' 批量将所有一级标题设置为标准格式
    Dim para As Paragraph
    For Each para In ActiveDocument.Paragraphs
        If para.Range.Style = "标题 1" Then
            para.Range.Font.Name = "黑体"
            para.Range.Font.Size = 16
            para.Range.Font.Bold = True
            para.Format.Alignment = wdAlignParagraphLeft
            para.Format.SpaceBefore = 24
            para.Format.SpaceAfter = 12
        End If
    Next para
    MsgBox "标题格式设置完成！", vbInformation
End Sub
\\\`\\\`\\\`

### 案例二：自动生成目录
\\\`\\\`\\\`vba
Sub GenerateTOC()
    ' 在文档开头插入自动目录
    Dim rng As Range
    Set rng = ActiveDocument.Range(0, 0)

    ' 插入目录标题
    rng.Text = "目 录" & vbCr
    rng.Font.Size = 18
    rng.Font.Bold = True

    ' 插入自动目录
    Set rng = ActiveDocument.Range( _
        Start:=Len("目 录" & vbCr), _
        End:=Len("目 录" & vbCr))

    ' 使用 InsertFile 方法或 Fields 集合
    ActiveDocument.TablesOfContents.Add _
        Range:=rng, _
        UseHeadingStyles:=True, _
        UpperHeadingLevel:=3, _
        LowerHeadingLevel:=1

    MsgBox "目录已生成！请更新域以显示页码。", vbInformation
End Sub
\\\`\\\`\\\`

### 案例三：批量替换文本
\\\`\\\`\\\`vba
Sub BatchReplace()
    ' 批量替换文档中的多处文本
    Dim findArr As Variant, replaceArr As Variant
    Dim i As Integer

    findArr = Array("公司A", "产品X", "日期占位符")
    replaceArr = Array("公司B", "产品Y", "2024年1月")

    For i = 0 To UBound(findArr)
        With Selection.Find
            .ClearFormatting
            .Replacement.ClearFormatting
            .Text = findArr(i)
            .Replacement.Text = replaceArr(i)
            .Forward = True
            .Wrap = wdFindContinue
            .Execute Replace:=wdReplaceAll
        End With
    Next i

    MsgBox "批量替换完成！", vbInformation
End Sub
\\\`\\\`\\\`

### 案例四：邮件合并自动化
\\\`\\\`\\\`vba
Sub MailMergeAutomation()
    ' 自动化邮件合并过程
    With ActiveDocument.MailMerge
        .MainDocumentType = wdFormLetters
        .OpenDataSource Name:="C:\\Data\\recipients.xlsx"

        ' 设置合并字段
        .Fields.Update

        ' 执行合并
        .Execute

        ' 保存结果
        .Destination = wdSendToNewDocument
        .Execute EndRecord:=True
    End With

    MsgBox "邮件合并完成！", vbInformation
End Sub
\\\`\\\`\\\`

### 案例五：智能文档模板
\\\`\\\`\\\`vba
Sub CreateSmartTemplate()
    ' 创建一个智能合同模板
    Dim doc As Document
    Set doc = Documents.Add

    ' 插入合同标题
    doc.Content.Text = "服务合同" & vbCr
    doc.Paragraphs(1).Alignment = wdAlignParagraphCenter

    ' 创建书签用于数据填充
    Dim rng As Range
    Set rng = doc.Range(doc.Content.End - 1, doc.Content.End - 1)
    rng.InsertAfter vbCr & vbCr & "甲方："
    Set rng = doc.Range(doc.Content.End - 1, doc.Content.End - 1)
    rng.InsertAfter "乙方："
    Set rng = doc.Range(doc.Content.End - 1, doc.Content.End - 1)
    rng.InsertAfter vbCr & vbCr & "签订日期："

    ' 添加书签
    doc.Bookmarks.Add "PartyA", doc.Paragraphs(3).Range
    doc.Bookmarks.Add "PartyB", doc.Paragraphs(4).Range
    doc.Bookmarks.Add "SignDate", doc.Paragraphs(6).Range

    ' 保存为模板
    doc.SaveAs2 "C:\\Templates\\SmartContract.docx", _
        FileFormat:=wdFormatXMLTemplate
End Sub
\\\`\\\`\\\`

### 案例六：批量处理多个文档
\\\`\\\`\\\`vba
Sub BatchProcessDocuments()
    ' 批量处理文件夹中的所有文档
    Dim folderPath As String
    Dim fileName As String
    Dim doc As Document
    
    folderPath = "C:\\Reports\\"  ' 注意末尾要有反斜杠
    fileName = Dir(folderPath & "*.docx")
    
    Application.ScreenUpdating = False
    
    Do While fileName <> ""
        ' 打开文档
        Set doc = Documents.Open(folderPath & fileName)
        
        ' 执行处理
        With doc.Content.Find
            .ClearFormatting
            .Replacement.ClearFormatting
            .Text = "旧公司名"
            .Replacement.Text = "新公司名"
            .Execute Replace:=wdReplaceAll
        End With
        
        ' 保存并关闭
        doc.Save
        doc.Close SaveChanges:=wdSaveChanges
        
        ' 获取下一个文件
        fileName = Dir()
    Loop
    
    Application.ScreenUpdating = True
    MsgBox "批量处理完成！", vbInformation
End Sub
\\\`\\\`\\\`

## 🎯 事件驱动编程

### 常用事件
| 事件 | 触发时机 | 典型应用 |
|------|----------|----------|
| Document_Open | 文档打开时 | 自动初始化、检查模板 |
| Document_Close | 文档关闭时 | 自动保存、清理临时数据 |
| Document_BeforeSave | 保存前 | 验证数据、添加水印 |
| Document_AfterSave | 保存后 | 同步到数据库 |
| Selection_Change | 光标移动时 | 智能提示、上下文菜单 |

### 文档事件示例
\\\`\\\`\\\`vba
' 在 ThisDocument 模块中编写
Private Sub Document_Open()
    ' 打开文档时自动执行
    MsgBox "欢迎使用本模板！" & vbCrLf & _
           "请按照提示填写相关内容。", _
           vbInformation, "欢迎"

    ' 检查必要的书签是否存在
    If Not BookmarkExists("作者信息") Then
        MsgBox "缺少「作者信息」标签，" & _
               "请确认模板完整性。", _
               vbExclamation
    End If
End Sub

Private Sub Document_BeforeSave(ByVal SaveAsUI As Boolean, _
    Cancel As Boolean)
    ' 保存前进行校验
    If SaveAsUI Then Exit Sub

    ' 检查文档是否已填写必要内容
    If Len(ActiveDocument.Content.Text) < 100 Then
        If MsgBox("文档内容较少，确定要保存吗？", _
            vbQuestion + vbYesNo) = vbNo Then
            Cancel = True
        End If
    End If
End Sub

Private Sub Document_Close()
    ' 关闭前自动清理
    Application.ScreenUpdating = True
End Sub
\\\`\\\`\\\`

### 使用 Selection_Change 事件
\\\`\\\`\\\`vba
Private Sub App_SelectionChange()
    ' 光标移动时触发
    Dim sel As Selection
    Set sel = Application.Selection
    
    ' 检查是否在特定书签位置
    Dim bm As Bookmark
    For Each bm In ActiveDocument.Bookmarks
        If sel.Range.InRange(bm.Range) Then
            ' 显示相应提示
            Select Case bm.Name
                Case "Title"
                    StatusBar = "请输入文档标题"
                Case "Author"
                    StatusBar = "请输入作者姓名"
                Case Else
                    StatusBar = ""
            End Select
            Exit Sub
        End If
    Next bm
End Sub
\\\`\\\`\\\`

## 🔧 错误处理与调试

### 错误处理基础
\\\`\\\`\\\`vba
Sub SafeOperation()
    On Error GoTo ErrorHandler

    ' 可能出错的代码
    Dim doc As Document
    Set doc = Documents.Open("C:\\Reports\\data.docx")
    ' ... 处理文档
    doc.Close SaveChanges:=False
    Exit Sub

ErrorHandler:
    MsgBox "错误 #" & Err.Number & ": " & _
           Err.Description, _
           vbCritical, "操作失败"
    If Not doc Is Nothing Then
        doc.Close SaveChanges:=False
    End If
End Sub
\\\`\\\`\\\`

### 错误处理模式
| 模式 | 说明 | 适用场景 |
|------|------|----------|
| On Error GoTo | 跳转到错误处理 | 过程级错误处理 |
| On Error Resume Next | 忽略错误继续执行 | 简单操作、非关键代码 |
| On Error GoTo 0 | 恢复默认行为 | 调试阶段 |

### 调试技巧
| 方法 | 说明 |
|------|------|
| 断点 (F9) | 代码执行到此处暂停 |
| 单步执行 (F8) | 逐行执行代码 |
| 过程单步 (Shift+F8) | 跳过过程调用 |
| 跳出 (Ctrl+Shift+F8) | 跳出当前过程 |
| 立即窗口 (Ctrl+G) | 执行临时代码、查看变量 |
| 监视窗口 | 实时监控变量值 |
| 本地窗口 | 查看当前过程的所有变量 |
| 调用堆栈 | 查看过程调用链 |

### 立即窗口常用命令
\\\`\\\`\\\`vba
' 在立即窗口中执行
? ActiveDocument.Name        ' 输出文档名
? ActiveDocument.Words.Count ' 输出字数
Selection.Font.Size = 14     ' 修改当前字号
ActiveDocument.Content.Delete ' 删除所有内容
\\\`\\\`\\\`

## ⚡ 性能优化

### 提升 VBA 执行效率
\\\`\\\`\\\`vba
Sub OptimizedOperations()
    ' 1. 关闭屏幕更新
    Application.ScreenUpdating = False

    ' 2. 禁用事件
    Application.EnableEvents = False

    ' 3. 使用 With 减少对象引用
    With ActiveDocument
        ' 批量操作
    End With

    ' 4. 一次性操作而非循环
    ' 5. 使用数组处理大量数据

    ' 恢复设置
    Application.ScreenUpdating = True
    Application.EnableEvents = True
End Sub
\\\`\\\`\\\`

### 性能优化技巧汇总
| 技巧 | 说明 | 效果 |
|------|------|------|
| 关闭 ScreenUpdating | 防止屏幕重绘 | 提升 50%+ |
| 关闭 EnableEvents | 阻止事件触发 | 提升 10-20% |
| 使用 With 块 | 减少对象解析 | 微优化 |
| 减少 .Select 选择 | 直接操作对象 | 显著提升 |
| 使用 Variant 数组 | 批量处理数据 | 大数据量提升巨大 |
| 合理使用范围 | 避免整文档操作 | 提升效率 |

### 优化示例：批量格式化
\\\`\\\`\\\`vba
Sub OptimizedFormatting()
    Application.ScreenUpdating = False
    Application.EnableEvents = False
    
    Dim para As Paragraph
    For Each para In ActiveDocument.Paragraphs
        If para.Range.Style = "正文" Then
            With para.Range.Font
                .Name = "宋体"
                .Size = 12
            End With
            With para.Format
                .SpaceBefore = 0
                .SpaceAfter = 6
                .LineSpacingRule = wdLineSpace1pt5
            End With
        End If
    Next para
    
    Application.ScreenUpdating = True
    Application.EnableEvents = True
End Sub
\\\`\\\`\\\`

## 📚 拓展阅读

### 常用 VBA 常量
| 常量 | 值 | 说明 |
|------|-----|------|
| wdFormatDocumentDefault | 16 | 默认文档格式 (.docx) |
| wdFormatText | 2 | 纯文本格式 |
| wdFormatHTML | 8 | HTML 格式 |
| wdAlignParagraphLeft | 0 | 左对齐 |
| wdAlignParagraphCenter | 1 | 居中对齐 |
| wdAlignParagraphRight | 2 | 右对齐 |
| wdAlignParagraphJustify | 3 | 两端对齐 |
| wdLineSpace1pt5 | 1 | 1.5 倍行距 |
| wdLineSpaceDouble | 2 | 2 倍行距 |
| wdLineSpaceExactly | 4 | 固定行距 |

### 常见问题解答
| 问题 | 解决方案 |
|------|----------|
| 宏运行时提示"文档受保护" | 检查文档保护设置，取消保护 |
| VBA 编辑器打不开 | 检查是否安装了 VBA 组件 |
| 宏被禁用 | 在「宏设置」中启用宏 |
| 运行速度慢 | 关闭 ScreenUpdating 和 EnableEvents |
| 类型不匹配 | 检查变量类型和对象类型是否匹配 |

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
7. 综合练习：创建一个「会议纪要」模板，包含自动编号、日期填充、参与人表格等功能`,
    difficulty: 2,
    categoryId: 6,
    tagIds: [15, 27, 65]
  },

  // ========== 1802: Power Query 数据处理 (EXPANDED) ==========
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
| 数据源 | 数据的原始来源（文件、数据库、Web 等） |
| M 语言 | Power Query 的公式语言 |
| 合并 | 将多个查询合并为一个 |
| 参数 | 可复用的值，使查询更灵活 |
| 加载 | 将查询结果输出到 WPS 表格 |

### 数据处理流程
\\\`\\\`\\\`
数据源 → 获取数据 → 清洗 → 转换 → 合并 → 加载
(Excel/CSV/DB)   (M语言)  (过滤/   (透视/   (到WPS
                          合并/    聚合)    表格)
                          拆分)
\\\`\\\`\\\`

### Power Query 编辑器界面
| 区域 | 功能 |
|------|------|
| 查询左侧列表 | 显示所有查询 |
| 预览区 | 显示当前查询的数据预览 |
| 应用步骤 | 显示已应用的转换步骤 |
| 公式栏 | 编辑 M 语言公式 |
| 功能区 | 数据转换操作按钮 |

## 📥 数据获取

### 从 Excel/CSV 获取
1. 打开 WPS 表格
2. 点击「数据」→「获取数据」→「自文件」
3. 选择「自 Excel 文件」或「自 CSV 文件」
4. 浏览并选择目标文件
5. 在导航器中选择要导入的工作表
6. 点击「转换数据」进入编辑器

### 从数据库获取
\\\`\\\`\\\`
支持的数据库类型：
- MySQL / PostgreSQL
- SQL Server
- Oracle
- MongoDB
- 其他 OLE DB / ODBC 数据源
\\\`\\\`\\\`

操作步骤：
1. 「数据」→「获取数据」→「自数据库」
2. 选择数据库类型
3. 输入服务器地址、数据库名、认证信息
4. 选择表或编写 SQL 查询
5. 加载数据到 Power Query 编辑器

### 从 Web/API 获取
1. 「数据」→「获取数据」→「自 Web」
2. 输入 URL（支持 REST API）
3. Power Query 自动解析 JSON/XML 响应
4. 展开嵌套数据结构

### 从其他数据源获取
| 数据源 | 方法 | 说明 |
|--------|------|------|
| 文件夹 | 自文件 → 自文件夹 | 批量处理同类型文件 |
| SharePoint | 自 SharePoint Online | 云端数据 |
| Salesforce | 自在线服务 | CRM 数据 |
| Facebook 广告 | 自在线服务 | 营销数据 |
| 空白查询 | 空白查询 | 手工输入数据 |

## 🔧 数据清洗

### 常用清洗操作
| 操作 | 说明 | M 函数 |
|------|------|--------|
| 删除空行 | 移除全空行 | Table.SelectRows |
| 填充缺失值 | 用指定值填充空单元格 | Table.FillColumn |
| 去除重复 | 删除重复行 | Table.Distinct |
| 类型转换 | 修改列数据类型 | Table.TransformColumnTypes |
| 重命名列 | 批量修改列名 | Table.RenameColumns |
| 选择列 | 保留/删除指定列 | Table.SelectColumns |
| 排序 | 按列排序 | Table.Sort |
| 筛选 | 按条件筛选行 | Table.SelectRows |

### 清洗实战示例
\\\`\\\`\\\`powerquery
' 删除空行
= Table.SelectRows(源, each not List.IsEmpty(
    List.Transform(Table.ColumnNames(源), 
        (col) => Record.Field(_, col)),
    each _ <> null and _ <> ""))

' 填充缺失值（向下填充）
= Table.FillColumn(已更改的类型, {"部门", "负责人"})

' 用默认值填充
= Table.ReplaceValue(已填充的向下填充, 
    null, 0, Replacer.ReplaceValue, {"销售额"})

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

' 提取子串
= Table.AddColumn(源, "年份", 
    each Text.Start(CStr([日期]), 4), type text)

' 去除空格
= Table.TransformColumns(源, {
    {"姓名", Text.Trim},
    {"地址", Text.Trim}
})
\\\`\\\`\\\`

### 处理日期数据
\\\`\\\`\\\`powerquery
' 日期拆分
= Table.AddColumn(源, "年", 
    each Date.Year([日期]), type int32)
= Table.AddColumn(源, "月", 
    each Date.Month([日期]), type int32)
= Table.AddColumn(源, "季度", 
    each Date.QuarterOfYear([日期]), type int32)

' 日期差值
= Table.AddColumn(源, "天数差", 
    each Duration.Days([结束日期] - [开始日期]), type int32)

' 格式化日期
= Table.AddColumn(源, "格式化日期", 
    each Date.ToText([日期], [Format="yyyy-MM-dd"]), type text)
\\\`\\\`\\\`

### 处理空值和异常值
\\\`\\\`\\\`powerquery
' 填充空值
= Table.FillColumn(源, {"列A", "列B"})

' 用默认值替换 null
= Table.ReplaceValue(源, null, 0, 
    Replacer.ReplaceValue, {"数值列"})

' 删除包含空值的行
= Table.SelectRows(源, each 
    [列A] <> null and [列B] <> null)

' 替换错误值
= Table.ReplaceErrorValues(源, 
    {"数值列", 999})
\\\`\\\`\\\`

## 🔄 数据转换

### 筛选和排序
\\\`\\\`\\\`powerquery
' 筛选行
= Table.SelectRows(源, each [销售额] > 10000)

' 多条件筛选
= Table.SelectRows(源, each 
    [部门] = "销售部" and [销售额] > 5000)

' 文本包含筛选
= Table.SelectRows(源, each 
    Text.Contains([产品名称], "手机"))

' 排序
= Table.Sort(源, {
    {"销售额", Order.Descending},
    {"日期", Order.Ascending}
})
\\\`\\\`\\\`

### 分组聚合
\\\`\\\`\\\`powerquery
' 按部门分组，计算销售总额和平均额
= Table.Group(源, {"部门"}, {
    {"总销售额", each List.Sum([销售额]), type number},
    {"平均销售额", each List.Average([销售额]), type number},
    {"记录数", each Table.RowCount(_), type int64}
})

' 多列分组
= Table.Group(源, {"部门", "地区"}, {
    {"销售汇总", (t) => 
        [总数量=List.Sum(t[数量]), 
         总金额=List.Sum(t[金额])], 
    type record}
})
\\\`\\\`\\\`

### 透视列
\\\`\\\`\\\`powerquery
' 将行转列（透视）
= Table.Pivot(源, List.Distinct(源[季度]), 
    "季度", "销售额", List.Sum)

' 将列转行（逆透视）
= Table.Unpivot(源, {"Q1", "Q2", "Q3", "Q4"}, 
    "季度", "销售额")
\\\`\\\`\\\`

### 自定义列和条件列
\\\`\\\`\\\`powerquery
' 添加自定义列
= Table.AddColumn(源, "状态", 
    each if [销售额] > 10000 then "优秀"
         else if [销售额] > 5000 then "良好"
         else "待提升", 
    type text)

' 添加条件列
= Table.AddColumn(源, "等级", 
    each if [分数] >= 90 then "A"
         else if [分数] >= 80 then "B"
         else if [分数] >= 60 then "C"
         else "D",
    type text)

' 添加索引列
= Table.AddIndexColumn(源, "序号", 1, 1)
\\\`\\\`\\\`

## 🔗 数据合并

### 追加查询（纵向合并）
场景：将多个格式相同的表合并为一个大表。

操作步骤：
1. 在 Power Query 编辑器中点击「追加查询」
2. 选择「将三个表追加」（或将查询追加为新查询）
3. 选择要合并的表
4. 系统自动对齐列，缺失列填充 null

\\\`\\\`\\\`powerquery
' M 语言示例
= Table.Combine({表1, 表2, 表3})
\\\`\\\`\\\`

### 合并查询（横向关联）
场景：类似 SQL JOIN，将两个表按关联字段合并。

\\\`\\\`\\\`powerquery
' 左连接
= Table.NestedJoin(订单表, {"客户ID"}, 
    客户表, {"客户ID"}, "客户数据", JoinKind.LeftOuter)

' 展开关联数据
= Table.ExpandTableColumn(已合并的查询, 
    "客户数据", {"客户名称", "地区"}, {"客户名称", "地区"})

' 各种连接类型
| 类型 | 说明 |
|------|------|
| LeftOuter | 左表全部 + 右表匹配 |
| RightOuter | 右表全部 + 左表匹配 |
| FullOuter | 两表全部 |
| Inner | 仅匹配行 |
| LeftAnti | 左表中不匹配的行 |
| RightAnti | 右表中不匹配的行 |
\\\`\\\`\\\`

## ⚙️ 高级技巧

### 参数化查询
创建参数使查询更灵活：

\\\`\\\`\\\`powerquery
' 创建参数
参数 = "2024" meta [IsParameterQuery=true, 
    Type="text", IsParameterQueryRequired=true]

' 在查询中使用参数
= Table.SelectRows(源, each 
    Text.Start(CStr([日期]), 4) = 参数)
\\\`\\\`\\\`

### 自定义函数
\\\`\\\`\\\`powerquery
' 创建自定义函数
(inputDate as date) as text =>
let
    year = Date.Year(inputDate),
    month = Date.Month(inputDate),
    result = Text.From(year) & "-" & 
        (if month < 10 then "0" else "") & 
        Text.From(month)
in
    result

' 使用函数
= Table.AddColumn(源, "年月", 
    each fnGetYearMonth([日期]), type text)
\\\`\\\`\\\`

### 处理多文件
场景：批量处理同一文件夹下的多个文件。

\\\`\\\`\\\`powerquery
' 获取文件夹中所有文件
= Folder.Files("C:\\Data\\Reports")

' 过滤 Excel 文件
= Table.SelectRows(源, each 
    [Extension] = ".xlsx")

' 批量读取并合并
= Table.Combine(
    Table.AddColumn(过滤后的数据, 
        "工作表数据", 
        each Excel.WorkbookContent([Content], true)
    )
)
\\\`\\\`\\\`

### 错误处理
\\\`\\\`\\\`powerquery
' 容错处理
= try Table.TransformColumnTypes(源, {{"日期", type date}}) 
    otherwise (Table.AddColumn(源, "错误", each "转换失败"))

' 忽略错误行
= Table.RemoveRowsWithErrors(源, {"日期", "销售额"})
\\\`\\\`\\\`

## 📊 实战案例

### 案例一：销售数据清洗与汇总
1. 导入销售数据 Excel 文件
2. 删除空行和多余列
3. 转换日期和数值类型
4. 按部门/地区分组汇总
5. 合并客户信息表
6. 加载到 WPS 表格生成报表

### 案例二：多表数据合并
1. 获取 12 个月的销售数据
2. 使用「追加查询」合并为年度数据
3. 统一列名和数据类型
4. 添加月份标识列
5. 创建数据透视表分析

### 案例三：从 API 获取实时数据
1. 调用天气 API 获取数据
2. 解析 JSON 响应
3. 展开嵌套结构
4. 清洗和格式化数据
5. 可视化展示

### 案例四：财务数据自动化
1. 从财务系统导出 CSV
2. 自动识别科目类型
3. 按部门/科目汇总
4. 生成标准财务报表
5. 设置定时刷新

## 🔍 M 语言速查

### 常用 M 函数
| 类别 | 函数 | 说明 |
|------|------|------|
| 表操作 | Table.SelectRows | 筛选行 |
| 表操作 | Table.TransformColumns | 转换列 |
| 表操作 | Table.Group | 分组聚合 |
| 表操作 | Table.Sort | 排序 |
| 表操作 | Table.Join | 合并表 |
| 文本 | Text.Trim | 去除空格 |
| 文本 | Text.Split | 分割文本 |
| 日期 | Date.Year | 提取年份 |
| 日期 | Date.Month | 提取月份 |
| 数值 | List.Sum | 求和 |
| 数值 | List.Average | 平均 |

## ✅ 学习检查清单
- [ ] 理解 Power Query 的数据处理流程
- [ ] 能够从 Excel/CSV 导入数据
- [ ] 掌握常用的数据清洗操作
- [ ] 学会使用 M 语言编写转换逻辑
- [ ] 能够合并多个查询（追加和关联）
- [ ] 理解分组聚合和透视操作
- [ ] 了解参数化查询和自定义函数
- [ ] 知道如何批量处理多个文件

## 🎯 练习任务
1. 导入一个销售数据 Excel 文件，清洗后按部门分组统计销售额
2. 创建一个查询，合并 3 个格式相同的月度数据表
3. 从天气 API 获取 JSON 数据并解析成表格
4. 使用 Power Query 将一个宽表转换为长表（逆透视）
5. 创建参数化查询，按年份筛选数据
6. 批量读取一个文件夹下的所有 CSV 文件并合并
7. 综合练习：从多个数据源获取数据，清洗、合并、汇总后生成年度报表`,
    difficulty: 2,
    categoryId: 6,
    tagIds: [16, 25, 65]
  },

  // ========== 1803: WPS 演示高级动画 (EXPANDED) ==========
  {
    id: 1803,
    title: 'WPS 演示高级动画',
    summary: 'WPS 演示高级动画效果设计、触发器控制、路径动画与交互式演示实战。',
    content: `# WPS 演示高级动画

## 🎯 学习目标
- 掌握 WPS 演示中的高级动画类型和效果
- 学会使用触发条件创建交互式演示
- 理解路径动画的设计与自定义路径编辑
- 能够为不同元素搭配合理的动画节奏
- 了解动画模板的创建与复用

## 📖 动画基础回顾

### 动画类型
| 类型 | 说明 | 适用场景 |
|------|------|----------|
| 进入 | 元素出现时的效果 | 标题、内容依次出现 |
| 强调 | 元素突出显示 | 重点标注、提醒注意 |
| 退出 | 元素消失时的效果 | 过渡切换、替换内容 |
| 路径 | 元素沿轨迹移动 | 流程演示、移动展示 |

### 添加动画
1. 选中要添加动画的元素
2. 点击「动画」→「添加动画」
3. 选择合适的动画效果
4. 设置开始方式和时长

### 动画基本设置
| 设置项 | 说明 | 可选值 |
|--------|------|--------|
| 开始方式 | 触发动画的条件 | 单击时/与上一同时/上一之后 |
| 持续时间 | 动画播放时长 | 0.1-10秒 |
| 延迟 | 动画开始前等待 | 0-100秒 |
| 顺序 | 动画在序列中的位置 | 由动画窗格控制 |

## 🎬 高级进入动画

### 常用高级进入效果
| 效果 | 参数建议 | 适用场景 |
|------|----------|----------|
| 淡入 | 时长 0.5s | 正式场景、商务演示 |
| 擦除 | 方向自左/底部 | 时间线、流程图 |
| 缩放 | 放大/缩小 | 强调关键数据 |
| 飞入 | 自底部/左侧 | 列表项依次出现 |
| 展开 | 方向设置 | 层级结构展示 |
| 浮现 | 透明度渐变 | 图片展示 |
| 翻转 | 3D 翻转效果 | 卡片展示 |
| 旋转 | 旋转进入 | 标志、图标展示 |

### 批量设置动画
1. 选中多个元素（Ctrl 点击或框选）
2. 「动画」→「添加动画」
3. 统一设置进入效果
4. 使用「动画刷」复制动画到其他元素

### 动画窗格操作
| 操作 | 说明 |
|------|------|
| 调整顺序 | 拖动改变动画执行顺序 |
| 设置触发 | 右键 → 计时 → 触发器 |
| 删除动画 | 右键 → 删除 |
| 预览 | 点击播放按钮预览效果 |
| 高级设置 | 右键 → 效果选项 |

## ⚡ 强调动画

### 常用强调效果
| 效果 | 说明 | 适用场景 |
|------|------|----------|
| 放大/缩小 | 元素尺寸变化 | 数据强调 |
| 颜色脉冲 | 颜色渐变脉冲 | 状态指示 |
| 闪烁 | 元素快速闪烁 | 紧急提示 |
| 摇摆 | 元素左右摆动 | 引起注意 |
| 波浪 | 产生涟漪效果 | 背景装饰 |
| 加深 | 颜色加深 | 重点标注 |
| 加粗 | 线条加粗 | 文字强调 |
| 彩色脉冲 | 颜色循环变化 | 多彩展示 |

### 组合强调动画
为一个元素添加多个强调动画：
1. 选中元素
2. 「添加动画」→ 选择第一个强调效果
3. 再次点击「添加动画」→ 选择第二个效果
4. 调整每个动画的触发条件

### 高级强调设置
\\\`\\\`\\\`
选项：
- 效果：设置动画参数（如放大比例、颜色）
- 计时：设置持续时间、延迟、重复次数
- 触发器：设置触发条件
- 动画顺序：调整播放顺序
\\\`\\\`

## 🚪 退出动画

### 高级退出效果
| 效果 | 说明 | 适用场景 |
|------|------|----------|
| 淡出 | 逐渐消失 | 平滑过渡 |
| 飞出 | 向指定方向飞出 | 内容替换 |
| 折叠 | 向上折叠消失 | 层级收起 |
| 移动路径 | 沿路径移出 | 引导视线 |
| 消失 | 瞬间消失 | 快速切换 |
| 收缩 | 缩小消失 | 元素替换 |
| 翻出 | 翻转消失 | 3D 效果 |

### 进入+退出组合
场景：点击一个按钮让文字出现，再点击让它消失。
1. 为文字添加「进入」动画（淡入）
2. 再添加「退出」动画（淡出）
3. 分别设置触发条件

## 🗺️ 路径动画

### 内置路径
| 路径类型 | 说明 |
|----------|------|
| 直线 | 元素沿直线移动 |
| 曲线 | 元素沿贝塞尔曲线移动 |
| 圆形 | 元素沿圆周运动 |
| 形 | 元素按特定形状移动 |
| 自定义 | 手动绘制路径 |

### 创建路径动画
1. 选中元素
2. 「添加动画」→「其他运动路径」
3. 选择路径类型
4. 拖动路径的起点和终点调整轨迹
5. 设置动画时长和重复次数

### 自定义路径
1. 「添加动画」→「自定义路径」
2. 在画布上点击创建路径起点
3. 拖动绘制路径（双击结束）
4. 调整路径细节
5. 设置为平滑曲线

### 路径动画高级设置
\\\`\\\`
选项：
- 路径方向：水平/垂直/自定义
- 路径长度：起点到终点的距离
- 自动翻转：元素跟随路径方向旋转
- 重复次数：1/2/3/无限
- 来回：到终点后返回起点
- 锁定：锁定路径位置
\\\`\\\`

## 🎯 触发条件

### 触发方式
| 触发方式 | 说明 |
|----------|------|
| 单击时 | 点击元素时触发（默认） |
| 与上一动画同时 | 自动与前一动画同步 |
| 上一动画之后 | 前一动画完成后自动开始 |
| 触发器 | 点击指定元素时触发 |
| 媒体播放时 | 音频/视频播放时触发 |
| 页面切换时 | 幻灯片切换时触发 |

### 使用触发器创建交互
场景：点击「下一页」按钮切换内容。

操作步骤：
1. 在幻灯片中添加按钮形状
2. 为要显示的内容添加进入动画
3. 为内容添加退出动画
4. 打开「动画窗格」
5. 选中动画 → 右键 →「计时」
6. 点击「触发器」→「单击下列对象时启动效果」
7. 选择按钮作为触发对象

### 多触发器交互
场景：创建一个交互式目录。
1. 创建目录按钮
2. 为每个目标元素添加动画
3. 设置每个动画的触发条件为对应按钮
4. 添加返回按钮和返回动画

### 高级触发器技巧
- 使用透明按钮覆盖在图片上实现热点区域
- 使用形状作为隐藏的触发器
- 组合多个触发器实现复杂交互
- 使用「媒体播放时」触发实现音画同步

## 🎨 动画节奏设计

### 时间轴协调
| 设置 | 建议值 | 说明 |
|------|--------|------|
| 进入动画时长 | 0.3-0.8s | 不要太快也不要太慢 |
| 强调动画时长 | 0.5-1.0s | 给观众足够反应时间 |
| 退出动画时长 | 0.3-0.5s | 快速切换 |
| 动画间延迟 | 0.2-0.5s | 留出阅读时间 |
| 幻灯片切换 | 0.5s | 统一风格 |

### 动画顺序编排
1. 打开「动画窗格」查看所有动画
2. 拖动调整动画执行顺序
3. 设置每个动画的触发方式
4. 使用「重新排序」按钮微调
5. 预览并调整节奏

### 设计原则
| 原则 | 说明 |
|------|------|
| 一致性 | 全篇动画风格统一 |
| 简洁性 | 同一页面动画不超过 3 种 |
| 逻辑性 | 动画顺序符合内容逻辑 |
| 适度性 | 不过度使用动画效果 |
| 平衡性 | 进入/退出动画风格搭配 |

## 🎬 实战案例

### 案例一：公司介绍演示
1. 首页：标题淡入 + 副标题擦除 + Logo 缩放
2. 目录页：依次飞入 + 当前项强调
3. 内容页：要点逐条出现 + 图表动画
4. 结束页：文字淡出 + Logo 浮现

### 案例二：产品发布演示
1. 产品页：产品图片从不同方向飞入
2. 特性展示：点击按钮展示对应特性
3. 数据展示：数字从 0 增长到目标值
4. 流程演示：路径动画展示工作流程

### 案例三：培训课件
1. 章节封面：标题旋转飞入
2. 知识点页：要点逐条淡入
3. 互动环节：触发器点击显示答案
4. 总结页：内容汇总展开

### 案例四：数据报告演示
1. 封面页：标题和数据同时淡入
2. 图表页：图表元素逐项出现
3. 结论页：关键词强调动画
4. 结束页：所有元素同时淡出

## 🔧 动画调试技巧

### 常用调试方法
| 方法 | 说明 |
|------|------|
| 预览 | 点击「预览」按钮查看当前页动画 |
| 计时 | 在「计时」对话框精确设置时间 |
| 动画刷 | 复制动画设置到其他元素 |
| 选择窗格 | 查看和选择隐藏元素 |
| 网格线 | 对齐动画路径的起点和终点 |
| 对齐工具 | 精确对齐元素位置 |

### 常见问题
| 问题 | 解决方案 |
|------|----------|
| 动画顺序错误 | 在动画窗格中拖动调整 |
| 动画不同步 | 检查触发条件和延迟设置 |
| 元素位置偏移 | 使用对齐工具精确对齐 |
| 路径不连贯 | 使用自定义路径重新绘制 |
| 动画太乱 | 简化动画效果，减少数量 |
| 触发器不工作 | 检查触发对象是否正确 |

## ✅ 学习检查清单
- [ ] 掌握四种动画类型的使用场景
- [ ] 能够为元素添加强大的进入和退出动画
- [ ] 理解路径动画并能创建自定义路径
- [ ] 学会使用触发器创建交互式演示
- [ ] 掌握动画节奏的协调和控制
- [ ] 能够设计出风格统一的动画演示
- [ ] 了解动画调试的常用技巧

## 🎯 练习任务
1. 创建一页产品介绍幻灯片，为标题、图片、描述文字分别添加协调的进入动画
2. 设计一个交互式目录页，点击目录项跳转到对应内容并显示
3. 使用路径动画制作一个流程图演示，让箭头沿流程方向移动
4. 为一个数据展示页面添加强调动画，让关键数字突出显示
5. 创建一个包含进入、强调、退出三种动画的完整演示文稿
6. 制作一个问答互动页，点击问题显示答案
7. 综合练习：设计一份公司年度汇报演示，包含完整的动画设计方案`,
    difficulty: 2,
    categoryId: 6,
    tagIds: [17, 65]
  },

  // ========== 1804: WPS VBA 高级编程 (EXPANDED) ==========
  {
    id: 1804,
    title: 'WPS VBA 高级编程',
    summary: 'VBA 高级编程技巧：类模块、API 调用、事件编程、数据结构与算法实战。',
    content: `# WPS VBA 高级编程

## 🎯 学习目标
- 掌握 VBA 类模块的创建和使用
- 学会调用 Windows API 扩展 VBA 功能
- 深入理解 VBA 事件和消息处理机制
- 能够在 VBA 中使用高级数据结构
- 了解 VBA 代码的架构设计和工程化实践

## 🧱 类模块编程

### 类基础
类模块是 VBA 中实现面向对象编程的核心机制。

创建类模块：
1. VBA 编辑器 → 插入 → 类模块
2. 设置类名称（如 clsEmployee）
3. 定义类的属性和方法

### 类的属性
\\\`\\\`\\\`vba
' clsEmployee 类模块

Private m_Name As String
Private m_Age As Integer
Private m_Salary As Double

' 属性 - Let（写入）
Public Property Let Name(ByVal vValue As String)
    If Len(vValue) = 0 Then
        Err.Raise vbObjectError + 1001, , "姓名不能为空"
    End If
    m_Name = vValue
End Property

' 属性 - Get（读取）
Public Property Get Name() As String
    Name = m_Name
End Property

' 属性 - Age（只读）
Public Property Get Age() As Integer
    Age = m_Age
End Property

' 属性 - Salary（带验证）
Public Property Let Salary(ByVal vValue As Double)
    If vValue < 0 Then
        Err.Raise vbObjectError + 1002, , "薪资不能为负"
    End If
    m_Salary = vValue
End Property

Public Property Get Salary() As Double
    Salary = m_Salary
End Property
\\\`\\\`\\\`

### 类的方法
\\\`\\\`\\\`vba
' clsEmployee 类的方法

' 初始化
Private Sub Class_Initialize()
    m_Name = ""
    m_Age = 0
    m_Salary = 0
    Debug.Print "新员工对象已创建"
End Sub

' 销毁
Private Sub Class_Terminate()
    Debug.Print "员工对象已销毁"
End Sub

' 方法 - 涨薪
Public Sub RaiseSalary(ByVal pPercent As Double)
    If pPercent <= 0 Then
        Err.Raise vbObjectError + 1003, , "涨幅必须为正"
    End If
    m_Salary = m_Salary * (1 + pPercent)
End Sub

' 方法 - 显示信息
Public Function DisplayInfo() As String
    DisplayInfo = "姓名: " & m_Name & vbCrLf & _
        "年龄: " & m_Age & vbCrLf & _
        "薪资: " & Format(m_Salary, "#,##0.00")
End Function
\\\`\\\`\\\`

### 使用类
\\\`\\\`\\\`vba
Sub TestClass()
    ' 创建对象
    Dim emp As clsEmployee
    Set emp = New clsEmployee

    ' 设置属性
    emp.Name = "张三"
    emp.Age = 28
    emp.Salary = 8000

    ' 调用方法
    emp.RaiseSalary 0.1
    MsgBox emp.DisplayInfo

    ' 使用集合管理多个对象
    Dim employees As New Collection
    Dim e As clsEmployee

    Set e = New clsEmployee
    e.Name = "李四": e.Salary = 10000
    employees.Add e, Key:=e.Name

    Set e = New clsEmployee
    e.Name = "王五": e.Salary = 12000
    employees.Add e, Key:=e.Name

    ' 遍历集合
    Dim item As Variant
    For Each item In employees
        Debug.Print item.DisplayInfo
    Next item

    ' 清理
    Set employees = Nothing
End Sub
\\\`\\\`\\\`

### 类的继承和多态
VBA 不支持真正的继承，但可以通过接口实现多态。

\\\`\\\`\\\`vba
' 接口类模块（IShape）
Public Area As Double
Public Perimeter As Double

' 实现类 - 矩形
' clsRectangle
Implements IShape

Private m_Width As Double
Private m_Height As Double

Public Sub Init(ByVal w As Double, ByVal h As Double)
    m_Width = w
    m_Height = h
End Sub

Private Property Get IShape_Area() As Double
    IShape_Area = m_Width * m_Height
End Property

Private Property Get IShape_Perimeter() As Double
    IShape_Perimeter = 2 * (m_Width + m_Height)
End Property
\\\`\\\`\\\`

## 🔌 Windows API 调用

### API 基础
Windows API 是操作系统提供的函数接口，可以扩展 VBA 的能力。

声明 API 函数：
\\\`\\\`\\\`vba
' 在模块顶部声明
#If VBA7 Then
    Public Declare PtrSafe Function GetWindowText Lib "user32" _
        Alias "GetWindowTextA" (ByVal hwnd As LongPtr, _
        ByVal lpString As String, ByVal cch As Long) As Long
#Else
    Public Declare Function GetWindowText Lib "user32" _
        Alias "GetWindowTextA" (ByVal hwnd As Long, _
        ByVal lpString As String, ByVal cch As Long) As Long
#End If
\\\`\\\`\\\`

### 常用 API 示例

#### 1. 获取窗口标题
\\\`\\\`\\\`vba
Public Declare Function GetActiveWindow Lib "user32" () As Long
Public Declare Function GetWindowText Lib "user32" _
    (ByVal hwnd As Long, ByVal lpString As String, ByVal cch As Long) As Long

Sub GetActiveWindowTitle()
    Dim hwnd As Long
    Dim sTitle As String
    Dim nLength As Long

    hwnd = GetActiveWindow()
    sTitle = String(255, Chr(0))
    nLength = GetWindowText(hwnd, sTitle, 255)
    sTitle = Left(sTitle, nLength)

    MsgBox "当前活动窗口: " & sTitle
End Sub
\\\`\\\`\\\`

#### 2. 播放声音
\\\`\\\`\\\`vba
Public Declare Function Beep Lib "kernel32" _
    (ByVal dwFreq As Long, ByVal dwDuration As Long) As Long

Public Declare Function PlaySound Lib "winmm" _
    Alias "PlaySoundA" (ByVal lpszName As String, _
    ByVal hModule As Long, ByVal dwFlags As Long) As Long

Sub PlayNotification()
    ' 播放提示音
    Beep 800, 200  ' 频率 800Hz，持续 200ms

    ' 播放 WAV 文件
    PlaySound "C:\\Sounds\\notify.wav", 0, 0
End Sub
\\\`\\\`\\\`

#### 3. 读写注册表
\\\`\\\`\\\`vba
Public Declare Function RegOpenKey Lib "advapi32.dll" _
    Alias "RegOpenKeyA" (ByVal hKey As Long, _
    ByVal lpSubKey As String, phkResult As Long) As Long

Public Declare Function RegSetValueEx Lib "advapi32.dll" _
    Alias "RegSetValueExA" (ByVal hKey As Long, _
    ByVal lpValueName As String, ByVal Reserved As Long, _
    ByVal dwType As Long, lpData As Any, cbData As Long) As Long

Public Const HKEY_CURRENT_USER = &H80000001
Public Const REG_SZ = 1

Sub SaveToRegistry(ByVal sKey As String, ByVal sValue As String)
    Dim hKey As Long
    Dim lResult As Long

    lResult = RegOpenKey(HKEY_CURRENT_USER, _
        "Software\\MyApp", hKey)
    If lResult = 0 Then
        RegSetValueEx hKey, sKey, 0, REG_SZ, _
            ByVal sValue, Len(sValue)
    End If
End Sub
\\\`\\\`\\\`

#### 4. 创建快捷方式
\\\`\\\`\\\`vba
Sub CreateShortcut(ByVal sTargetPath As String, _
    ByVal sShortcutPath As String, _
    ByVal sDescription As String)
    Dim oShell As Object
    Dim oLink As Object

    Set oShell = CreateObject("WScript.Shell")
    Set oLink = oShell.CreateShortcut(sShortcutPath)

    oLink.TargetPath = sTargetPath
    oLink.Description = sDescription
    oLink.WorkingDirectory = Left(sTargetPath, _
        InStrRev(sTargetPath, "\"))
    oLink.Save
End Sub
\\\`\\\`\\\`

#### 5. 发送邮件
\\\`\\\`\\\`vba
Sub SendEmail(ByVal sTo As String, ByVal sSubject As String, _
    ByVal sBody As String, Optional sAttachment As String)
    Dim oOutlook As Object
    Dim oMail As Object

    Set oOutlook = CreateObject("Outlook.Application")
    Set oMail = oOutlook.CreateItem(0)

    oMail.To = sTo
    oMail.Subject = sSubject
    oMail.Body = sBody

    If Len(sAttachment) > 0 Then
        oMail.Attachments.Add sAttachment
    End If

    oMail.Display
End Sub
\\\`\\\`\\\`

## 📚 高级数据结构

### 动态数组
\\\`\\\`\\\`vba
Sub DynamicArray()
    Dim arr() As String
    Dim n As Long

    ' 初始分配
    ReDim arr(1 To 5)
    arr(1) = "第一项"
    arr(2) = "第二项"

    ' 扩展保留原值
    ReDim Preserve arr(1 To 10)
    arr(6) = "新元素"

    ' 使用数组
    For n = 1 To UBound(arr)
        If Len(arr(n)) > 0 Then
            Debug.Print arr(n)
        End If
    Next n
End Sub
\\\`\\\`\\\`

### 集合 (Collection)
\\\`\\\`\\\`vba
Sub CollectionDemo()
    Dim col As New Collection
    Dim i As Variant

    ' 添加元素
    col.Add "苹果", "fruit_1"
    col.Add "香蕉", "fruit_2"
    col.Add "橙子", "fruit_3"

    ' 按 Key 访问
    Debug.Print col("fruit_2")  ' 香蕉

    ' 遍历
    For Each i In col
        Debug.Print i
    Next i

    ' 删除
    col.Remove "fruit_1"
    col.Remove 2

    ' 统计
    Debug.Print "元素数量: " & col.Count
End Sub
\\\`\\\`\\\`

### 字典 (Dictionary)
\\\`\\\`\\\`vba
Sub DictionaryDemo()
    Dim dict As Object
    Set dict = CreateObject("Scripting.Dictionary")

    ' 添加键值对
    dict.Add "姓名", "张三"
    dict.Add "年龄", 28
    dict.Add "城市", "北京"

    ' 访问值
    Debug.Print dict("姓名")

    ' 修改值
    dict("年龄") = 29

    ' 检查键是否存在
    If dict.Exists("电话") Then
        Debug.Print dict("电话")
    Else
        Debug.Print "电话不存在"
    End If

    ' 遍历
    Dim key As Variant
    For Each key In dict.Keys
        Debug.Print key & ": " & dict(key)
    Next key

    ' 删除
    dict.Remove "城市"
End Sub
\\\`\\\`\\\`

### 栈和队列
\\\`\\\`\\\`vba
' 使用数组实现栈
Class clsStack
    Private m_Data() As Variant
    Private m_Count As Long

    Private Sub Class_Initialize()
        m_Count = 0
        ReDim m_Data(1 To 100)
    End Sub

    Public Sub Push(ByVal vValue As Variant)
        m_Count = m_Count + 1
        If m_Count > UBound(m_Data) Then
            ReDim Preserve m_Data(1 To UBound(m_Data) * 2)
        End If
        m_Data(m_Count) = vValue
    End Sub

    Public Function Pop() As Variant
        If m_Count > 0 Then
            Pop = m_Data(m_Count)
            m_Count = m_Count - 1
        End If
    End Function

    Public Function Peek() As Variant
        If m_Count > 0 Then
            Peek = m_Data(m_Count)
        End If
    End Function

    Public Property Get Count() As Long
        Count = m_Count
    End Property
End Class
\\\`\\\`\\\`

## 🏛️ 代码架构设计

### 模块化设计
| 模块类型 | 说明 | 命名规范 |
|----------|------|----------|
| 标准模块 | 存放公共过程和函数 | bas_前缀 |
| 类模块 | 定义对象和属性方法 | cls_前缀 |
| 窗体模块 | 用户界面窗体 | frm_前缀 |
| 文档模块 | ThisDocument 事件代码 | 自动命名 |

### 项目结构建议
\\\`\\\`\\\`
VBAProject/
├── bas_Main.bas       ' 主入口
├── bas_Utils.bas      ' 通用工具函数
├── bas_FileOps.bas    ' 文件操作
├── bas_Data.bas       ' 数据处理
├── cls_Employee.cls   ' 员工类
├── cls_Department.cls ' 部门类
├── frm_Login.frm      ' 登录窗体
└── ThisDocument       ' 文档事件
\\\`\\\`\\\`

### 代码规范
\\\`\\\`\\\`vba
' 1. 变量命名（匈牙利命名法）
Dim strName As String     ' 字符串
Dim intAge As Integer     ' 整数
Dim dblSalary As Double   ' 双精度
Dim blnActive As Boolean  ' 布尔
Dim objDoc As Document    ' 对象
Dim arrData() As String   ' 数组

' 2. 过程和函数命名
' PascalCase：首字母大写
Sub ProcessData()
Function CalculateTotal() As Double

' 3. 常量命名
' 全大写