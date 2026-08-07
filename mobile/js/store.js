const Store = {
    DB_KEY: 'mentor_data',
    VERSION: '1.1',

    defaultData: () => ({
        version: Store.VERSION,
        categories: [
            { id: 1, name: 'Java 基础', color: '#ef4444' },
            { id: 2, name: 'Spring Boot', color: '#22c55e' },
            { id: 3, name: '数据库', color: '#3b82f6' },
            { id: 4, name: '前端', color: '#f59e0b' },
            { id: 5, name: '工具', color: '#8b5cf6' },
            { id: 6, name: 'Python', color: '#3776ab' },
            { id: 7, name: 'WPS Office', color: '#d32f2f' }
        ],
        tags: [
            { id: 1, name: '基础' },
            { id: 2, name: '进阶' },
            { id: 3, name: '实战' },
            { id: 4, name: '源码' },
            { id: 5, name: '配置' },
            { id: 6, name: '踩坑' },
            { id: 7, name: 'Python基础' },
            { id: 8, name: '数据类型' },
            { id: 9, name: '函数' },
            { id: 10, name: '面向对象' },
            { id: 11, name: '文件操作' },
            { id: 12, name: '异常处理' },
            { id: 13, name: 'NumPy' },
            { id: 14, name: 'Pandas' },
            { id: 15, name: 'WPS文字' },
            { id: 16, name: 'WPS表格' },
            { id: 17, name: 'WPS演示' },
            { id: 18, name: '快捷键' },
            { id: 19, name: '格式设置' },
            { id: 20, name: '函数公式' }
        ],
        notes: [
            {
                id: 1001,
                title: 'Python 环境搭建与 Hello World',
                summary: '从零开始安装 Python，配置开发环境，运行第一个程序。',
                content: `# Python 环境搭建

## 安装 Python

### Windows
\`\`\`bash
# 从 python.org 下载安装包
# 勾选 "Add Python to PATH"
\`\`\`

### macOS
\`\`\`bash
brew install python3
\`\`\`

### Linux (Ubuntu)
\`\`\`bash
sudo apt update
sudo apt install python3 python3-pip
\`\`\`

## 验证安装
\`\`\`bash
python3 --version
pip3 --version
\`\`\`

## Hello World
\`\`\`python
print("Hello, World!")
\`\`\`

## 使用虚拟环境
\`\`\`bash
python3 -m venv venv
source venv/bin/activate  # Linux/macOS
venv\\Scripts\\activate    # Windows
\`\`\``,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [7],
                createdAt: Date.now() - 7 * 86400000,
                updatedAt: Date.now() - 7 * 86400000
            },
            {
                id: 1002,
                title: 'Python 数据类型详解',
                summary: '掌握 Python 六大核心数据类型：数字、字符串、列表、元组、字典、集合。',
                content: `# Python 数据类型

## 数字类型
\`\`\`python
int_num = 42          # 整数
float_num = 3.14      # 浮点数

# 运算
print(10 + 3)   # 13
print(10 / 3)   # 3.333... (真除法)
print(10 // 3)  # 3 (整除)
print(10 ** 2)  # 100 (幂)
\`\`\`

## 字符串
\`\`\`python
s = "Hello, Python"
print(s.upper())
print(s.replace("Python", "World"))

# f-string 格式化
name = "Alice"
age = 25
print(f"{name} is {age} years old")
\`\`\`

## 列表 (List)
\`\`\`python
fruits = ["apple", "banana", "cherry"]
fruits.append("orange")

# 列表推导式
squares = [x**2 for x in range(10)]
\`\`\`

## 字典 (Dict)
\`\`\`python
student = {"name": "Alice", "age": 25}
print(student["name"])
\`\`\``,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [7, 8],
                createdAt: Date.now() - 6 * 86400000,
                updatedAt: Date.now() - 6 * 86400000
            },
            {
                id: 1003,
                title: 'Python 函数与参数传递',
                summary: '学习函数定义、参数类型、Lambda 表达式和装饰器。',
                content: `# Python 函数

## 基础函数
\`\`\`python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Alice"))
\`\`\`

## 参数类型
- 默认参数: def power(base, exp=2)
- 可变位置参数: *args
- 可变关键字参数: **kwargs

## Lambda 表达式
\`\`\`python
square = lambda x: x ** 2
students.sort(key=lambda s: s[1])
\`\`\`

## 装饰器
\`\`\`python
def timer(func):
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(f"耗时: {time.time() - start:.2f}s")
        return result
    return wrapper
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [9],
                createdAt: Date.now() - 5 * 86400000,
                updatedAt: Date.now() - 5 * 86400000
            },
            {
                id: 1004,
                title: 'Python 面向对象编程',
                summary: '类、对象、继承、多态，掌握 OOP 核心概念。',
                content: `# Python 面向对象

## 类与对象
\`\`\`python
class Animal:
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound
    
    def speak(self):
        return f"{self.name} says {self.sound}!"
\`\`\`

## 继承
\`\`\`python
class Dog(Animal):
    def __init__(self, name):
        super().__init__(name, "Woof")
\`\`\`

## 多态
\`\`\`python
for animal in [Dog("Rex"), Cat("Luna")]:
    print(animal.speak())
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [10],
                createdAt: Date.now() - 4 * 86400000,
                updatedAt: Date.now() - 4 * 86400000
            },
            {
                id: 1005,
                title: 'Python 文件操作与异常处理',
                summary: '文件读写、上下文管理器、try-except 异常处理。',
                content: `# 文件操作与异常

## 文件读取
\`\`\`python
# 推荐使用 with 语句
with open("data.txt", "r", encoding="utf-8") as f:
    content = f.read()
\`\`\`

## JSON 操作
\`\`\`python
import json
with open("data.json", "w") as f:
    json.dump(data, f, indent=2)
\`\`\`

## 异常处理
\`\`\`python
try:
    result = a / b
except ZeroDivisionError:
    print("除数不能为零")
except Exception as e:
    print(f"错误: {e}")
finally:
    print("完成")
\`\`\``,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [11, 12],
                createdAt: Date.now() - 3 * 86400000,
                updatedAt: Date.now() - 3 * 86400000
            },
            {
                id: 1006,
                title: 'Python NumPy 基础',
                summary: 'NumPy 数组操作、数学运算、广播机制。',
                content: `# NumPy 基础

## 创建数组
\`\`\`python
import numpy as np

arr = np.array([1, 2, 3, 4, 5])
zeros = np.zeros((3, 4))
ones = np.ones((2, 3))
\`\`\`

## 数学运算
\`\`\`python
a + b       # 逐元素相加
a * b       # 逐元素相乘
np.dot(a, b)  # 点积
np.mean(arr)  # 平均值
\`\`\`

## 广播机制
\`\`\`python
matrix + vector  # 自动扩展运算
\`\`\``,
                difficulty: 2,
                status: 'DRAFT',
                categoryId: 6,
                tagIds: [13],
                createdAt: Date.now() - 2 * 86400000,
                updatedAt: Date.now() - 2 * 86400000
            },
            {
                id: 1007,
                title: 'Python Pandas 入门',
                summary: 'DataFrame 操作、数据清洗、分组聚合。',
                content: `# Pandas 入门

## 创建 DataFrame
\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob"],
    "age": [25, 30]
})
\`\`\`

## 数据查看
\`\`\`python
df.head()
df.info()
df.describe()
\`\`\`

## 分组聚合
\`\`\`python
df.groupby("city")["age"].mean()
\`\`\`

## 导出
\`\`\`python
df.to_csv("output.csv", index=False)
\`\`\``,
                difficulty: 3,
                status: 'DRAFT',
                categoryId: 6,
                tagIds: [14],
                createdAt: Date.now() - 86400000,
                updatedAt: Date.now() - 86400000
            },
            {
                id: 1101,
                title: 'WPS Office 入门：界面与基础操作',
                summary: '认识 WPS Office 三大组件，掌握常用界面布局与基本操作。',
                content: `# WPS Office 入门

## 三大组件

| 组件 | 对应 | 说明 |
|------|------|------|
| WPS 文字 | Word | 文字处理 |
| WPS 表格 | Excel | 电子表格 |
| WPS 演示 | PowerPoint | 幻灯片制作 |

## 基本操作

\`\`\`
新建文档  Ctrl + N
打开文档  Ctrl + O
保存      Ctrl + S
另存为    F12
打印      Ctrl + P
撤销      Ctrl + Z
重做      Ctrl + Y
\`\`\``,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [15, 16, 17],
                createdAt: Date.now() - 10 * 86400000,
                updatedAt: Date.now() - 10 * 86400000
            },
            {
                id: 1102,
                title: 'WPS 文字：排版与格式设置',
                summary: '掌握 WPS 文字的排版技巧，包括字体、段落、样式等。',
                content: `# WPS 文字排版

## 段落格式

| 功能 | 快捷键 |
|------|--------|
| 左对齐 | Ctrl+L |
| 居中对齐 | Ctrl+E |
| 右对齐 | Ctrl+R |
| 两端对齐 | Ctrl+J |

## 样式使用

1. 选中文字 → 开始 → 样式组
2. 内置：标题1/2/3、正文、引用
3. 自定义样式可修改字体、段落、编号`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [15, 19],
                createdAt: Date.now() - 9 * 86400000,
                updatedAt: Date.now() - 9 * 86400000
            },
            {
                id: 1103,
                title: 'WPS 表格：函数与公式基础',
                summary: '学习 WPS 表格常用函数与公式，从 SUM 到 VLOOKUP。',
                content: `# WPS 表格函数基础

## 常用函数速查

| 函数 | 作用 | 示例 |
|------|------|------|
| SUM | 求和 | =SUM(A1:A10) |
| AVERAGE | 平均值 | =AVERAGE(B1:B20) |
| MAX/MIN | 最大/最小 | =MAX(C1:C100) |
| IF | 条件判断 | =IF(A1>=60,"及格","不及格") |

## 公式引用

- 相对引用：A1（复制会变）
- 绝对引用：$A$1（复制不变）`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [16, 20],
                createdAt: Date.now() - 8 * 86400000,
                updatedAt: Date.now() - 8 * 86400000
            },
            {
                id: 1104,
                title: 'WPS 演示：快速制作专业幻灯片',
                summary: '掌握 WPS 演示的模板、母版、动画与放映技巧。',
                content: `# WPS 演示入门

## 幻灯片核心元素

- 文本框：Ctrl + T 插入
- 图片：插入 → 图片
- 形状：插入 → 形状
- 图表：插入 → 图表

## 放映控制

\`\`\`
开始放映    F5
从当前页   Shift+F5
下一页     → / 空格
上一页     ← / Backspace
退出放映   Esc
\`\`\``,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [17],
                createdAt: Date.now() - 7 * 86400000,
                updatedAt: Date.now() - 7 * 86400000
            },
            {
                id: 1105,
                title: 'WPS Office 高频快捷键与效率技巧',
                summary: '整理 WPS 文字/表格/演示通用快捷键及提效技巧。',
                content: `# WPS 效率快捷键

## 全局通用

| 功能 | 快捷键 |
|------|--------|
| 新建 | Ctrl+N |
| 保存 | Ctrl+S |
| 查找 | Ctrl+F |
| 替换 | Ctrl+H |

## 表格专属

\`\`\`
定位单元格     Ctrl+G
求和           Alt + =
向下填充       Ctrl+D
日期           Ctrl+;
切换绝对引用   F4
\`\`\`

## 效率技巧

1. 格式刷统一样式
2. F4 重复上一步
3. 选择性粘贴（仅数值/格式）`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [18],
                createdAt: Date.now() - 6 * 86400000,
                updatedAt: Date.now() - 6 * 86400000
            }
        ],
        errorLogs: [
            {
                id: 2001,
                title: 'Python 缩进错误',
                errorMessage: 'IndentationError: expected an indented block',
                solution: '使用 4 个空格缩进，不要混用 Tab 和空格。IDE 设置自动缩进。',
                severity: 'HIGH',
                noteId: 1001,
                createdAt: Date.now() - 6 * 86400000,
                updatedAt: Date.now() - 6 * 86400000
            },
            {
                id: 2002,
                title: 'Python 可变默认参数陷阱',
                errorMessage: '函数默认参数使用可变对象导致的共享问题',
                solution: '使用 None 作为默认值，在函数体内创建新对象。',
                severity: 'HIGH',
                noteId: 1003,
                createdAt: Date.now() - 5 * 86400000,
                updatedAt: Date.now() - 5 * 86400000
            },
            {
                id: 2003,
                title: 'Python 字符串编码问题',
                errorMessage: "UnicodeEncodeError: 'gbk' codec can't encode character",
                solution: '读取文件时显式指定 encoding="utf-8"，设置 PYTHONIOENCODING=utf-8。',
                severity: 'MEDIUM',
                noteId: 1005,
                createdAt: Date.now() - 4 * 86400000,
                updatedAt: Date.now() - 4 * 86400000
            },
            {
                id: 2101,
                title: 'WPS 文档在 Office 中打开排版错乱',
                errorMessage: 'WPS 编辑的 .docx 用 Microsoft Office 打开后格式错乱',
                solution: '使用「另存为」选择 PDF 格式；复杂排版优先导出 PDF。',
                severity: 'MEDIUM',
                noteId: 1102,
                createdAt: Date.now() - 5 * 86400000,
                updatedAt: Date.now() - 5 * 86400000
            },
            {
                id: 2102,
                title: 'WPS 表格公式显示 #NAME?',
                errorMessage: '单元格显示 #NAME? 错误',
                solution: '检查函数拼写；英文逗号分隔参数；使用 WPS 兼容函数。',
                severity: 'MEDIUM',
                noteId: 1103,
                createdAt: Date.now() - 4 * 86400000,
                updatedAt: Date.now() - 4 * 86400000
            },
            {
                id: 2103,
                title: 'WPS 演示放映时字体变样',
                errorMessage: '在其他电脑放映 PPT 时字体替换',
                solution: '文件→选项→保存→勾选「将字体嵌入文件」。',
                severity: 'LOW',
                noteId: 1104,
                createdAt: Date.now() - 3 * 86400000,
                updatedAt: Date.now() - 3 * 86400000
            }
        ],
        meta: {
            createdAt: Date.now(),
            updatedAt: Date.now()
        }
    }),

    load() {
        try {
            const raw = localStorage.getItem(this.DB_KEY);
            if (raw) {
                const data = JSON.parse(raw);
                if (data.version === this.VERSION) {
                    return data;
                }
            }
        } catch (e) {
            console.error('Failed to load data:', e);
        }
        const freshData = this.defaultData();
        this.save(freshData);
        return freshData;
    },

    save(data) {
        try {
            data.meta.updatedAt = Date.now();
            localStorage.setItem(this.DB_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Failed to save data:', e);
            return false;
        }
    },

    reset() {
        const freshData = this.defaultData();
        this.save(freshData);
        return freshData;
    },

    export() {
        const data = this.load();
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mentor-backup-${new Date().toISOString().slice(0,10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    },

    import(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (data.categories && data.notes && data.errorLogs) {
                        this.save(data);
                        resolve(true);
                    } else {
                        reject(new Error('文件格式不正确'));
                    }
                } catch (err) {
                    reject(new Error('解析失败：' + err.message));
                }
            };
            reader.onerror = () => reject(new Error('文件读取失败'));
            reader.readAsText(file);
        });
    },

    getCategories() {
        return this.load().categories;
    },

    getTags() {
        return this.load().tags;
    },

    getNotes(categoryId = null) {
        const data = this.load();
        let notes = data.notes;
        if (categoryId) {
            notes = notes.filter(n => n.categoryId === categoryId);
        }
        return notes.sort((a, b) => b.updatedAt - a.updatedAt);
    },

    getNoteById(id) {
        return this.load().notes.find(n => n.id === parseInt(id));
    },

    getErrorLogs() {
        return this.load().errorLogs.sort((a, b) => b.updatedAt - a.updatedAt);
    },

    getErrorById(id) {
        return this.load().errorLogs.find(e => e.id === parseInt(id));
    },

    saveNote(note) {
        const data = this.load();
        if (note.id) {
            const idx = data.notes.findIndex(n => n.id === note.id);
            if (idx >= 0) {
                data.notes[idx] = { ...data.notes[idx], ...note, updatedAt: Date.now() };
            }
        } else {
            note.id = Date.now();
            note.createdAt = Date.now();
            note.updatedAt = Date.now();
            data.notes.push(note);
        }
        this.save(data);
        return note;
    },

    deleteNote(id) {
        const data = this.load();
        data.notes = data.notes.filter(n => n.id !== id);
        data.errorLogs = data.errorLogs.filter(e => e.noteId !== id);
        this.save(data);
    },

    saveError(error) {
        const data = this.load();
        if (error.id) {
            const idx = data.errorLogs.findIndex(e => e.id === error.id);
            if (idx >= 0) {
                data.errorLogs[idx] = { ...data.errorLogs[idx], ...error, updatedAt: Date.now() };
            }
        } else {
            error.id = Date.now();
            error.createdAt = Date.now();
            error.updatedAt = Date.now();
            data.errorLogs.push(error);
        }
        this.save(data);
        return error;
    },

    deleteError(id) {
        const data = this.load();
        data.errorLogs = data.errorLogs.filter(e => e.id !== id);
        this.save(data);
    },

    saveCategory(category) {
        const data = this.load();
        if (category.id) {
            const idx = data.categories.findIndex(c => c.id === category.id);
            if (idx >= 0) {
                data.categories[idx] = { ...data.categories[idx], ...category };
            }
        } else {
            category.id = Date.now();
            data.categories.push(category);
        }
        this.save(data);
        return category;
    },

    deleteCategory(id) {
        const data = this.load();
        const notesInCategory = data.notes.filter(n => n.categoryId === id);
        if (notesInCategory.length > 0) {
            throw new Error('该分类下还有笔记，无法删除');
        }
        data.categories = data.categories.filter(c => c.id !== id);
        this.save(data);
    },

    getStats() {
        const data = this.load();
        return {
            totalNotes: data.notes.length,
            publishedNotes: data.notes.filter(n => n.status === 'PUBLISHED').length,
            totalErrors: data.errorLogs.length,
            resolvedErrors: data.errorLogs.filter(e => e.solution).length,
            totalCategories: data.categories.length
        };
    },

    getCategoryById(id) {
        return this.load().categories.find(c => c.id === parseInt(id));
    },

    getTagById(id) {
        return this.load().tags.find(t => t.id === parseInt(id));
    },

    searchNotes(keyword) {
        const data = this.load();
        const kw = keyword.toLowerCase();
        return data.notes.filter(n => 
            n.title.toLowerCase().includes(kw) ||
            n.summary.toLowerCase().includes(kw) ||
            n.content.toLowerCase().includes(kw)
        ).sort((a, b) => b.updatedAt - a.updatedAt);
    }
};
