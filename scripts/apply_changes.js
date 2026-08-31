const fs = require('fs');
const path = require('path');

const storePath = '/workspace/js/store.js';
let raw = fs.readFileSync(storePath, 'utf-8');

// Fix the broken 1805 tutorial and close the notes array
// The 1805 tutorial has truncated content. We need to:
// 1. Find where 1805 starts (line with "id: 1805")
// 2. Replace its content with complete content
// 3. Add the missing closing fields (difficulty, status, etc.)
// 4. Close the notes array with ],
// 5. Insert tutorials 1901-1905 before meta:

// Find the start of tutorial 1805
const t1805Start = raw.indexOf('id: 1805,');
if (t1805Start === -1) {
    console.log('ERROR: Cannot find tutorial 1805');
    process.exit(1);
}

// Find where meta: starts
const metaMatch = raw.match(/\n\s{8}meta:\s*\{/);
if (!metaMatch) {
    console.log('ERROR: Cannot find meta section');
    process.exit(1);
}
const metaStart = metaMatch.index;

// Read the new content for tutorials 1901-1905
const newTutorials = fs.readFileSync('/workspace/new_tutorials_19.json', 'utf-8');

// Build the replacement:
// 1. Keep everything up to and including the 1805 tutorial header
// 2. Replace the truncated content with complete content
// 3. Add closing fields for 1805
// 4. Insert tutorials 1901-1905
// 5. Close notes array
// 6. Keep meta section

// The old section from 1805 start to meta
const oldSection = raw.substring(t1805Start, metaStart);

// Build new 1805 tutorial
const new1805 = `                                                                id: 1805,
                                                                title: 'Python + WPS COM 自动化',
                                                                summary: '通过 Python 调用 WPS COM 接口，实现跨语言自动化办公，打造智能办公流水线。',
                                                                content: \`# Python + WPS COM 自动化

## 🎯 学习目标
- 理解 COM 自动化的基本原理和架构
- 掌握使用 Python(win32com) 连接 WPS 应用
- 能够通过 Python 操控 WPS 文字、表格、演示
- 学会处理 COM 对象的异常和边界情况
- 了解 Python + WPS 在实际办公场景中的应用

## 📖 COM 自动化概述

### 什么是 COM
COM（Component Object Model）是微软提出的组件对象模型，
允许不同语言编写的软件组件相互通信。WPS Office 支持 COM 接口，
可以被 Python、C#、VB 等语言调用。

### 架构关系
\\\`\\\`\\\`
Python 脚本
    ↓
win32com.client (pywin32)
    ↓
COM 接口 (IDispatch)
    ↓
WPS Office 应用程序
    ↓
文档对象模型 (Document Object Model)
\\\`\\\`\\\`

### 环境准备
\\\`\\\`\\\`bash
pip install pywin32
python -c "import win32com.client; print('COM 支持正常')"
\\\`\\\`\\\`

## 📝 WPS 文字自动化

### 连接 WPS 文字
\\\`\\\`\\\`python
import win32com.client
import pythoncom

def connect_wps():
    pythoncom.CoInitialize()
    try:
        wps = win32com.client.Dispatch("Kwps.Application")
        wps.Visible = True
        print(f"已连接 WPS 文字: {wps.Version}")
        return wps
    except Exception as e:
        print(f"连接失败: {e}")
        return None
    finally:
        pythoncom.CoUninitialize()
\\\`\\\`\\\`

### 创建和编辑文档
\\\`\\\`\\\`python
def create_document(wps):
    doc = wps.Documents.Add()
    selection = wps.Selection
    selection.TypeText("Hello, WPS Python!")
    selection.TypeParagraph()
    selection.TypeText("你好，WPS 自动化！")
    font = selection.Font
    font.Name = "微软雅黑"
    font.Size = 14
    font.Bold = True
    font.Color = 0xFF0000
    return doc
\\\`\\\`\\\`

### 操作表格
\\\`\\\`\\\`python
def create_table(doc, rows=5, cols=3):
    table = doc.Tables.Add(doc.Range(0, 0), rows, cols)
    table.Style = "网格型"
    headers = ["姓名", "年龄", "职位"]
    for i, header in enumerate(headers, 1):
        table.Cell(1, i).Range.Text = header
    data = [
        ["张三", 28, "工程师"],
        ["李四", 32, "经理"],
    ]
    for r, row_data in enumerate(data, 2):
        for c, value in enumerate(row_data, 1):
            table.Cell(r, c).Range.Text = str(value)
    return table
\\\`\\\`\\\`

### 保存和关闭
\\\`\\\`\\\`python
def save_and_close(wps, doc, filepath):
    doc.SaveAs2(filepath, FileFormat=16)
    doc.Close(SaveChanges=False)
    wps.Quit()
\\\`\\\`\\\`

## 📊 WPS 表格自动化

### 连接 WPS 表格
\\\`\\\`\\\`python
def connect_wps_sheet():
    pythoncom.CoInitialize()
    et = win32com.client.Dispatch("Ket.Application")
    et.Visible = True
    return et
\\\`\\\`\\\`

### 操作单元格
\\\`\\\`\\\`python
def worksheet_operations(et):
    wb = et.Workbooks.Add()
    ws = wb.Worksheets(1)
    ws.Cells(1, 1).Value = "姓名"
    ws.Cells(1, 2).Value = "分数"
    ws.Range("A1:B1").Font.Bold = True
    ws.Range("A1:B1").Interior.Color = 0xFFFF00
\\\`\\\`\\\`

## 🎞️ WPS 演示自动化

### 连接 WPS 演示
\\\`\\\`\\\`python
def connect_wps_ppt():
    pythoncom.CoInitialize()
    ppt = win32com.client.Dispatch("Kwpp.Application")
    ppt.Visible = True
    return ppt
\\\`\\\`\\\`

### 创建幻灯片
\\\`\\\`\\\`python
def create_presentation(ppt):
    pres = ppt.Presentations.Add()
    slide = pres.Slides.Add(1, 1)  # ppLayoutText
    slide.Shapes.Title.TextFrame.TextRange.Text = "自动化演示"
    slide.Shapes.Placeholders(2).TextFrame.TextRange.Text = "Python + WPS"
    pres.SaveAs("C:\\\\Demo.pptx")
\\\`\\\`\\\`

## 🔄 异常处理

### COM 错误处理
\\\`\\\`\\\`python
try:
    wps = win32com.client.Dispatch("Kwps.Application")
except pywintypes.com_error as e:
    print(f"COM 错误: {e}")
except Exception as e:
    print(f"未知错误: {e}")
finally:
    pythoncom.CoUninitialize()
\\\`\\\`\\\`

## 📊 实战案例

### 案例一：批量生成报告
1. 连接 WPS 文字
2. 从数据库读取数据
3. 填充到文档模板
4. 保存为独立文件

### 案例二：自动化数据分析
1. 连接 WPS 表格
2. 导入数据
3. 创建数据透视表
4. 生成图表

## ✅ 学习检查清单
- [ ] 理解 COM 自动化的基本原理
- [ ] 能够使用 Python 连接 WPS 应用
- [ ] 掌握 WPS 文字、表格、演示的基本操作
- [ ] 学会处理 COM 异常
- [ ] 了解实际办公场景的应用

## 🎯 练习任务
1. 使用 Python 连接 WPS 文字，创建一个包含表格的文档
2. 编写脚本批量打开多个 Excel 文件并汇总数据
3. 使用 Python 自动化生成一份季度报告
4. 创建一个 Python 脚本自动生成 WPS 演示文稿
5. 综合练习：实现一个完整的办公自动化流水线`,difficulty: 3,
                                                                status: 'PUBLISHED',
                                                                categoryId: 6,
                                                                tagIds: [27, 67, 73],
                                                                createdAt: Date.now() - 7 * 86400000,
                                                                updatedAt: Date.now() - 7 * 86400000
                                                            }`;

// Read new tutorials 1901-1905
const newTutorialsContent = fs.readFileSync('/workspace/new_tutorials_19.txt', 'utf-8');

// Build the replacement
const replacement = new1805 + '\n            ,\n' + newTutorialsContent + '\n        ],\n';

// Replace old section
const newRaw = raw.substring(0, t1805Start) + replacement + raw.substring(metaStart);

fs.writeFileSync(storePath, newRaw, 'utf-8');

console.log('store.js updated successfully');
console.log('Old section length:', oldSection.length);
console.log('New section length:', replacement.length);