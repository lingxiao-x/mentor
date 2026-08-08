// Extra content to append to tutorial 1801 before difficulty
const extra1801 = `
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
' 断言检查
Sub DebugDemo()
    Dim x As Integer
    x = 10
    Debug.Assert x > 0  ' 条件为真时继续，为假时中断
    
    ' 监视关键变量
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
Sub MailMerge自动化()
    ActiveDocument.MailMerge.OpenDataSource _
        Name:="C:\\\\data.xlsx", _
        Connection:= _
            "Provider=Microsoft.ACE.OLEDB.12.0;Data Source=C:\\\\data.xlsx;Extended Properties=""Excel 12.0 Xml"";"
    With ActiveDocument.MailMerge
        .Destination = wdSendToNewDocument
        .Execute
    End With
End Sub
\\\`\\\`\\\`

### 自定义对话框
\\\`\\\`\\\`vba
Sub InputBoxDemo()
    Dim userName As String, userAge As Integer
    userName = InputBox("请输入您的姓名:", "用户信息")
    If userName = "" Then Exit Sub
    userAge = CInt(InputBox("请输入年龄:", "用户信息"))
    MsgBox "姓名: " & userName & vbCrLf & "年龄: " & userAge
End Sub
\\\`\\\`\\\`

### 数据验证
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

## 💡 实战进阶案例

### 案例四：自动生成周报
\\\`\\\`\\\`vba
Sub GenerateWeeklyReport()
    Dim doc As Document
    Set doc = ActiveDocument
    
    ' 添加标题
    doc.Content.Text = ""
    doc.Content.InsertAfter "周报" & vbCr
    doc.Paragraphs(1).Range.Font.Size = 22
    doc.Paragraphs(1).Range.Font.Bold = True
    doc.Paragraphs(1).Range.ParagraphFormat.Alignment = wdAlignParagraphCenter
    
    ' 添加日期
    Dim today As String
    today = Format(Date, "yyyy年mm月dd日")
    doc.Content.InsertAfter "报告日期: " & today & vbCr & vbCr
    
    ' 添加章节
    doc.Content.InsertAfter "一、本周工作内容" & vbCr
    doc.Content.InsertAfter "1. 项目进展..." & vbCr
    doc.Content.InsertAfter vbCr & "二、存在的问题" & vbCr
    doc.Content.InsertAfter "1. 技术难题..." & vbCr
    doc.Content.InsertAfter vbCr & "三、下周计划" & vbCr
    doc.Content.InsertAfter "1. 继续推进..." & vbCr
    
    ' 设置格式
    Dim i As Integer
    For i = 2 To 4
        doc.Paragraphs(i).Range.Font.Size = 14
        doc.Paragraphs(i).Range.Font.Bold = True
    Next i
    
    MsgBox "周报生成完成！", vbInformation
End Sub
\\\`\\\`\\\`

### 案例五：智能表单
\\\`\\\`\\\`vba
Private Sub Document_ContentControlOnEnter(ByVal ContentControl As ContentControl)
    Select Case ContentControl.Title
        Case "姓名"
            ContentControl.Range.Text = InputBox("请输入姓名")
        Case "日期"
            ContentControl.Range.Text = Format(Date, "yyyy-mm-dd")
        Case "部门"
            ContentControl.Range.Text = "请选择部门"
    End Select
End Sub
\\\`\\\`\\\`

### 案例六：多文档批量处理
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
                ' 对每个文档执行操作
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

## 📝 代码规范

### 命名约定
| 类型 | 前缀 | 示例 |
|------|------|------|
| 变量 | - | strName, intCount, blnFlag |
| 常量 | con | conMaxSize |
| 对象 | obj | objDoc |
| 集合 | col | colTables |
| 布尔 | bln | blnFound |

### 代码组织建议
1. 将相关过程组织在一起
2. 使用模块化结构（标准模块、类模块）
3. 添加充分的注释
4. 使用 Option Explicit 强制变量声明
5. 拆分长过程为小过程

## 🔧 常用代码片段库

### 文本操作
\\\`\\\`\\\`vba
Sub TextOperations()
    ' 查找并高亮
    With Selection.Find
        .ClearFormatting
        .Replacement.ClearFormatting
        .Text = "关键词"
        .Forward = True
        .Wrap = wdFindContinue
        .Format = True
        .Highlight = True
        .Execute Replace:=wdReplaceAll
    End With
    
    ' 统计字数
    Dim wordCount As Integer
    wordCount = ActiveDocument.Words.Count
    Debug.Print "字数: " & wordCount
End Sub
\\\`\\\`\\\`

### 段落操作
\\\`\\\`\\\`vba
Sub ParagraphOperations()
    ' 段落格式化
    Dim para As Paragraph
    For Each para In ActiveDocument.Paragraphs
        If para.Range.Font.Size >= 14 Then
            para.Format.SpaceBefore = 12
            para.Format.SpaceAfter = 6
        End If
    Next para
End Sub
\\\`\\\`\\\`

## 📚 进阶学习资源

### 推荐学习路径
1. 掌握基础对象模型 → 进阶对象操作
2. 单文档操作 → 多文档/跨应用
3. 简单宏 → 复杂应用系统
4. 录制宏 → 手写代码

### 实战项目建议
- 自动化合同生成系统
- 文档审阅与批注管理
- 报表模板自动填充
- 知识库文档管理`,difficulty: 2,`;

fs.writeFileSync('/workspace/content_1801_extra.txt', extra1801);
console.log('1801 extra content written, length:', extra1801.length);