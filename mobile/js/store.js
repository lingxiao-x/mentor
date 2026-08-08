const Store = {
    DB_KEY: 'mentor_data',
    VERSION: '1.8',

    defaultData: () => ({
        version: Store.VERSION,
        parentCategories: [
            { id: 101, name: '编程与技术', icon: '💻', color: '#4f46e5' },
            { id: 102, name: '媒体与设计', icon: '🎨', color: '#f59e0b' },
            { id: 103, name: '数据与智能', icon: '🤖', color: '#8b5cf6' },
            { id: 104, name: '计算机等级考试', icon: '📋', color: '#ef4444' },
            { id: 105, name: '环境配置教学', icon: '⚙️', color: '#0891b2' }
        ],
        categories: [
            { id: 1, name: '编程开发', color: '#ef4444', parentId: 101 },
            { id: 2, name: '数字媒体', color: '#f59e0b', parentId: 102 },
            { id: 3, name: '移动应用开发', color: '#10b981', parentId: 101 },
            { id: 4, name: '大数据与AI', color: '#8b5cf6', parentId: 103 },
            { id: 5, name: '网络安全', color: '#0ea5e9', parentId: 103 },
            { id: 6, name: '办公效率', color: '#d32f2f', parentId: 102 },
            { id: 7, name: 'Web前端', color: '#22c55e', parentId: 101 },
            { id: 8, name: '开发工具', color: '#64748b', parentId: 101 },
            { id: 9, name: '一级考试', color: '#ef4444', parentId: 104 },
            { id: 10, name: '二级考试', color: '#f97316', parentId: 104 },
            { id: 11, name: '三级考试', color: '#dc2626', parentId: 104 },
            { id: 12, name: '四级考试', color: '#991b1b', parentId: 104 },
            { id: 13, name: '开发环境', color: '#0891b2', parentId: 105 },
            { id: 14, name: 'Python环境', color: '#0ea5e9', parentId: 105 },
            { id: 15, name: 'Java环境', color: '#f97316', parentId: 105 },
            { id: 16, name: '前端环境', color: '#22c55e', parentId: 105 },
            { id: 17, name: '数据库环境', color: '#8b5cf6', parentId: 105 },
            { id: 18, name: 'Linux配置', color: '#eab308', parentId: 105 }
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
            { id: 20, name: '函数公式' },
            { id: 21, name: '计算机一级' },
            { id: 22, name: '计算机二级' },
            { id: 23, name: '长文档' },
            { id: 24, name: '邮件合并' },
            { id: 25, name: '数据透视表' },
            { id: 26, name: '条件格式' },
            { id: 27, name: '宏与VBA' },
            { id: 28, name: '数组公式' },
            { id: 29, name: '协同办公' },
            { id: 30, name: '云文档' },
            { id: 31, name: '高级函数' },
            { id: 32, name: '网络安全' },
            { id: 33, name: '隐私保护' },
            { id: 34, name: '加密' },
            { id: 35, name: '法律法规' },
            { id: 36, name: '社会工程学' },
            { id: 37, name: '安全防护' },
            { id: 38, name: '应急响应' },
            { id: 39, name: '计算机三级' },
            { id: 40, name: '计算机四级' },
            { id: 41, name: '一级WPS' },
            { id: 42, name: '一级MS' },
            { id: 43, name: '一级Photoshop' },
            { id: 44, name: '一级AI' },
            { id: 45, name: '二级C' },
            { id: 46, name: '二级Java' },
            { id: 47, name: '二级C++' },
            { id: 48, name: '二级Web' },
            { id: 49, name: '二级Python' },
            { id: 50, name: '二级Access' },
            { id: 51, name: '二级MySQL' },
            { id: 52, name: '二级openGauss' },
            { id: 53, name: '二级办公' },
            { id: 54, name: '二级CAD' },
            { id: 55, name: '三级网络' },
            { id: 56, name: '三级数据库' },
            { id: 57, name: '三级信息安全' },
            { id: 58, name: '三级嵌入式' },
            { id: 59, name: '三级Linux' },
            { id: 60, name: '四级网络工程师' },
            { id: 61, name: '四级数据库工程师' },
            { id: 62, name: '四级信息安全工程师' },
            { id: 63, name: '四级嵌入式工程师' },
            { id: 64, name: '四级Linux工程师' },
            { id: 65, name: 'WPS进阶' },
            { id: 66, name: 'WPS高级' },
            { id: 67, name: 'Python进阶' },
            { id: 68, name: 'Python高级' },
            { id: 69, name: '安全进阶' },
            { id: 70, name: '安全高级' },
            { id: 71, name: 'Java进阶' },
            { id: 72, name: 'Java高级' },
            // 编程子分类
            { id: 73, name: 'Python语言' },
            { id: 74, name: 'Java语言' },
            { id: 75, name: 'C/C++' },
            { id: 76, name: 'Go语言' },
            { id: 77, name: 'Rust语言' },
            // 数字媒体子分类
            { id: 78, name: 'Photoshop' },
            { id: 79, name: 'Illustrator' },
            { id: 80, name: 'Premiere' },
            { id: 81, name: 'After Effects' },
            { id: 82, name: '3D建模' },
            { id: 83, name: 'UI/UX设计' },
            // 移动应用子分类
            { id: 84, name: 'Android开发' },
            { id: 85, name: 'iOS开发' },
            { id: 86, name: 'Flutter' },
            { id: 87, name: 'React Native' },
            { id: 88, name: '微信小程序' },
            // 大数据子分类
            { id: 89, name: 'Hadoop/Spark' },
            { id: 90, name: '数据分析' },
            { id: 91, name: '机器学习' },
            { id: 92, name: '深度学习' },
            { id: 93, name: '大语言模型' },
            // Web前端子分类
            { id: 94, name: 'Vue.js' },
            { id: 95, name: 'React' },
            { id: 96, name: 'TypeScript' },
            { id: 97, name: 'Node.js' },
            // 开发工具子分类
            { id: 98, name: 'Git/GitHub' },
            { id: 99, name: 'IDE配置' },
            { id: 100, name: 'Docker/K8s' },
            { id: 101, name: 'Linux运维' },
            { id: 102, name: '环境搭建' },
            { id: 103, name: '工具下载' },
            // 多元化编辑工具
            { id: 104, name: '剪映/CapCut' },
            { id: 105, name: 'DaVinci Resolve' },
            { id: 106, name: '视频剪辑' },
            { id: 107, name: '音频处理' },
            // 多元化 IDE 选择
            { id: 108, name: 'Vim/Emacs' },
            { id: 109, name: 'WebStorm' },
            { id: 110, name: 'PyCharm' },
            { id: 111, name: 'IntelliJ IDEA' },
            { id: 112, name: 'Rider' },
            { id: 113, name: 'Sublime Text' },
            { id: 114, name: 'JetBrains全家桶' },
            // 计算机基础体系
            { id: 115, name: '计算机基础' },
            { id: 116, name: '算法与数据结构' },
            { id: 117, name: '计算机网络' },
            { id: 118, name: '操作系统' },
            { id: 119, name: '数据库原理' },
            { id: 120, name: '设计模式' },
            { id: 121, name: 'HTML/CSS基础' },
            { id: 122, name: 'JavaScript基础' },
            // 工具链与对比
            { id: 123, name: '版本管理' },
            { id: 124, name: '容器与虚拟化' },
            { id: 125, name: '包管理器' },
            { id: 126, name: '工具对比' },
            { id: 127, name: 'C/C++语言' },
            { id: 128, name: 'Rust语言' },
            { id: 129, name: 'Go语言' },
            { id: 130, name: '微信开发' },
            { id: 131, name: '小程序开发' },
            { id: 132, name: '鸿蒙开发' },
            // AIGC 创作
            { id: 133, name: 'AIGC' },
            { id: 134, name: 'AI绘画' },
            { id: 135, name: 'AI视频' },
            { id: 136, name: 'AI音频/音乐' },
            { id: 137, name: 'AI写作' },
            { id: 138, name: 'Midjourney' },
            { id: 139, name: 'Stable Diffusion' },
            { id: 140, name: 'ComfyUI' },
            { id: 141, name: 'Runway/Pika' },
            { id: 142, name: 'Suno/Udio' },
            { id: 143, name: '大语言模型' },
            // 大模型技术
            { id: 144, name: 'LLM训练' },
            { id: 145, name: '模型微调' },
            { id: 146, name: 'RAG检索增强' },
            { id: 147, name: 'LangChain' },
            { id: 148, name: 'Ollama本地部署' },
            { id: 149, name: '模型量化' },
            { id: 150, name: '多模态模型' },
            // 计算机专业分类
            { id: 151, name: '软件工程' },
            { id: 152, name: '人工智能' },
            { id: 153, name: '计算机科学' },
            { id: 154, name: '网络工程' },
            { id: 155, name: '信息安全' },
            { id: 156, name: '数据科学' },
            { id: 157, name: '物联网工程' },
            { id: 158, name: '游戏开发' },
            { id: 159, name: '区块链/Web3' },
            { id: 160, name: '嵌入式开发' },
            { id: 161, name: '云计算' },
            { id: 162, name: 'DevOps' },
            { id: 163, name: '微服务架构' },
            { id: 164, name: '性能优化' },
            // 环境配置教学
            { id: 165, name: '环境配置' },
            { id: 166, name: '开发环境搭建' },
            { id: 167, name: 'Python环境配置' },
            { id: 168, name: 'Java环境配置' },
            { id: 169, name: '前端环境配置' },
            { id: 170, name: 'Node.js环境' },
            { id: 171, name: 'C/C++环境' },
            { id: 172, name: '数据库环境配置' },
            { id: 173, name: 'MySQL配置' },
            { id: 174, name: 'MongoDB配置' },
            { id: 175, name: 'Redis配置' },
            { id: 176, name: 'Linux基础配置' },
            { id: 177, name: 'Windows环境' },
            { id: 178, name: 'macOS环境' },
            { id: 179, name: '环境变量配置' },
            { id: 180, name: '包管理器使用' },
            { id: 181, name: '版本控制工具' },
            { id: 182, name: 'Docker环境配置' },
            { id: 183, name: 'Anaconda配置' }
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
                categoryId: 1,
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
                categoryId: 1,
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
                categoryId: 1,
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
                categoryId: 1,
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
                categoryId: 1,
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
                categoryId: 1,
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
                categoryId: 1,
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
                categoryId: 6,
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
                categoryId: 6,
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
                categoryId: 6,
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
                categoryId: 6,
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
                categoryId: 6,
                tagIds: [18],
                createdAt: Date.now() - 6 * 86400000,
                updatedAt: Date.now() - 6 * 86400000
            },
            {
                id: 1106,
                title: '全国计算机一级 MS Office 冲刺（WPS 版）',
                summary: '覆盖一级考试大纲：基础概念、WPS 文字、WPS 表格、WPS 演示四大模块重点。',
                content: `# 全国计算机一级 MS Office 冲刺

## 考试结构

| 模块 | 分值 | 重点 |
|------|------|------|
| 选择题 | 20 分 | 计算机基础、WPS 常识、网络安全基础 |
| WPS 文字 | 20 分 | 排版、样式、图文混排 |
| WPS 表格 | 20 分 | 公式函数、数据处理 |
| WPS 演示 | 20 分 | 母版、动画、放映 |

## 高频考点

- **选择题新增**：计算机病毒特征、防火墙概念、隐私保护
- **文字**：样式套用、多级列表、页眉页脚
- **表格**：公式计算（SUM/AVERAGE/VLOOKUP）
- **演示**：模板应用、母版修改、动画顺序`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [21, 15, 16, 17],
                createdAt: Date.now() - 20 * 86400000,
                updatedAt: Date.now() - 20 * 86400000
            },
            {
                id: 1107,
                title: '全国计算机二级 WPS 高级应用冲刺',
                summary: '聚焦二级考试核心难点：长文档、数据透视表、宏、高级函数，融入网络安全。',
                content: `# 全国计算机二级 WPS 高级应用

## 考试结构

| 题型 | 分值 | 时间 |
|------|------|------|
| 选择题 | 20 分 | 20 分钟 |
| 文字长文档 | 30 分 | 40 分钟 |
| 表格数据分析 | 30 分 | 40 分钟 |
| 演示综合 | 20 分 | 30 分钟 |

## 核心难点

- 长文档：多级标题、自动目录、交叉引用
- 数据透视表：多字段布局、切片器
- 高级函数：SUMIFS / VLOOKUP / SUMPRODUCT
- 宏与安全：录制、VBA、信息安全法规`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 25, 16, 28],
                createdAt: Date.now() - 19 * 86400000,
                updatedAt: Date.now() - 19 * 86400000
            },
            {
                id: 1108,
                title: 'WPS 文字长文档：目录、交叉引用与样式',
                summary: '掌握长文档排版三大核心：多级标题、自动目录、交叉引用。',
                content: `# WPS 长文档排版

## 第一步：设置多级标题

1. 选中一级标题 → 开始 → 样式 → 右键「标题 1」→ 修改
2. 设置字体、字号、间距、编号
3. 依次设置「标题 2」「标题 3」

## 第二步：自动生成目录

\`\`\`
1. 将光标放到目录页
2. 引用 → 目录 → 自定义目录
3. 设置显示级别
4. 修改后「更新目录」刷新
\`\`\`

## 第三步：交叉引用

- 引用 → 交叉引用 → 引用标题/图表/书签`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [23, 15],
                createdAt: Date.now() - 18 * 86400000,
                updatedAt: Date.now() - 18 * 86400000
            },
            {
                id: 1109,
                title: 'WPS 文字邮件合并：批量生成证书/通知',
                summary: '用邮件合并批量生成上百份个性化文档，告别复制粘贴。',
                content: `# 邮件合并实战

## 应用场景

- 批量生成成绩单、毕业证书、邀请函
- 批量打印工资条、准考证、录取通知书
- 批量发送客户信件、合同文件

## 完整操作步骤

### 第一步：准备数据源
1. 新建 Excel 表格，第一行为表头（姓名、学号、成绩等）
2. 确保数据格式统一，无空行空列
3. 保存为 .xlsx 文件

### 第二步：创建主文档
1. 新建 WPS 文字文档
2. 输入固定内容（证书抬头、正文等）
3. 预留需要变化的位置

### 第三步：连接数据源
1. 菜单「邮件」→「选择收件人」→「使用现有列表」
2. 选择准备好的 Excel 文件
3. 在弹出的"选取表格"对话框中选择对应工作表
4. 勾选"第一行包含列标题"

### 第四步：插入合并域
1. 将光标放在需要变化的位置
2. 点击「插入合并域」下拉按钮
3. 选择对应字段（如姓名、成绩）
4. 重复操作完成所有可变位置

### 第五步：预览与完成
1. 点击「预览结果」查看第一条记录
2. 使用导航按钮逐条检查
3. 确认无误后点击「完成并合并」
4. 选择「编辑单个文档」保存全部结果

## 高级技巧

### 条件判断
\`\`\`
{ IF { MERGEFIELD 成绩 } > 60 "及格" "不及格" }
\`\`\`

### 分组显示
- 使用「规则」→「记录编号」添加序号
- 分组输出：按班级/部门分页

### 标签打印
1. 新建标签模板
2. 设置行列数
3. 批量填充数据
4. 打印或导出 PDF

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| 域显示代码而非值 | 按 Alt+F9 切换显示 |
| 数据连接失败 | 检查 Excel 是否被占用 |
| 合并结果乱码 | 确保数据源编码为 UTF-8 |
| 图片不显示 | 使用「 IncludePicture 」域 |`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [24, 15],
                createdAt: Date.now() - 17 * 86400000,
                updatedAt: Date.now() - 17 * 86400000
            },
            {
                id: 1110,
                title: 'WPS 表格数据透视表：从入门到精通',
                summary: '数据透视表是最强大的数据分析工具，拖拽即可完成多维汇总。',
                content: `# 数据透视表

## 创建步骤

\`\`\`
1. 选中数据区域（含表头）
2. 插入 → 数据透视表
3. 拖放字段到 行/列/值/筛选 区域
\`\`\`

## 进阶功能

- **计算字段**：透视表工具 → 计算字段
- **切片器**：可视化多条件筛选
- **日程表**：日期字段时间轴
- **组合字段**：手动分组区间统计`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [25, 16],
                createdAt: Date.now() - 16 * 86400000,
                updatedAt: Date.now() - 16 * 86400000
            },
            {
                id: 1111,
                title: 'WPS 表格条件格式与数据验证',
                summary: '用条件格式高亮关键数据，用数据验证限制输入。',
                content: `# 条件格式与数据验证

## 条件格式

- 突出显示：大于/小于/重复值
- 数据条/色阶/图标集

## 数据验证

- 整数/小数/日期限制
- 序列：创建下拉菜单
- 自定义公式：复杂规则`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [26, 16],
                createdAt: Date.now() - 15 * 86400000,
                updatedAt: Date.now() - 15 * 86400000
            },
            {
                id: 1112,
                title: 'WPS 表格高级函数：VLOOKUP / INDEX+MATCH',
                summary: '掌握查找引用三大神器，让跨表数据匹配轻而易举。',
                content: `# 高级查找函数

## VLOOKUP 详解

### 基本语法
\`\`\`excel
=VLOOKUP(查找值, 查找区域, 返回列号, 匹配方式)
\`\`\`

### 参数说明
- 查找值：要查找的内容（如 A2）
- 查找区域：包含查找值和返回值的区域
- 返回列号：从查找区域第一列算起的列序号
- 匹配方式：FALSE(0)精确，TRUE(1)模糊

### 实战示例
\`\`\`excel
'从商品表查找价格
=VLOOKUP(A2, 商品表!A:D, 3, FALSE)

'从员工表查找部门
=VLOOKUP(B2, 员工表!A:F, 5, FALSE)

'跨表多条件查找
=VLOOKUP(A2&B2, IFERROR(商品表!A:A&商品表!B:B, ""), 3, FALSE)
\`\`\`

### VLOOKUP 常见坑
1. 查找值必须在查找区域的第一列
2. 精确匹配用 FALSE/0，不要省略
3. 支持通配符：*（任意字符）、?（单个字符）
4. 大数据量时性能差，考虑用 INDEX+MATCH

## INDEX + MATCH 组合

### 基本语法
\`\`\`excel
=INDEX(返回区域, MATCH(查找值, 查找列, 0))
\`\`\`

### 优势
- 查找列可以在返回列的左边或右边
- 支持从下往上查找
- 大数据量时更高效

### 实战示例
\`\`\`excel
'基本查找
=INDEX(C:C, MATCH(A2, A:A, 0))

'多条件查找
=INDEX(E:E, MATCH(1, (A:A=条件1)*(B:B=条件2), 0))

'行列双查找
=INDEX(数据区域, MATCH(行值, 行表头, 0), MATCH(列值, 列表头, 0))
\`\`\`

## 其他查找函数

### INDIRECT 动态引用
\`\`\`excel
=INDIRECT("Sheet"&ROW()&"!A1")
=INDIRECT(A1&"!B2")
\`\`\`

### CHOOSE 索引选择
\`\`\`excel
=CHOOSE(WEEKDAY(A1), "日", "一", "二", "三", "四", "五", "六")
\`\`\`

### SWITCH 多条件映射
\`\`\`excel
=SWITCH(MONTH(A1),
    1,"一月",2,"二月",3,"三月",
    4,"四月",5,"五月",6,"六月",
    7,"七月",8,"八月",9,"九月",
    10,"十月",11,"十一月",12,"十二月",
    "未知")
\`\`\`

## 函数选择建议
| 场景 | 推荐函数 |
|------|----------|
| 简单单列查找 | VLOOKUP |
| 多条件查找 | INDEX+MATCH |
| 动态引用 | INDIRECT |
| 按索引取值 | CHOOSE |
| 多值映射 | SWITCH / IFS |`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [31, 16],
                createdAt: Date.now() - 14 * 86400000,
                updatedAt: Date.now() - 14 * 86400000
            },
            {
                id: 1113,
                title: 'WPS 宏与 VBA 入门：录制、运行与调试',
                summary: '用宏自动化重复操作，用 VBA 编写自定义函数。',
                content: `# WPS 宏与 VBA

## 前置准备

### 显示开发工具
1. 文件 → 选项 → 自定义功能区
2. 勾选「开发工具」→ 确定

### 宏安全设置
1. 文件 → 选项 → 安全中心 → 宏设置
2. 选择「禁用无数字签署的所有宏」
3. 建议添加受信任位置

## 宏录制与运行

### 录制宏
1. 开发工具 → 录制宏
2. 设置宏名（不能有空格和中文）
3. 设置快捷键（可选）
4. 选择保存位置
5. 执行操作（所有操作会被记录）
6. 点击「停止录制」

### 运行宏
\`\`\`
方法1：开发工具 → 宏 → 选择宏 → 运行
方法2：按设置的快捷键
方法3：绑定到按钮/图形
\`\`\`

### 编辑宏
1. 打开 VBA 编辑器（Alt+F11）
2. 在左侧项目资源管理器找到模块
3. 双击模块打开代码窗口
4. 修改代码后保存

## VBA 基础语法

### 变量与数据类型
\`\`\`vba
Dim name As String
Dim age As Integer
Dim price As Double
Dim flag As Boolean
Dim dateVal As Date
\`\`\`

### 条件与循环
\`\`\`vba
' If 判断
If score >= 90 Then
    grade = "A"
ElseIf score >= 80 Then
    grade = "B"
Else
    grade = "C"
End If

' For 循环
For i = 1 To 100
    Cells(i, 1).Value = i
Next i

' Do While 循环
Do While Range("A1").Value <> ""
    n = n + 1
    Range("A" & n).Value = Range("A1").Value
    Range("A1").Value = Range("A1").Value - 1
Loop
\`\`\`

### 常用对象操作
\`\`\`vba
' 操作单元格
Range("A1").Value = "Hello"
Cells(1, 1).Font.Bold = True

' 操作工作表
Sheets("Sheet1").Name = "新名称"
Sheets.Add After:=Sheets(Sheets.Count)

' 操作当前工作表
ActiveSheet.Name = "当前表"
ActiveSheet.Cells.Font.Size = 12
\`\`\`

### 常用内置函数
\`\`\`vba
Sub HelloWorld()
    MsgBox "Hello, WPS!"
End Sub

Function Discount(price, level)
    If level >= 3 Then
        Discount = price * 0.7
    Else
        Discount = price * 0.9
    End If
End Function

Function CalcTax(amount As Double) As Double
    CalcTax = amount * 0.13
End Function
\`\`\`

## 实战案例

### 批量处理数据
\`\`\`vba
Sub FormatData()
    Dim lastRow As Long
    Dim i As Integer
    lastRow = Sheets("数据").Cells(Rows.Count, 1).End(xlUp).Row
    
    For i = 2 To lastRow
        Cells(i, 2).Value = Cells(i, 1).Value * 1.1
        Cells(i, 2).NumberFormat = "0.00"
    Next i
    
    MsgBox "处理完成！"
End Sub
\`\`\`

### 数据验证自动化
\`\`\`vba
Sub AddValidation()
    With Range("A2:A100").Validation
        .Delete
        .Add Type:=xlValidateList, Formula1:="选项1,选项2,选项3"
    End With
End Sub
\`\`\`

## 调试技巧
1. 断点：F9 在代码行设断点
2. 单步执行：F8 逐行执行
3. 查看变量：鼠标悬停或 Debug.Print
4. 立即窗口：Ctrl+G 打开

## 保存格式
- 启用宏的工作簿：.xlsm / .etm
- 普通工作簿：不支持宏，保存为 .xlsx`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [27],
                createdAt: Date.now() - 13 * 86400000,
                updatedAt: Date.now() - 13 * 86400000
            },
            {
                id: 1114,
                title: 'WPS 云文档协同：多人协作与权限管理',
                summary: 'WPS 云文档支持实时多人协作、评论、版本历史与权限控制。',
                content: `# WPS 云文档协同

## 开启云文档
1. 打开 WPS → 点击左上角「新建」
2. 选择「云文档」或「新建在线文档」
3. 文档自动保存到云端

## 分享与权限设置

### 分享方式
1. 点击右上角「分享」按钮
2. 选择分享方式：
   - 链接分享：生成链接，设置权限
   - 邀请协作：输入 WPS 账号/手机号

### 权限等级
| 角色 | 可查看 | 可编辑 | 可评论 | 可分享 | 可删除 |
|------|--------|--------|--------|--------|--------|
| 所有者 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 管理员 | ✅ | ✅ | ✅ | ✅ | ❌ |
| 编辑者 | ✅ | ✅ | ✅ | ❌ | ❌ |
| 评论者 | ✅ | ❌ | ✅ | ❌ | ❌ |
| 查看者 | ✅ | ❌ | ❌ | ❌ | ❌ |

### 安全设置
- 开启「仅指定成员可访问」
- 设置有效期：7天/30天/自定义
- 开启「禁止复制、导出、打印」

## 实时协作

### 多人同时编辑
- 每位协作者有不同颜色的光标
- 名字显示在光标旁
- 正在编辑的段落有高亮边框

### 评论功能
\`\`\`
1. 选中要评论的文字/单元格
2. 点击「评论」按钮或按 Ctrl+Alt+M
3. 输入评论内容
4. @某人通知特定成员
5. 解决评论：标记为已解决
\`\`\`

### 版本历史
1. 点击右上角「文件」→「版本历史」
2. 查看所有历史版本列表
3. 对比差异：两个版本并排显示
4. 恢复版本：选择历史版本 → 恢复

## 团队协作技巧

### 模板库
- 创建常用文档模板（周报、会议纪要）
- 团队模板共享

### 文件夹管理
- 创建团队文件夹，集中管理文档
- 拖拽移动文件
- 收藏常用文档

### 通知设置
- 文档更新通知
- 评论/提及通知
- 权限变更通知

## 与本地文档对比
| 功能 | 本地文档 | 云文档 |
|------|----------|--------|
| 存储 | 本地硬盘 | WPS云空间 |
| 协作 | ❌ | ✅ 实时多人 |
| 版本 | 手动备份 | 自动版本历史 |
| 访问 | 仅本机 | 任何设备 |
| 离线 | ✅ | 需联网（可离线编辑后同步） |`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [29, 30],
                createdAt: Date.now() - 12 * 86400000,
                updatedAt: Date.now() - 12 * 86400000
            },
            {
                id: 1115,
                title: 'WPS 数组公式与 SUMPRODUCT 高级应用',
                summary: '数组公式批量计算，SUMPRODUCT 多条件统计，突破普通函数局限。',
                content: `# 数组公式与 SUMPRODUCT

## 数组公式基础

### 什么是数组公式
- 可以同时处理一组（数组）数据的公式
- 用 Ctrl+Shift+Enter 确认（数组公式会自动添加 { }）
- 支持一维和二维数组运算

### 基本运算
\`\`\`excel
' 批量求和
{=SUM(A2:A10*B2:B10)}

' 批量求平均
{=AVERAGE(A2:A10*2)}

' 条件求和
{=SUM(IF(A2:A10>50, A2:A10, 0))}
\`\`\`

### 数组常量
\`\`\`excel
' 一维横向数组
={1,2,3,4,5}

' 一维纵向数组
={1;2;3;4;5}

' 二维数组
={1,2,3;4,5,6;7,8,9}
\`\`\`

### TRANSPOSE 转置
\`\`\`excel
' 将一行数据转为一列
=TRANSPOSE(A1:E1)

' 将一列数据转为一行
=TRANSPOSE(A1:A5)
\`\`\`

## SUMPRODUCT 详解

### 基本语法
\`\`\`excel
=SUMPRODUCT(数组1, [数组2], ...)
\`\`\`

### 核心功能
- 多条件计数
- 多条件求和
- 加权平均
- 跨表统计

### 多条件计数
\`\`\`excel
' 单条件计数
=SUMPRODUCT((A2:A100="华东")*1)

' 多条件计数（AND关系）
=SUMPRODUCT((A2:A100="华东")*(D2:D100>100))

' 多条件计数（OR关系）
=SUMPRODUCT((A2:A100="华东")+(A2:A100="华南"))
\`\`\`

### 多条件求和
\`\`\`excel
' 单条件求和
=SUMPRODUCT((A2:A100="华东")*C2:C100)

' 多条件求和
=SUMPRODUCT((A2:A100="华东")*(B2:B100="产品A")*D2:D100)

' 排除空值
=SUMPRODUCT((A2:A100<>"")*(B2:B100>0)*C2:C100)
\`\`\`

### 加权平均
\`\`\`excel
' 按数量加权计算平均单价
=SUMPRODUCT(单价区域, 数量区域) / SUM(数量区域)

' 示例
=SUMPRODUCT(B2:B10, C2:C10) / SUM(C2:C10)
\`\`\`

## 实战案例

### 案例1：销售数据分析
\`\`\`excel
' 统计华东区销售额>100的订单数
=SUMPRODUCT((A2:A100="华东")*(D2:D100>100))

' 计算各区域销售额
=SUMPRODUCT((区域列="华东")*销售额列)
=SUMPRODUCT((区域列="华南")*销售额列)

' 计算产品A的平均售价
=SUMPRODUCT((产品列="A")*售价列) / SUMPRODUCT((产品列="A")*1)
\`\`\`

### 案例2：成绩统计
\`\`\`excel
' 统计男生90分以上人数
=SUMPRODUCT((性别列="男")*(成绩列>=90))

' 计算女生平均分
=SUMPRODUCT((性别列="女")*成绩列) / SUMPRODUCT((性别列="女")*1)

' 统计各科都及格的人数
=SUMPRODUCT((语文>=60)*(数学>=60)*(英语>=60))
\`\`\`

## 注意事项
| 问题 | 解决方案 |
|------|----------|
| 数组公式不生效 | 确认用 Ctrl+Shift+Enter 结束 |
| SUMPRODUCT 返回错误 | 检查数据范围是否等长 |
| 大数组性能差 | 考虑用 PivotTable 或 VBA |
| 文本数字混合 | 用 -- 或 *1 转为数值 |`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [28, 31],
                createdAt: Date.now() - 11 * 86400000,
                updatedAt: Date.now() - 11 * 86400000
            },
            {
                id: 1201,
                title: '网络安全法律法规与政策入门',
                summary: '了解《网络安全法》《数据安全法》《个人信息保护法》三大基石。',
                content: `# 网络安全法律法规

## 三大法律基石

| 法律 | 核心内容 |
|------|----------|
| 《网络安全法》 | 网络安全运行规则 |
| 《数据安全法》 | 数据分类分级保护 |
| 《个人信息保护法》 | 个人信息处理规则 |

## 重要概念

- 网络主权：我国对境内网络基础设施拥有主权
- 关键信息基础设施：电信、能源、交通、金融
- 数据分类分级：一般/重要/核心数据`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [32, 35],
                createdAt: Date.now() - 30 * 86400000,
                updatedAt: Date.now() - 30 * 86400000
            },
            {
                id: 1202,
                title: '个人信息保护与隐私安全',
                summary: '掌握个人信息保护核心原则，学会在日常上网中保护隐私。',
                content: `# 个人信息保护

## 核心原则

- 合法、正当、必要原则
- 目的限制原则
- 数据最小化原则
- 公开透明原则

## 日常防护

- 使用强密码 + 不同网站不同密码
- 开启双因素认证（2FA）
- 关闭 App 不必要的权限
- 定期检查隐私设置`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [33, 35],
                createdAt: Date.now() - 29 * 86400000,
                updatedAt: Date.now() - 29 * 86400000
            },
            {
                id: 1203,
                title: '社会工程学攻击防范',
                summary: '识别钓鱼邮件、诈骗电话、假冒网站等社会工程学攻击。',
                content: `# 社会工程学攻击防范

## 常见攻击类型

| 类型 | 手段 | 防范 |
|------|------|------|
| 钓鱼邮件 | 伪装合法机构发恶意链接 | 检查域名、不点击 |
| 诈骗电话 | 冒充公检法/客服 | 挂掉电话，官方核实 |
| 假冒网站 | 仿冒真实网站 | 检查 URL、HTTPS |

## 识别钓鱼邮件

1. 检查发件人域名
2. 悬停检查真实 URL
3. 警惕紧急/威胁性语言
4. 不随意打开附件
5. 官方渠道核实`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [36, 32],
                createdAt: Date.now() - 28 * 86400000,
                updatedAt: Date.now() - 28 * 86400000
            },
            {
                id: 1204,
                title: '常见网络威胁与安全防护',
                summary: '了解病毒、木马、勒索软件、SQL 注入等常见威胁与防护措施。',
                content: `# 常见网络威胁与防护

## 威胁类型

- 病毒：自我复制，需宿主
- 木马：伪装成合法程序
- 勒索软件：加密文件要求赎金
- SQL 注入：通过 URL 注入恶意 SQL
- XSS：注入恶意脚本到网页

## 防护措施

\`\`\`
1. 安装正版杀毒软件
2. 及时安装系统补丁
3. 使用强密码 + 2FA
4. 不随意下载软件
5. 定期备份（3-2-1 原则）
6. 使用 HTTPS
7. 开启防火墙
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [34, 37],
                createdAt: Date.now() - 27 * 86400000,
                updatedAt: Date.now() - 27 * 86400000
            },
            {
                id: 1205,
                title: '密码安全与身份认证',
                summary: '创建和管理安全密码，掌握多因素认证原理。',
                content: `# 密码安全与身份认证

## 强密码策略

- 最短 12 位（推荐 16 位以上）
- 包含大小写字母+数字+符号
- 不使用个人信息

## 多因素认证

| 类型 | 示例 | 安全性 |
|------|------|--------|
| 你知道的 | 密码 | 低 |
| 你拥有的 | 手机验证码 | 中 |
| 你是的 | 指纹、人脸 | 高 |

## 密码管理器推荐

- Bitwarden（开源免费）
- 1Password（付费专业）
- KeePass（本地存储）`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [32, 37],
                createdAt: Date.now() - 26 * 86400000,
                updatedAt: Date.now() - 26 * 86400000
            },
            {
                id: 1206,
                title: '网络安全等级考试重点',
                summary: '计算机三级/四级网络工程师考试重点与应试策略。',
                content: `# 网络安全等级考试

## 考试等级

| 等级 | 内容 | 难度 |
|------|------|------|
| 一级 | 基础安全意识 | ⭐ |
| 二级 | 安全法规与应用 | ⭐⭐ |
| 三级 | 安全技术与管理 | ⭐⭐⭐ |
| 四级 | 安全工程实践 | ⭐⭐⭐⭐ |

## 高频考点

- 法律法规：网安法、个保法
- 安全技术：加密、防火墙、VPN
- 应急响应：事件分级、取证、恢复`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [21, 22, 32],
                createdAt: Date.now() - 25 * 86400000,
                updatedAt: Date.now() - 25 * 86400000
            },
            {
                id: 1207,
                title: '加密技术与安全传输基础',
                summary: '对称加密、非对称加密、哈希算法、HTTPS 安全机制。',
                content: `# 加密技术基础

## 加密分类

### 对称加密
- 同一密钥加解密，速度快
- 算法：AES、DES
- 应用：文件/数据库加密

### 非对称加密
- 公钥加密、私钥解密
- 算法：RSA、ECC
- 应用：数字签名、密钥交换

### 哈希算法
- 单向不可逆
- 算法：SHA-256
- 应用：完整性校验

## HTTPS 流程
\`\`\`
1. 客户端请求
2. 服务器返回证书+公钥
3. 验证证书有效性
4. 协商会话密钥
5. 对称加密传输
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [34, 37],
                createdAt: Date.now() - 24 * 86400000,
                updatedAt: Date.now() - 24 * 86400000
            },
            {
                id: 1208,
                title: '网络安全应急响应与处置',
                summary: '从事件发现到事后复盘，掌握应急响应完整流程。',
                content: `# 网络安全应急响应

## 六步法

1. **准备**：制定预案、团队、演练
2. **检测**：监控异常、确认范围
3. **遏制**：隔离系统、切断攻击
4. **根除**：清除恶意代码、修复漏洞
5. **恢复**：恢复系统、验证安全
6. **复盘**：记录过程、改进措施

## 常见事件处置

- 勒索软件：断网→保留信息→离线恢复
- 数据泄露：确认范围→通知用户→评估责任

## 3-2-1 备份原则
- 3 份副本、2 种介质、1 份异地`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [38, 37],
                createdAt: Date.now() - 23 * 86400000,
                updatedAt: Date.now() - 23 * 86400000
            },
            {
                id: 1209,
                title: 'NCRE 全景指南（2024 版）',
                summary: '一至四级全部科目总览，选择最适合你的考试路线。',
                content: `# NCRE 全景指南

## 一级（90 分钟）
- 14 WPS Office / 15 MS Office / 16 Photoshop
- 17 网络安全素质教育 / 18 AI 与大模型基础

## 二级（120 分钟）
- 编程：C/Java/C++/Web/Python
- 数据库：Access/MySQL/openGauss
- 办公：MS/WPS 高级应用 / CAD

## 三级（120 分钟）
- 网络技术/数据库技术/信息安全技术
- 嵌入式系统/Linux 应用与开发

## 四级（90 分钟）
- 网络工程师/数据库工程师
- 信息安全工程师/嵌入式工程师/Linux 工程师`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [21, 22, 39, 40],
                createdAt: Date.now() - 50 * 86400000,
                updatedAt: Date.now() - 50 * 86400000
            },
            {
                id: 1210,
                title: '一级：WPS Office 应用（科目 14）',
                summary: '一级 WPS 考试完整攻略：选择题+操作题全解析。',
                content: `# 一级 WPS Office 应用

## 考试结构
- 选择题 20 分 + 文字 20 分 + 表格 20 分 + 演示 20 分 + 综合 20 分

## 高频考点
- 计算机硬件/软件基础
- 数制转换、字符编码
- WPS 三大组件操作
- 网络安全基础`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [21, 41],
                createdAt: Date.now() - 48 * 86400000,
                updatedAt: Date.now() - 48 * 86400000
            },
            {
                id: 1211,
                title: '一级：MS Office 应用（科目 15）',
                summary: '一级 MS Office 考试攻略，Word/Excel/PPT 操作全解析。',
                content: `# 一级 MS Office 应用

## 考试结构
- 选择题 20 + Word 20 + Excel 20 + PPT 20 + 综合 20

## Word 高频操作
- 字体/段落格式、项目符号
- 边框底纹、分栏、首字下沉
- 图文混排、页眉页脚

## Excel 高频操作
- SUM/AVERAGE/MAX/MIN
- 条件格式、数据筛选排序
- 数据透视表、图表`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [21, 42],
                createdAt: Date.now() - 47 * 86400000,
                updatedAt: Date.now() - 47 * 86400000
            },
            {
                id: 1212,
                title: '一级：Photoshop 应用（科目 16）',
                summary: '一级 PS 考试攻略：选区、图层、滤镜、蒙版四大技能。',
                content: `# 一级 Photoshop 应用

## 四大核心
- **选区**：选框/套索/魔棒
- **图层**：样式/混合模式/图层组
- **滤镜**：模糊/锐化/扭曲/风格化
- **蒙版**：快速蒙版/矢量蒙版

## 高频操作题
- 海报设计、图片修复
- 文字特效、图像合成`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [21, 43],
                createdAt: Date.now() - 46 * 86400000,
                updatedAt: Date.now() - 46 * 86400000
            },
            {
                id: 1213,
                title: '一级：AI 与大模型基础（科目 18）',
                summary: 'AI 新科目：大模型原理、Prompt 技巧与应用实践。',
                content: `# 一级 AI 与大模型基础

## 核心知识
- AI 发展历程、图灵测试
- Transformer 架构简介
- Prompt Engineering 技巧
- AI 伦理与治理

## 高频考点
1. 图灵测试意义
2. Transformer 核心创新
3. 大模型幻觉问题
4. AI 生成内容版权`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [21, 44],
                createdAt: Date.now() - 45 * 86400000,
                updatedAt: Date.now() - 45 * 86400000
            },
            {
                id: 1214,
                title: '二级：C 语言程序设计（科目 24）',
                summary: '二级 C 语言考试攻略：语法重点、编程模板、常见算法。',
                content: `# 二级 C 语言

## 考试结构
- 选择 40 + 填空 18 + 改错 18 + 设计 24

## 核心考点
- 数据类型/运算符/控制结构
- 数组/字符串/函数/指针

## 高频算法
- 冒泡排序、二分查找
- 链表操作、字符串处理`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 45],
                createdAt: Date.now() - 44 * 86400000,
                updatedAt: Date.now() - 44 * 86400000
            },
            {
                id: 1215,
                title: '二级：Java 语言程序设计（科目 28）',
                summary: '二级 Java 考试攻略：面向对象、集合框架、编程模板。',
                content: `# 二级 Java 语言

## 考试结构
- 选择 40 + 基本操作 18 + 简单应用 24 + 综合应用 18

## 核心考点
- 面向对象（类/继承/接口/多态）
- 集合框架（ArrayList/HashMap）
- 异常处理、IO 流`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 46],
                createdAt: Date.now() - 43 * 86400000,
                updatedAt: Date.now() - 43 * 86400000
            },
            {
                id: 1216,
                title: '二级：Python 语言程序设计（科目 66）',
                summary: '二级 Python 考试攻略：语法、数据结构、面向对象、文件操作。',
                content: `# 二级 Python 语言

## 考试结构
- 选择 40 + 基本编程 18 + 简单应用 24 + 综合应用 18

## 核心考点
- 数据类型：list/dict/set/tuple
- 控制结构、函数、模块
- 文件操作、异常处理

## 高频代码
- CSV/JSON 读写
- 列表/字典推导式
- 数据排序与筛选`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 49],
                createdAt: Date.now() - 42 * 86400000,
                updatedAt: Date.now() - 42 * 86400000
            },
            {
                id: 1217,
                title: '二级：C++/Web 程序设计（科目 61/64）',
                summary: '二级 C++ 与 Web 程序设计要点与模板。',
                content: `# 二级 C++ / Web

## C++ 核心
- 类与对象、继承多态
- STL 容器、模板
- 智能指针

## Web 核心
- HTML5/CSS3/JavaScript
- DOM/BOM、AJAX/Fetch
- jQuery/Bootstrap`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 47, 48],
                createdAt: Date.now() - 41 * 86400000,
                updatedAt: Date.now() - 41 * 86400000
            },
            {
                id: 1218,
                title: '二级：数据库类（Access/MySQL/openGauss）',
                summary: '二级数据库三科对比与 SQL 实战技巧。',
                content: `# 二级数据库

## 三科对比
- 29 Access / 63 MySQL / 68 openGauss

## 必考 SQL
- 查询/聚合/连接/子查询
- 增删改/事务

## 设计基础
- 三范式、E-R 图
- 主键/外键/索引`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 50, 51, 52],
                createdAt: Date.now() - 40 * 86400000,
                updatedAt: Date.now() - 40 * 86400000
            },
            {
                id: 1219,
                title: '二级：办公软件高级应用（MS/WPS）',
                summary: '二级 MS/WPS 高级应用：长文档、数据分析、演示设计。',
                content: `# 二级办公软件高级应用

## 考试结构
- Word 长文档 30 + Excel 数据分析 30 + PPT 综合 20 + 选择 20

## Word 考点
- 多级标题、自动目录
- 页眉页脚、分节控制
- 交叉引用、邮件合并

## Excel 考点
- IFS/SUMIFS/VLOOKUP
- 数据透视表、条件格式
- 宏录制与编辑`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 53],
                createdAt: Date.now() - 39 * 86400000,
                updatedAt: Date.now() - 39 * 86400000
            },
            {
                id: 1220,
                title: '二级：CAD 设计与综合应用（科目 69）',
                summary: '二级 CAD 要点：绘图命令、编辑命令、标注与打印。',
                content: `# 二级 CAD 设计

## 核心命令
- **绘图**：Line/Circle/Rectangle/Polyline
- **编辑**：Copy/Move/Rotate/Mirror/Array
- **标注**：线性/对齐/半径/角度

## 高频操作题
- 零件图绘制+尺寸标注
- 建筑平面图
- 图层管理、块操作`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [22, 54],
                createdAt: Date.now() - 38 * 86400000,
                updatedAt: Date.now() - 38 * 86400000
            },
            {
                id: 1221,
                title: '三级：网络技术（科目 35）',
                summary: '三级网络技术：OSI、路由交换、网络安全、无线网络。',
                content: `# 三级网络技术

## 考试结构
- 选择 40 + 填空 40 + 应用 20

## 核心知识
- OSI 七层模型、TCP/IP
- IP 地址与子网划分
- 路由协议（RIP/OSPF/BGP）
- 防火墙、VPN、IDS/IPS`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [39, 55],
                createdAt: Date.now() - 37 * 86400000,
                updatedAt: Date.now() - 37 * 86400000
            },
            {
                id: 1222,
                title: '三级：数据库技术（科目 36）',
                summary: '三级数据库技术：SQL 高级、存储过程、触发器、优化。',
                content: `# 三级数据库技术

## 核心知识
- SQL 高级：窗口函数/CTE/全文索引
- 存储过程与触发器
- 数据库设计：三范式/E-R 图
- 事务与锁机制`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [39, 56],
                createdAt: Date.now() - 36 * 86400000,
                updatedAt: Date.now() - 36 * 86400000
            },
            {
                id: 1223,
                title: '三级：信息安全技术（科目 38）',
                summary: '三级信息安全：加密算法、安全协议、渗透测试、法规。',
                content: `# 三级信息安全技术

## 核心知识
- 加密：AES/RSA/SHA-256
- 数字签名流程
- 安全协议：SSL/TLS/IPsec
- 渗透测试流程与工具
- 法律法规：网安法/密码法`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [39, 57],
                createdAt: Date.now() - 35 * 86400000,
                updatedAt: Date.now() - 35 * 86400000
            },
            {
                id: 1224,
                title: '三级：嵌入式系统开发技术（科目 39）',
                summary: '三级嵌入式：ARM 架构、RTOS、硬件接口、驱动编程。',
                content: `# 三级嵌入式系统

## 核心知识
- ARM 处理器架构
- 硬件接口：UART/SPI/I2C/GPIO
- RTOS：FreeRTOS/μC/OS
- 开发工具链：Keil/GCC/OpenOCD`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [39, 58],
                createdAt: Date.now() - 34 * 86400000,
                updatedAt: Date.now() - 34 * 86400000
            },
            {
                id: 1225,
                title: '三级：Linux 应用与开发技术（科目 71）',
                summary: '三级 Linux：Shell 编程、系统管理、网络服务、C 开发。',
                content: `# 三级 Linux 应用

## 核心知识
- Shell 编程：变量/循环/函数
- 系统管理：用户/权限/进程/服务
- 网络服务：DHCP/DNS/Web/防火墙
- C 语言文件操作与系统调用`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [39, 59],
                createdAt: Date.now() - 33 * 86400000,
                updatedAt: Date.now() - 33 * 86400000
            },
            {
                id: 1226,
                title: '四级：网络工程师（科目 41）',
                summary: '四级网络工程师：网络架构、路由交换、QoS、实战。',
                content: `# 四级网络工程师

## 核心知识
- 网络架构设计（核心/汇聚/接入）
- OSPF/BGP/STP 高级配置
- QoS 与流量工程
- VPN/防火墙/IPS`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [40, 60],
                createdAt: Date.now() - 32 * 86400000,
                updatedAt: Date.now() - 32 * 86400000
            },
            {
                id: 1227,
                title: '四级：数据库工程师（科目 42）',
                summary: '四级数据库工程师：架构、优化、恢复、分布式。',
                content: `# 四级数据库工程师

## 核心知识
- 架构：单机/主从/集群/分布式
- 性能优化：索引/SQL 重写/读写分离
- 故障恢复：REDO/UNDO/检查点
- 分布式：CAP/一致性/分库分表`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [40, 61],
                createdAt: Date.now() - 31 * 86400000,
                updatedAt: Date.now() - 31 * 86400000
            },
            {
                id: 1228,
                title: '四级：信息安全工程师（科目 44）',
                summary: '四级信息安全：架构、攻防、审计、合规治理。',
                content: `# 四级信息安全工程师

## 核心知识
- 纵深防御/等保 2.0/ISO 27001
- 高级攻防：渗透流程/Web 攻击
- 防御体系：WAF/NDR/EDR/SOAR
- 密码工程：国密/PKI/KMS
- 应急响应与取证`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [40, 62],
                createdAt: Date.now() - 30 * 86400000,
                updatedAt: Date.now() - 30 * 86400000
            },
            {
                id: 1229,
                title: '四级：嵌入式系统开发工程师（科目 45）',
                summary: '四级嵌入式工程师：ARM Cortex、RTOS、驱动、优化。',
                content: `# 四级嵌入式工程师

## 核心知识
- ARM Cortex-M/A 系列
- RTOS：FreeRTOS 多任务/信号量/队列
- 驱动开发：GPIO/UART/SPI/I2C
- 系统优化：中断/内存/低功耗`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [40, 63],
                createdAt: Date.now() - 29 * 86400000,
                updatedAt: Date.now() - 29 * 86400000
            },
            {
                id: 1230,
                title: '四级：Linux 应用与开发工程师（科目 46）',
                summary: '四级 Linux 工程师：内核、驱动、调优、嵌入式 Linux。',
                content: `# 四级 Linux 工程师

## 核心知识
- 内核机制：进程/内存/文件系统
- 内核编程：字符设备驱动
- 性能调优：调度/内存/IO
- 嵌入式 Linux：Buildroot/Yocto/U-Boot`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [40, 64],
                createdAt: Date.now() - 28 * 86400000,
                updatedAt: Date.now() - 28 * 86400000
            },
            {
                id: 1231,
                title: 'WPS 文字 VBA 自动化编程',
                summary: 'WPS VBA 编程入门：宏录制、对象模型、常用代码模板。',
                content: `# WPS 文字 VBA 自动化

## VBA 基础
- 宏的概念与录制
- 编辑器打开：Alt+F11
- 常用对象：Document/Range/Selection

## 常用代码模板

\`\`\`vba
' 批量替换文字
Sub BatchReplace()
    Selection.Find.ClearFormatting
    Selection.Find.Replacement.ClearFormatting
    With Selection.Find
        .Text = "查找内容"
        .Replacement.Text = "替换内容"
        .Forward = True
        .Wrap = wdFindContinue
    End With
    Selection.Find.Execute Replace:=wdReplaceAll
End Sub

' 统计字数
Sub WordCount()
    MsgBox "当前文档字数: " & ActiveDocument.Words.Count
End Sub
\`\`\`

## 进阶技巧
- 动态数组处理表格
- 邮件合并 VBA 自动化
- 与 Excel 数据联动`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [65, 23],
                createdAt: Date.now() - 25 * 86400000,
                updatedAt: Date.now() - 25 * 86400000
            },
            {
                id: 1232,
                title: 'WPS 表格 Power Query 数据处理',
                summary: 'Power Query 数据清洗、合并、透视，告别手动处理大数据。',
                content: `# Power Query 数据处理

## 核心功能
- 获取数据源：Excel/CSV/数据库/网页
- 数据清洗：删除重复、拆分列、合并列、透视
- 数据合并：追加查询、合并查询
- 参数化：创建参数动态引用

## 实战案例
1. 多表合并到一张表
2. 批量合并 Excel 文件
3. 动态数据透视报表
4. 条件列与自定义列

## M 语言基础
\`\`\`powerquery
let
    源 = Excel.Workbook(File.Contents("文件路径.xlsx"), null, true),
    Sheet1_Sheet = 源{[Item="Sheet1",Kind="Sheet"]}[Data],
    提升的表头 = Table.PromoteHeaders(Sheet1_Sheet, [PromoteAllScalars=true])
in
    提升的表头
\`\`\``,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [65, 16],
                createdAt: Date.now() - 24 * 86400000,
                updatedAt: Date.now() - 24 * 86400000
            },
            {
                id: 1233,
                title: 'WPS 演示高级动画与交互',
                summary: '高级动画设计、触发器、宏动作、演示交互控制。',
                content: `# WPS 演示高级动画

## 动画层次
- 进入/强调/退出/路径
- 动画刷复制动画
- 计时：与上一动画同时/之后

## 触发器交互
- 点击触发动画
- 书签跳转
- 超链接动作

## 实战案例
1. 产品发布会动画流程
2. 交互式菜单导航
3. 数据图表分步动画
4. 课件触发器控制`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [65, 17],
                createdAt: Date.now() - 23 * 86400000,
                updatedAt: Date.now() - 23 * 86400000
            },
            {
                id: 1234,
                title: 'WPS VBA 高级：对话框、API 与事件',
                summary: 'VBA 高级编程：用户窗体、API 调用、事件响应、错误处理。',
                content: `# WPS VBA 高级编程

## 用户窗体
- 创建自定义对话框
- 常用控件：文本框/列表框/命令按钮
- 模式与非模式显示

## API 调用
\`\`\`vba
#Declare PtrSafe Function GetVolumeInformation Lib "kernel32" _
    (ByVal lpRootPathName As String, _
     ByVal lpVolumeNameBuffer As String, _
     ByVal nVolumeNameSize As Long, _
     lpVolumeSerialNumber As LongPtr, _
     lpMaximumComponentLength As Long, _
     lpFileSystemFlags As Long, _
     ByVal lpFileSystemNameBuffer As String, _
     ByVal nFileSystemNameSize As Long) As Long
\`\`\`

## 事件编程
- Document_New/Document_Open
- Document_ContentControlOnEnter
- Application-level 事件

## 错误处理
- On Error GoTo 语句
- Err 对象使用
- 全局错误处理器`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [66, 65],
                createdAt: Date.now() - 22 * 86400000,
                updatedAt: Date.now() - 22 * 86400000
            },
            {
                id: 1235,
                title: 'Python + WPS 自动化：COM 接口编程',
                summary: '用 Python 驱动 WPS：pywin32 COM 接口，批量办公自动化。',
                content: `# Python + WPS COM 自动化

## 环境准备
\`\`\`bash
pip install pywin32
\`\`\`

## 连接 WPS 应用
\`\`\`python
import win32com.client

# 连接 WPS 文字
wps = win32com.client.Dispatch("Kwps.Application")
doc = wps.Documents.Open("文件.docx")

# 连接 WPS 表格
et = win32com.client.Dispatch("Ket.Application")
wb = et.Workbooks.Open("文件.xlsx")

# 连接 WPS 演示
wpp = win32com.client.Dispatch("Kwpp.Application")
pres = wpp.Presentations.Open("文件.pptx")
\`\`\`

## 实战案例
1. 批量合并 Word 文档
2. 自动生成 Excel 报表
3. 批量转换 PPT 为 PDF
4. 邮件合并自动化

## 异常处理
- COM 超时处理
- 文档锁定检测
- 进程清理`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 6,
                tagIds: [66, 67],
                createdAt: Date.now() - 21 * 86400000,
                updatedAt: Date.now() - 21 * 86400000
            },
            {
                id: 1236,
                title: 'Python 装饰器与元编程',
                summary: '装饰器原理、高阶函数、闭包、元类与 metaclass。',
                content: `# Python 装饰器与元编程

## 装饰器基础
\`\`\`python
import functools
import time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(f"{func.__name__} 耗时: {time.time()-start:.2f}s")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)

slow_function()
\`\`\`

## 装饰器叠加与参数
\`\`\`python
def repeat(n):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")
\`\`\`

## 元编程
- property/descriptor 协议
- __init_subclass__
- metaclass 元类
- 装饰类 dataclass 原理`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [67, 10],
                createdAt: Date.now() - 20 * 86400000,
                updatedAt: Date.now() - 20 * 86400000
            },
            {
                id: 1237,
                title: 'Python 并发编程：多线程/多进程/协程',
                summary: 'GIL 机制、threading/multiprocessing/asyncio 全面解析。',
                content: `# Python 并发编程

## GIL 全局解释器锁
- CPython GIL 的工作原理
- 何时不受 GIL 限制（IO、C 扩展）
- 如何绕过 GIL

## 多线程
\`\`\`python
import threading
import concurrent.futures

def task(name):
    return f"Hello {name}"

with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
    results = list(executor.map(task, ["A","B","C"]))
\`\`\`

## 多进程
\`\`\`python
import multiprocessing

def worker(x):
    return x * x

if __name__ == "__main__":
    with multiprocessing.Pool(processes=4) as pool:
        print(pool.map(worker, [1,2,3,4]))
\`\`\`

## 协程 asyncio
\`\`\`python
import asyncio

async def fetch_data():
    await asyncio.sleep(1)
    return "data"

async def main():
    results = await asyncio.gather(fetch_data(), fetch_data())

asyncio.run(main())
\`\`\`

## 选型指南
- IO 密集 → 协程/多线程
- CPU 密集 → 多进程`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [67, 9],
                createdAt: Date.now() - 19 * 86400000,
                updatedAt: Date.now() - 19 * 86400000
            },
            {
                id: 1238,
                title: 'Python 设计模式实战',
                summary: '23 种设计模式在 Python 中的实现与应用场景。',
                content: `# Python 设计模式

## 创建型模式
- **单例**：模块级变量或 __new__ 控制
- **工厂**：根据类型创建对象
- **建造者**：分步骤创建复杂对象
- **原型**：深拷贝快速创建

## 结构型模式
- **适配器**：接口转换
- **装饰器**：动态添加功能
- **代理**：控制对象访问
- **组合**：树形结构

## 行为型模式
- **策略**：算法族可互换
- **观察者**：事件订阅
- **命令**：请求封装
- **状态**：状态机

## 实战案例
\`\`\`python
# 策略模式示例
from abc import ABC, abstractmethod

class PaymentStrategy(ABC):
    @abstractmethod
    def pay(self, amount): pass

class Alipay(PaymentStrategy):
    def pay(self, amount):
        print(f"支付宝支付: {amount}元")

class WeChatPay(PaymentStrategy):
    def pay(self, amount):
        print(f"微信支付: {amount}元")

class Order:
    def __init__(self, strategy: PaymentStrategy):
        self.strategy = strategy
    def checkout(self, amount):
        self.strategy.pay(amount)
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [68, 10],
                createdAt: Date.now() - 18 * 86400000,
                updatedAt: Date.now() - 18 * 86400000
            },
            {
                id: 1239,
                title: 'Python 性能优化与 Profiling',
                summary: '性能分析工具、优化策略、内存管理、profiling 实战。',
                content: `# Python 性能优化

## 性能分析
\`\`\`bash
# cProfile 性能分析
python -m cProfile -s cumulative script.py

# line_profiler 逐行分析
pip install line_profiler
kernprof -l -v script.py

# memory_profiler 内存分析
pip install memory_profiler
python -m memory_profiler script.py
\`\`\`

## 优化策略
- 算法优化：时间复杂度分析
- 数据结构选择：set/dict vs list
- 生成器与迭代器节省内存
- 批量操作代替循环
- 缓存：lru_cache/Redis

## 常见陷阱
- 全局解释器锁 GIL
- 可变默认参数
- 循环引用与内存泄漏
- O(n²) 操作优化`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [68, 8],
                createdAt: Date.now() - 17 * 86400000,
                updatedAt: Date.now() - 17 * 86400000
            },
            {
                id: 1240,
                title: 'Python 类型系统与 Type Hints',
                summary: '类型注解、Protocol、Generic、TypedDict、mypy 静态检查。',
                content: `# Python 类型系统

## 基础类型注解
\`\`\`python
def greet(name: str, times: int = 1) -> str:
    return (f"Hello, {name}! ") * times

from typing import List, Dict, Optional

def find_user(users: List[Dict[str, str]], user_id: int) -> Optional[Dict[str, str]]:
    for user in users:
        if user.get("id") == str(user_id):
            return user
    return None
\`\`\`

## 高级类型
- **Generic**：泛型类/函数
- **Protocol**：结构化接口
- **TypedDict**：类型化字典
- **Literal**：字面量类型
- **Union/Optional**：联合类型

## mypy 静态检查
\`\`\`bash
pip install mypy
mypy --strict script.py
\`\`\`

## 第三方库
- pydantic：数据校验
- dataclasses：类型安全的数据类`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [67, 10],
                createdAt: Date.now() - 16 * 86400000,
                updatedAt: Date.now() - 16 * 86400000
            },
            {
                id: 1241,
                title: 'Web 渗透测试实战',
                summary: '渗透测试方法论、OWASP Top 10、Burp Suite 实战。',
                content: `# Web 渗透测试实战

## 方法论
- PTES 渗透测试执行标准
- OWASP Testing Guide
- 信息收集 → 漏洞扫描 → 漏洞利用 → 后渗透

## 信息收集
- 被动：whois/dns/搜索引擎/Shodan
- 主动：端口扫描（Nmap）、目录扫描（dirsearch）

## 漏洞扫描
- Burp Suite 扫描
- OWASP ZAP
- Nuclei 模板扫描

## OWASP Top 10
1. 注入（SQL/LDAP/命令注入）
2. 失效的访问控制
3. 敏感数据暴露
4. XXE 漏洞
5. 访问控制失效（认证/授权）
6. 安全配置错误
7. 跨站脚本 XSS
8. 反序列化漏洞
9. 组件漏洞
10. API 安全

## 实战流程
1. Burp Suite 配置与代理
2. 主动扫描与被动扫描
3. SQL 注入手工测试
4. XSS 反射型/存储型/DOM 型
5. CSRF Token 攻击
6. 文件上传漏洞

⚠️ 仅用于授权测试，切勿用于非法用途`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [69, 32],
                createdAt: Date.now() - 15 * 86400000,
                updatedAt: Date.now() - 15 * 86400000
            },
            {
                id: 1242,
                title: '逆向工程入门：x64dbg/IDA',
                summary: '逆向分析基础：汇编、反汇编工具、脱壳、代码还原。',
                content: `# 逆向工程入门

## 基础知识
- x86/x64 汇编基础
- PE 文件结构
- 常见保护机制：加壳/加密/反调试

## 常用工具
- **x64dbg**：动态调试
- **IDA Pro**：反汇编
- **Ghidra**：免费逆向平台
- **PE-bear**：PE 查看器
- **OllyDbg**：经典调试器

## 实战步骤
1. 识别文件类型与保护
2. 脱壳（若有壳保护）
3. 定位关键函数
4. 分析算法逻辑
5. 编写 KeyGen 或补丁

## 重要寄存器
- EIP/RIP：指令指针
- EBP/RBP：基址指针
- ESP/RSP：栈指针
- EAX/RAX：累加器/返回值
- ECX/RCX：计数寄存器

⚠️ 仅供学习研究，遵守法律法规`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [69, 34],
                createdAt: Date.now() - 14 * 86400000,
                updatedAt: Date.now() - 14 * 86400000
            },
            {
                id: 1243,
                title: '恶意代码分析基础',
                summary: '静态分析、动态分析、沙箱分析、可疑行为识别。',
                content: `# 恶意代码分析基础

## 分析方法
- **静态分析**：不运行代码，分析文件结构、字符串、API 调用
- **动态分析**：在受控环境中运行，观察行为
- **沙箱分析**：自动化分析平台（Cuckoo Sandbox）

## 静态分析步骤
1. 文件类型识别
2. PE 结构查看
3. 字符串与资源分析
4. 导入表分析（关键 API）
5. 反汇编查看

## 动态分析步骤
1. 搭建分析环境（虚拟机）
2. 配置监控工具
3. 运行样本并观察
4. 记录行为特征
5. 提取 IOC

## 可疑行为特征
- 异常网络连接
- 修改注册表
- 创建计划任务
- 自我复制
- 加密/压缩文件
- 注入其他进程

⚠️ 仅在隔离环境中分析，严禁在生产系统运行`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [70, 32],
                createdAt: Date.now() - 13 * 86400000,
                updatedAt: Date.now() - 13 * 86400000
            },
            {
                id: 1244,
                title: '高级密码学应用',
                summary: '对称加密、非对称加密、哈希、国密算法、PKI 体系。',
                content: `# 高级密码学应用

## 加密算法分类

### 对称加密
- **AES**：标准加密算法
- **DES/3DES**：历史算法
- **SM4**：国密对称加密

### 非对称加密
- **RSA**：公钥加密/签名
- **ECC**：椭圆曲线加密
- **SM2**：国密非对称加密

### 哈希算法
- **SHA-256/SHA-3**
- **MD5**（已不安全）
- **SM3**：国密哈希

## 实战应用
\`\`\`python
from cryptography.fernet import Fernet

# 对称加密
key = Fernet.generate_key()
cipher = Fernet(key)
encrypted = cipher.encrypt(b"Hello World")
decrypted = cipher.decrypt(encrypted)

# RSA 加密
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes

private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
public_key = private_key.public_key()
\`\`\`

## PKI 体系
- 证书颁发机构 CA
- 数字证书 X.509
- 证书吊销列表 CRL
- 在线证书状态协议 OCSP

## 国密标准
- SM2/SM3/SM4 算法
- 国密 SSL 协议
- 国密硬件加密机`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [70, 34],
                createdAt: Date.now() - 12 * 86400000,
                updatedAt: Date.now() - 12 * 86400000
            },
            {
                id: 1245,
                title: '数字取证与证据分析',
                summary: '磁盘取证、内存取证、日志分析、证据保全链。',
                content: `# 数字取证与证据分析

## 取证流程
1. 证据保全（hash 校验）
2. 证据镜像（磁盘/内存镜像）
3. 数据分析（文件恢复/日志分析）
4. 证据分析（关联分析/时间线）
5. 报告生成

## 常用工具
- **FTK Imager**：磁盘镜像
- **Autopsy**：取证分析
- **Volatility**：内存取证
- **EnCase**：商业取证平台

## 关键技术
- 文件系统恢复（NTFS/FAT32/EXT）
- 已删除文件恢复
- 注册表分析
- 网络日志分析
- 内存 dump 分析

## 法律要求
- 证据保全链（Chain of Custody）
- 完整性校验（SHA-256）
- 取证日志记录
- 专家证言准备`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [70, 38],
                createdAt: Date.now() - 11 * 86400000,
                updatedAt: Date.now() - 11 * 86400000
            },
            {
                id: 1246,
                title: 'Spring Boot 高级特性',
                summary: 'AOP、事务管理、缓存、消息队列、安全认证。',
                content: `# Spring Boot 高级特性

## AOP 面向切面
\`\`\`java
@Aspect
@Component
public class LoggingAspect {
    @Before("execution(* com.example.service.*.*(..))")
    public void logBefore(JoinPoint joinPoint) {
        log.info("方法调用: {}", joinPoint.getSignature());
    }
}
\`\`\`

## 事务管理
- @Transactional 传播行为
- 事务隔离级别
- 编程式事务

## 缓存
- Spring Cache + Redis
- @Cacheable/@CacheEvict
- 多级缓存

## 消息队列
- RabbitMQ/Kafka 集成
- 异步消息处理
- 死信队列

## 安全认证
- Spring Security + JWT
- OAuth2 登录
- RBAC 权限控制`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [71, 2],
                createdAt: Date.now() - 10 * 86400000,
                updatedAt: Date.now() - 10 * 86400000
            },
            {
                id: 1247,
                title: 'JVM 性能调优实战',
                summary: 'JVM 内存模型、GC 调优、性能监控工具、故障排查。',
                content: `# JVM 性能调优

## 内存模型
- 堆内存（新生代/老年代）
- 方法区/元空间
- 虚拟机栈/本地方法栈
- 程序计数器

## GC 调优
- 垃圾回收器：Serial/Parallel/CMS/G1/ZGC
- GC 日志分析
- 对象分配与晋升

\`\`\`bash
# GC 日志参数
-XX:+PrintGCDetails
-XX:+PrintGCDateStamps
-Xlog:gc*:file=gc.log

# 常用内存参数
-Xms512m -Xmx2g
-XX:NewRatio=2
-XX:SurvivorRatio=8
\`\`\`

## 监控工具
- JVisualVM
- JConsole
- Arthas（阿里开源）
- SkyWalking

## 常见问题
- OOM 内存溢出
- 内存泄漏定位
- CPU 飙高排查
- 死锁检测`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [72, 1],
                createdAt: Date.now() - 9 * 86400000,
                updatedAt: Date.now() - 9 * 86400000
            },
            {
                id: 1248,
                title: '微服务架构设计',
                summary: '服务拆分、注册发现、配置中心、网关、链路追踪。',
                content: `# 微服务架构设计

## 核心组件
- **服务注册发现**：Nacos/Eureka/Consul
- **配置中心**：Nacos/Apollo/Spring Cloud Config
- **API 网关**：Spring Cloud Gateway/Kong
- **服务调用**：OpenFeign/gRPC
- **链路追踪**：SkyWalking/Zipkin/Jaeger

## 服务拆分原则
- 单一职责
- 限界上下文（DDD）
- 服务自治
- 数据隔离

## 分布式问题
- 分布式事务：Seata/TCC/Saga
- 分布式锁：Redis/Zookeeper
- 分布式 ID：雪花算法/Snowflake
- 限流降级：Sentinel/Hystrix

## 实战架构
\`\`\`
用户服务 → 订单服务 → 支付服务
    ↓            ↓            ↓
  商品服务    库存服务    通知服务
\`\`\`

## 部署方案
- Docker + Kubernetes
- Service Mesh（Istio）
- Serverless 架构`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [72, 2],
                createdAt: Date.now() - 8 * 86400000,
                updatedAt: Date.now() - 8 * 86400000
            },
            {
                id: 1249,
                title: 'Windows 开发环境一键配置',
                summary: 'Windows 开发环境搭建：WSL2、Git、VS Code、Python、Java 全套配置。',
                content: `# Windows 开发环境配置

## 必装工具清单
| 工具 | 下载地址 | 说明 |
|------|---------|------|
| Git | git-scm.com | 版本控制 |
| VS Code | code.visualstudio.com | 推荐 IDE |
| Python | python.org | 编程语言 |
| Java 17 | adoptopenjdk.net | LTS 版本 |
| Node.js | nodejs.org | JS 运行时 |

## WSL2 安装
\`\`\`powershell
wsl --install
wsl --set-default-version 2
# 重启后安装 Ubuntu
\`\`\`

## Chocolatey 包管理
\`\`\`powershell
# 管理员权限运行
Set-ExecutionPolicy Bypass
# 安装 Chocolatey
Invoke-Expression ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
# 批量安装
choco install git vscode python jdk17 nodejs -y
\`\`\`

## winget 命令行
\`\`\`powershell
winget install Git.Git Microsoft.VisualStudioCode Python.Python.3.17 EclipseAdoptium.Temurin.17.JDK
\`\`\`

## 环境变量检查
\`\`\`cmd
git --version
python --version
java -version
node --version
\`\`\``,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [102, 103],
                createdAt: Date.now() - 5 * 86400000,
                updatedAt: Date.now() - 5 * 86400000
            },
            {
                id: 1250,
                title: 'macOS 开发环境配置',
                summary: 'Mac 开发环境：Homebrew、Xcode CLI、Python、Java、Docker。',
                content: `# macOS 开发环境配置

## Homebrew 安装
\`\`\`bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
\`\`\`

## 必装工具
\`\`\`bash
# 命令行工具
xcode-select --install

# Git（自带，检查版本）
git --version

# Python
brew install python@3.12

# Java 17
brew install openjdk@17
sudo ln -sfn $(brew --prefix)/opt/openjdk@17/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk-17.jdk

# Node.js
brew install node

# VS Code
brew install --cask visual-studio-code

# Docker Desktop
brew install --cask docker

# iTerm2 + Oh My Zsh
brew install --cask iterm2
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
\`\`\`

## 常用插件
- zsh-autosuggestions
- zsh-syntax-highlighting
- git 插件`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [102, 103],
                createdAt: Date.now() - 5 * 86400000,
                updatedAt: Date.now() - 5 * 86400000
            },
            {
                id: 1251,
                title: 'Linux 开发环境配置（Ubuntu/CentOS）',
                summary: 'Linux 下开发环境全配置：apt/yum、编译工具链、常用服务。',
                content: `# Linux 开发环境配置

## Ubuntu/Debian
\`\`\`bash
# 更新系统
sudo apt update && sudo apt upgrade

# 基础开发工具
sudo apt install -y build-essential git curl wget vim

# Python
sudo apt install -y python3 python3-pip python3-venv

# Java 17
sudo apt install -y openjdk-17-jdk

# Node.js (nvm)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install 20

# Docker
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER

# MySQL / PostgreSQL
sudo apt install -y mysql-server postgresql

# Redis
sudo apt install -y redis-server
\`\`\`

## CentOS/RHEL
\`\`\`bash
sudo dnf groupinstall "Development Tools"
sudo dnf install -y git python3 java-17-openjdk nodejs npm
\`\`\`

## 一键脚本
可使用 devbox、conda、asdf 等版本管理工具`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [102, 101],
                createdAt: Date.now() - 4 * 86400000,
                updatedAt: Date.now() - 4 * 86400000
            },
            {
                id: 1252,
                title: 'VS Code 配置与必备插件',
                summary: 'VS Code 最佳配置：主题、字体、插件、快捷键、调试配置。',
                content: `# VS Code 配置指南

## 必装插件
| 插件 | 用途 |
|------|------|
| ESLint | JS/TS 代码检查 |
| Prettier | 代码格式化 |
| GitLens | Git 增强 |
| Python | Python 开发 |
| Java Extension Pack | Java 开发 |
| Spring Boot Extension | Spring 开发 |
| Docker | Docker 支持 |
| Remote SSH | 远程开发 |
| Chinese Language Pack | 中文界面 |

## settings.json 推荐
\`\`\`json
{
    "editor.fontSize": 14,
    "editor.tabSize": 4,
    "editor.formatOnSave": true,
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "workbench.colorTheme": "Dracula",
    "files.autoSave": "afterDelay",
    "files.exclude": {
        "**/node_modules": true,
        "**/.git": true
    }
}
\`\`\`

## 快捷键
- Ctrl+Shift+P：命令面板
- Ctrl+P：快速打开文件
- Ctrl+D：选中相同内容
- Ctrl+\`：集成终端
- Alt+↑/↓：移动行`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [99, 102],
                createdAt: Date.now() - 4 * 86400000,
                updatedAt: Date.now() - 4 * 86400000
            },
            {
                id: 1253,
                title: 'Git 从入门到精通',
                summary: 'Git 完整教程：基础命令、分支管理、远程协作、高级技巧。',
                content: `# Git 完整教程

## 基础配置
\`\`\`bash
git config --global user.name "YourName"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
\`\`\`

## 核心命令
\`\`\`bash
# 基础
git init / git clone <url>
git add <file> / git commit -m "message"
git status / git log / git diff

# 分支
git branch <name> / git checkout <branch>
git merge <branch> / git rebase <branch>
git branch -d <name>  # 删除分支

# 远程
git remote add origin <url>
git push -u origin main / git pull origin main

# 撤销
git reset --soft HEAD^   # 撤销 commit，保留暂存
git reset --hard HEAD^   # 完全撤销
git checkout -- <file>    # 丢弃文件修改
git stash / git stash pop # 临时保存
\`\`\`

## 协作流程
1. Fork 仓库 → Clone → 创建分支
2. 开发 → Push → Pull Request
3. Code Review → Merge → 部署

## 高级技巧
- .gitignore 配置
- .gitattributes 换行符
- 子模块 submodule
- Cherry-pick 拣选提交
- Bisect 二分查找 Bug`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [98, 102],
                createdAt: Date.now() - 3 * 86400000,
                updatedAt: Date.now() - 3 * 86400000
            },
            {
                id: 1254,
                title: 'Python 开发环境与工具下载',
                summary: 'Python 安装、pip/conda/poetry、虚拟环境、IDE 选择。',
                content: `# Python 环境与工具

## 安装
| 版本 | 下载 | 说明 |
|------|------|------|
| Python 3.12 | python.org | 最新稳定版 |
| Python 3.11 | python.org | 兼容性好 |
| Anaconda | anaconda.com | 数据科学发行版 |

## 包管理器
\`\`\`bash
# pip（标准）
pip install package
pip list / pip freeze > requirements.txt
pip install -r requirements.txt

# conda（Anaconda）
conda create -n myenv python=3.12
conda activate myenv
conda install numpy pandas

# poetry（现代）
pip install poetry
poetry init / poetry add requests
poetry install / poetry run python app.py
\`\`\`

## 虚拟环境
\`\`\`bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\\Scripts\\activate   # Windows
deactivate
\`\`\`

## IDE 选择
- **VS Code**：最推荐，轻量高效
- **PyCharm**：专业 Python IDE（付费/社区版）
- **Jupyter Notebook**：数据分析/ML
- **Thonny**：初学者友好

## 必备包
- 科学计算：numpy, scipy
- 数据处理：pandas
- 机器学习：scikit-learn
- 深度学习：torch, tensorflow
- 可视化：matplotlib, seaborn, plotly
- Web：flask, django, fastapi
- 爬虫：requests, beautifulsoup4, selenium`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [73, 102, 103],
                createdAt: Date.now() - 3 * 86400000,
                updatedAt: Date.now() - 3 * 86400000
            },
            {
                id: 1255,
                title: 'Java 开发环境与工具下载',
                summary: 'JDK 安装、Maven/Gradle、IDE 选择、Spring Boot 脚手架。',
                content: `# Java 环境与工具

## JDK 版本选择
| 版本 | 类型 | 说明 |
|------|------|------|
| JDK 8 | LTS | 企业级兼容 |
| JDK 11 | LTS | 旧项目 |
| JDK 17 | LTS | 当前推荐 |
| JDK 21 | LTS | 最新特性 |

## 下载地址
- Oracle JDK: oracle.com/java/technologies
- OpenJDK: adoptopenjdk.net（Eclipse Temurin）
- GraalVM: graalvm.org（高性能）

## 构建工具
\`\`\`bash
# Maven
mvn archetype:generate -DgroupId=com.example -DartifactId=demo
mvn clean package / mvn spring-boot:run

# Gradle
gradle init --type java-application
gradle build / gradle bootRun
\`\`\`

## IDE 选择
- **IntelliJ IDEA**：最强大的 Java IDE
- **Eclipse**：经典开源 IDE
- **VS Code**：轻量方案

## Spring Initializr
start.spring.io 快速生成项目骨架

## 常用工具
- JVisualVM：性能监控
- Arthas：阿里开源诊断
- SkyWalking：链路追踪
- JMeter：压力测试`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [74, 102, 103],
                createdAt: Date.now() - 3 * 86400000,
                updatedAt: Date.now() - 3 * 86400000
            },
            {
                id: 1256,
                title: 'Docker 容器化部署入门',
                summary: 'Docker 安装、镜像管理、容器操作、Docker Compose、Dockerfile。',
                content: `# Docker 入门

## 安装
| 系统 | 方式 |
|------|------|
| Windows | Docker Desktop |
| macOS | Docker Desktop |
| Ubuntu | curl -fsSL https://get.docker.com \\| sh |
| CentOS | yum install docker-ce |

## 核心命令
\`\`\`bash
# 镜像
docker pull nginx:latest
docker images / docker rmi <image>

# 容器
docker run -d -p 8080:80 nginx
docker ps / docker stop <id> / docker rm <id>

# 进入容器
docker exec -it <container> bash

# 日志
docker logs -f <container>

# 资源限制
docker run -m 512m --cpus=2 nginx
\`\`\`

## Dockerfile 示例
\`\`\`dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["python", "app.py"]
\`\`\`

## Docker Compose
\`\`\`yaml
services:
  web:
    build: .
    ports: ["8080:8080"]
    depends_on: [db]
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: example
    volumes: [mysql-data:/var/lib/mysql]
\`\`\``,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [100, 102],
                createdAt: Date.now() - 2 * 86400000,
                updatedAt: Date.now() - 2 * 86400000
            },
            {
                id: 1257,
                title: '数据库工具下载与配置',
                summary: 'MySQL/PostgreSQL/MongoDB/Redis 安装与客户端工具推荐。',
                content: `# 数据库工具

## 关系型数据库
| 数据库 | 下载 | 客户端推荐 |
|--------|------|-----------|
| MySQL 8.0 | dev.mysql.com | Navicat / DBeaver |
| PostgreSQL 16 | postgresql.org | DBeaver / pgAdmin |
| Oracle 23c | oracle.com | SQL Developer |
| SQL Server 2022 | microsoft.com | SSMS / Azure Data Studio |

## 非关系型数据库
| 数据库 | 下载 | 客户端 |
|--------|------|--------|
| MongoDB 7.0 | mongodb.com | Compass / Studio 3T |
| Redis 7.2 | redis.io | RedisInsight / Medis |
| Elasticsearch 8.12 | elastic.co | Kibana / ElasticHead |
| Neo4j 5.16 | neo4j.com | Neo4j Browser |

## 通用客户端
- **DBeaver**：免费通用数据库工具
- **Navicat Premium**：商业首选
- **DataGrip**：JetBrains 出品
- **HeidiSQL**：轻量级免费

## 本地快速启动
\`\`\`bash
# MySQL via Docker
docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 mysql:8.0

# PostgreSQL via Docker
docker run -d --name pg -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:16

# Redis via Docker
docker run -d --name redis -p 6379:6379 redis:7.2
\`\`\``,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [102, 103],
                createdAt: Date.now() - 2 * 86400000,
                updatedAt: Date.now() - 2 * 86400000
            },
            {
                id: 1258,
                title: '网络安全工具下载合集',
                summary: '渗透测试、逆向、取证、密码学常用工具下载地址汇总。',
                content: `# 安全工具下载合集

## 渗透测试
| 工具 | 下载 | 说明 |
|------|------|------|
| Kali Linux | kali.org | 渗透测试专用系统 |
| Parrot OS | parrotsec.org | 轻量渗透系统 |
| Burp Suite | portswigger.net | Web 渗透首选 |
| Metasploit | metasploit.com | 漏洞利用框架 |
| Nmap | nmap.org | 端口扫描 |
| sqlmap | sqlmap.org | SQL 注入 |
| Hydra | github.com/vanhauser-thc/thc-hydra | 密码爆破 |
| dirsearch | github.com/maurosoria/dirsearch | 目录扫描 |

## 逆向工程
| 工具 | 下载 |
|------|------|
| IDA Pro | hex-rays.com |
| Ghidra | ghidra-sre.org（免费） |
| x64dbg | x64dbg.com |
| OllyDbg | ollydbg.de |
| JD-GUI | java-decompiler.com |

## 恶意代码分析
| 工具 | 下载 |
|------|------|
| Cuckoo Sandbox | cuckoosandbox.org |
| ANY.RUN | any.run |
| Hybrid Analysis | hybrid-analysis.com |
| VirusTotal | virustotal.com |

## 密码学
| 工具 | 下载 |
|------|------|
| CyberChef | cyberchef.org |
| Wireshark | wireshark.org |
| OpenSSL | openssl.org |
| GnuPG | gnupg.org |

## 取证分析
| 工具 | 下载 |
|------|------|
| Autopsy | sleuthkit.org/autopsy |
| Volatility | volatilityfoundation.io |
| FTK Imager | accessdata.com |

⚠️ 仅用于授权安全测试，遵守法律法规`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [69, 70, 103],
                createdAt: Date.now() - 2 * 86400000,
                updatedAt: Date.now() - 2 * 86400000
            },
            {
                id: 1259,
                title: '数字媒体工具下载（PS/PR/AE/3D）',
                summary: 'Adobe 全家桶、DaVinci Resolve、Blender、Figma 下载地址。',
                content: `# 数字媒体工具

## Adobe 全家桶（订阅制）
| 软件 | 功能 | 下载 |
|------|------|------|
| Photoshop | 图像处理 | adobe.com/photoshop |
| Illustrator | 矢量设计 | adobe.com/illustrator |
| Premiere Pro | 视频剪辑 | adobe.com/premiere |
| After Effects | 动效合成 | adobe.com/after-effects |
| Audition | 音频编辑 | adobe.com/audition |
| Lightroom | 照片管理 | adobe.com/lightroom |
| Animate | 2D 动画 | adobe.com/animate |

## 免费替代
| Adobe 软件 | 免费替代 |
|-----------|---------|
| Photoshop | GIMP (gimp.org) |
| Illustrator | Inkscape (inkscape.org) |
| Premiere | DaVinci Resolve (blackmagicdesign.com) |
| After Effects | Natron (natron.fr) |
| Lightroom | Darktable (darktable.org) |

## 3D 建模
| 工具 | 说明 |
|------|------|
| Blender | 免费全能 3D（blender.org）|
| Autodesk Maya | 业界标准（需购买） |
| 3ds Max | 游戏/建筑可视化 |
| Cinema 4D | 动态设计友好 |
| ZBrush | 数字雕刻 |
| Houdini | 程序化生成 |

## UI/UX 设计
| 工具 | 说明 |
|------|------|
| Figma | 在线协作设计（figma.com） |
| Sketch | Mac 专属矢量设计 |
| Adobe XD | 原型设计 |
| Axure RP | 高保真原型 |
| MasterGo | 国产协作设计 |

## 辅助工具
- 抠图：remove.bg / PhotoScissors
- 配色：coolors.co / colorhunt.co
- 图标：iconify.design / heroicons.com
- 字体：fonts.google.com / dafont.com`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [78, 79, 80, 81, 82, 83, 103],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1260,
                title: '移动开发工具下载（Android/iOS/Flutter）',
                summary: 'Android Studio、Xcode、Flutter、React Native 环境搭建。',
                content: `# 移动开发工具

## Android 开发
| 工具 | 下载 | 说明 |
|------|------|------|
| Android Studio | developer.android.com | 官方 IDE |
| JDK 17 | adoptopenjdk.net | 必需 |
| Gradle | 自带 | 构建系统 |
| ADB | 自带 | 调试桥 |

## iOS 开发（仅限 macOS）
| 工具 | 下载 |
|------|------|
| Xcode | App Store |
| Xcode Command Line Tools | xcode-select --install |
| CocoaPods | brew install cocoapods |
| Swift Package Manager | 自带 |

## Flutter 跨平台
\`\`\`bash
# 安装 Flutter SDK
git clone https://github.com/flutter/flutter.git
# 配置 PATH
export PATH=\$PWD/flutter/bin:\$PATH
# 检查环境
flutter doctor
# 安装 Android/iOS 插件
flutter doctor --android-licenses
\`\`\`

## React Native
\`\`\`bash
npx @react-native-community/cli init MyApp
# 或使用 Expo
npx create-expo-app MyApp
npx expo start
\`\`\`

## 微信小程序
| 工具 | 下载 |
|------|------|
| 微信开发者工具 | developers.weixin.qq.com |
| VS Code + 小程序插件 | 备选方案 |

## 跨平台对比
| 框架 | 语言 | 优势 |
|------|------|------|
| Flutter | Dart | 自绘 UI，性能好 |
| React Native | JS/TS | 生态丰富 |
| .NET MAUI | C# | 企业级 |
| uni-app | Vue | 国内生态好 |
| Tauri | Rust/前端 | 轻量桌面+移动`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [84, 85, 86, 87, 88, 102, 103],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1261,
                title: '大数据与 AI 工具下载',
                summary: 'Hadoop/Spark、Jupyter、PyTorch、TensorFlow、LLM 工具链。',
                content: `# 大数据与 AI 工具

## 大数据框架
| 工具 | 下载 | 说明 |
|------|------|------|
| Hadoop | hadoop.apache.org | 分布式存储计算 |
| Spark | spark.apache.org | 内存计算引擎 |
| Flink | flink.apache.org | 流计算 |
| Kafka | kafka.apache.org | 消息队列 |
| Hive | hive.apache.org | 数据仓库 |
| HBase | hbase.apache.org | NoSQL 数据库 |
| ZooKeeper | zookeeper.apache.org | 协调服务 |

## 数据分析
| 工具 | 下载 |
|------|------|
| Jupyter | jupyter.org |
| Anaconda | anaconda.com |
| Tableau | tableau.com |
| Power BI | powerbi.microsoft.com |

## 机器学习
| 工具 | 下载 |
|------|------|
| scikit-learn | scikit-learn.org |
| XGBoost | xgboost.readthedocs.io |
| MLflow | mlflow.org |

## 深度学习
| 框架 | 下载 |
|------|------|
| PyTorch | pytorch.org |
| TensorFlow | tensorflow.org |
| JAX | jax.readthedocs.io |
| Keras | keras.io |

## GPU 驱动
\`\`\`bash
# NVIDIA 驱动
nvidia-smi
# CUDA Toolkit
developer.nvidia.com/cuda-downloads
# cuDNN
developer.nvidia.com/cudnn

# PyTorch with CUDA
pip install torch --index-url https://download.pytorch.org/whl/cu121
\`\`\`

## 大语言模型
| 工具 | 说明 |
|------|------|
| Ollama | 本地运行 LLM（ollama.com） |
| LM Studio | 本地 LLM GUI |
| vLLM | 高性能推理 |
| LangChain | LLM 应用框架 |
| Hugging Face | 模型社区 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [89, 90, 91, 92, 93, 103],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1262,
                title: 'Web 前端开发工具下载',
                summary: 'VS Code/WebStorm、Node.js、Vue/React 脚手架、浏览器调试。',
                content: `# Web 前端开发工具

## IDE
| IDE | 说明 |
|-----|------|
| VS Code | 最流行的免费选择 |
| WebStorm | JetBrains 出品，功能最强 |
| Sublime Text | 轻量快速 |

## Node.js 与包管理
\`\`\`bash
# nvm 管理多版本
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
nvm install 20 / nvm use 20

# npm / pnpm / yarn
npm install -g pnpm yarn
\`\`\`

## 框架脚手架
\`\`\`bash
# Vue 3
npm create vite@latest my-vue-app -- --template vue-ts

# React
npm create vite@latest my-react-app -- --template react-ts

# Next.js
npx create-next-app@latest my-app

# Nuxt.js
npx nuxi init my-nuxt-app

# Angular
npx @angular/cli new my-app
\`\`\`

## 浏览器调试
| 浏览器 | 开发者工具 |
|--------|-----------|
| Chrome | F12 / DevTools |
| Firefox | F12 / DevTools |
| Edge | F12 / DevTools |
| Safari | 开发菜单启用 |

## 扩展推荐
- Vue DevTools
- React Developer Tools
- Redux DevTools
- Web Vitals
- Lighthouse`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [94, 95, 96, 97, 102, 103],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1263,
                title: '版本控制与团队协作工具',
                summary: 'Git/GitHub/GitLab、Code Review、CI/CD、项目管理工具。',
                content: `# 协作工具

## 代码托管
| 平台 | 说明 |
|------|------|
| GitHub | 开源社区，Actions CI/CD |
| GitLab | 自建可选，DevOps 全家桶 |
| Gitee | 国内访问快 |
| Bitbucket | Atlassian 生态 |

## 团队协作
| 工具 | 用途 |
|------|------|
| Slack | 即时通讯 |
| Teams | 微软生态 |
| 飞书/Lark | 国产全能 |
| Notion | 文档协作 |
| Confluence | 文档知识库 |

## 项目管理
| 工具 | 用途 |
|------|------|
| Jira | 敏捷开发首选 |
| Trello | 简单看板 |
| Linear | 现代项目管理 |
| 禅道 | 国产开源 |

## CI/CD
| 工具 | 说明 |
|------|------|
| GitHub Actions | 原生集成 |
| GitLab CI | GitLab 内置 |
| Jenkins | 经典 CI 服务器 |
| CircleCI | 云端 CI |
| Travis CI | 开源友好 |

## 代码质量
| 工具 | 说明 |
|------|------|
| SonarQube | 代码质量分析 |
| ESLint | JS 代码检查 |
| Prettier | 代码格式化 |
| Stylelint | CSS 检查`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [98, 99],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1264,
                title: '剪映 / CapCut 视频剪辑入门',
                summary: '剪映电脑版教程：素材导入、剪辑技巧、特效、字幕、导出。',
                content: `# 剪映 (CapCut) 视频剪辑

## 下载地址
- 电脑版: capcut.cn / 剪映官网
- 手机版: App Store / Google Play / 各大应用市场

## 基础操作
1. 新建项目 → 设置分辨率（1080p/4K）
2. 导入素材（支持拖拽）
3. 将素材拖入时间轴
4. 分割 / 裁剪 / 删除片段
5. 添加转场 / 特效 / 滤镜

## 核心功能
- 🎬 **智能抠像**：一键去除视频背景
- ✂️ **智能字幕**：自动语音转文字
- 🎵 **音乐库**：免版权 BGM
- 📸 **模板中心**：热门模板一键套用
- 🎨 **调色**：LUT 预设 + 自定义调色
- 🔊 **降噪**：去除背景噪音

## 快捷键
| 快捷键 | 功能 |
|--------|------|
| Ctrl+B | 分割 |
| Ctrl+Z | 撤销 |
| Space | 播放/暂停 |
| ← / → | 逐帧 |
| ↑ / ↓ | 轨道切换 |

## 导出设置
- 分辨率：1920×1080 或 4K
- 帧率：30fps / 60fps
- 码率：8-15 Mbps
- 格式：MP4（通用）/ MOV（苹果生态）`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 2,
                tagIds: [104, 106],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1265,
                title: 'DaVinci Resolve 专业剪辑与调色',
                summary: '免费专业剪辑调色软件：安装、剪辑、调色、音频、合成全流程。',
                content: `# DaVinci Resolve

## 下载
- 官网: blackmagicdesign.com/products/davinciresolve
- 免费版完全够用，Studio 版需购买

## 相比其他软件的优势
| 特性 | 说明 |
|------|------|
| 剪辑 | 类似 Premiere Pro 操作 |
| 调色 | 业界顶级，电影级 |
| 音频 | Fairlight 音频工作站 |
| 合成 | Fusion 节点合成 |
| 协作 | 多人实时协作 |

## 工作流程
1. **Media** → 导入素材
2. **Cut** → 粗剪 / 快剪模式
3. **Edit** → 精细剪辑
4. **Fusion** → 视觉特效
5. **Color** → 调色分级
6. **Fairlight** → 音频处理
7. **Deliver** → 导出

## 调色基础
- 一级调色：校正曝光 / 白平衡 / 对比度
- 二级调色：局部调整 / 创意调色
- 节点系统：串行 / 并行节点组合
- Magic Mask：AI 自动选区

## 学习资源
- 官方培训课程（免费）
- YouTube: Darren Mostyn、Waqas Qazi`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 2,
                tagIds: [105, 106],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1266,
                title: 'Vim / Emacs 高效编辑指南',
                summary: '终端编辑器入门：Vim 模式、Emacs 快捷键、插件配置。',
                content: `# Vim & Emacs

## Vim 入门

### 三种模式
| 模式 | 进入 | 用途 |
|------|------|------|
| Normal | 默认 | 命令操作 |
| Insert | i / a / o | 输入文本 |
| Visual | v / V / Ctrl+v | 选择文本 |

### 必备命令
\`\`\`
# 移动
h j k l        # 左下上右
w / b / e      # 下一个/上一个/下一个词首
0 / ^ / $      # 行首/首字符/行尾
gg / G         # 文件首行/末行
:n             # 跳转第 n 行

# 操作
x / r / s      # 删除/替换/删除并进入插入
yy / dd / ggD  # 复制行/删除行/全删
p / P          # 粘贴后/前
u / Ctrl+r     # 撤销/重做
/search        # 搜索 n/N 跳转
:%s/old/new/g  # 全局替换
\`\`\`

## Emacs 入门
- C-x C-c 退出
- C-s 搜索
- C-x C-f 打开文件
- C-x C-s 保存
- C-x 2 分屏

## 现代配置
### Neovim (Vim 升级版)
\`\`\`bash
# 安装
brew install neovim  # macOS
sudo apt install neovim  # Ubuntu
# 配置文件
~/.config/nvim/init.lua
\`\`\`

### SpaceVim / Doom Emacs
开箱即用的配置框架`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [108, 102],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1267,
                title: 'WebStorm 配置与高效前端开发',
                summary: 'JetBrains WebStorm 安装、配置、插件、快捷键、调试技巧。',
                content: `# WebStorm 指南

## 下载
- jetbrains.com/webstorm
- 免费试用 30 天 / 购买 License / 开源项目免费

## 必装插件
| 插件 | 用途 |
|------|------|
| Key Promoter X | 快捷键学习 |
| GitToolBox | Git 增强 |
| Prettier | 代码格式化 |
| ESLint | JS 检查（内置） |
| SonarLint | 代码质量 |
| Chinese Language Pack | 中文界面 |

## 高效配置
- 编辑器字体：JetBrains Mono / Fira Code
- 主题：Darcula / Material Theme
- 启用 Emmet 缩写
- Live Templates 自定义代码片段
- File Watchers 自动编译

## 调试技巧
- Breakpoint + 条件
- Evaluate Expression（Alt+F8）
- Step Into / Step Over / Step Out
- Debug Node.js / Chrome / Edge

## 与 VS Code 对比
| 维度 | WebStorm | VS Code |
|------|---------|---------|
| 智能提示 | 内置最强 AI | 需要插件 |
| 开箱即用 | ✓ | 需要配置 |
| 性能 | 较重 | 轻量 |
| 免费 | 付费 | 免费 |
| 生态 | JetBrains | 开源社区`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [109, 114],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1268,
                title: 'PyCharm / IntelliJ IDEA 对比与选择',
                summary: 'Python 与 Java 最强 IDE：版本选择、配置、插件、高效开发。',
                content: `# PyCharm & IntelliJ IDEA

## PyCharm（Python 开发）
### 版本选择
- **Community**：免费，基础功能齐全
- **Professional**：付费，支持 Web 框架 / 数据库 / 远程

### 配置要点
- Python Interpreter 配置
- 虚拟环境 / Conda 环境
- 代码格式化（Black / isort）
- 测试框架（pytest）
- Jupyter Notebook 集成

### 必装插件
- Key Promoter X
- Rainbow Brackets
- GitToolBox
- .ignore

## IntelliJ IDEA（Java 开发）
### 版本选择
- Community：免费，Java 基础
- Ultimate：付费，Spring / 数据库 / JS 全栈

### 配置要点
- JDK 版本配置
- Maven / Gradle 配置
- 代码检查（Inspection）
- 数据库工具（内置）
- HTTP Client（内置 REST 调试）

## JetBrains Toolbox
统一管理所有 JetBrains IDE 的安装与更新：
toolbox.jetbrains.com`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [110, 111, 114],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1269,
                title: 'JetBrains 全家桶 IDE 对比',
                summary: 'WebStorm / PyCharm / IntelliJ / Rider / CLion 等全方位对比。',
                content: `# JetBrains IDE 全景图

| IDE | 主打语言 | 适用场景 |
|-----|---------|---------|
| IntelliJ IDEA | Java/Kotlin | JVM 生态首选 |
| PyCharm | Python | Python 开发 |
| WebStorm | JS/TS | 前端开发 |
| CLion | C/C++ | C/C++ 开发 |
| GoLand | Go | Go 语言开发 |
| RustRover | Rust | Rust 开发 |
| RubyMine | Ruby | Ruby 开发 |
| PhpStorm | PHP | PHP 开发 |
| DataGrip | SQL | 数据库管理 |
| Rider | C#/Unity | .NET / Unity 开发 |
| Android Studio | Kotlin/Java | Android 开发（基于 IntelliJ） |
| AppCode | Swift/Obj-C | iOS/macOS 开发 |

## 通用优势
- 智能代码补全（AI Assistant）
- 内置 VCS / 数据库 / 终端
- 统一快捷键与界面
- 强大的重构与导航

## 购买方式
- 个人订阅：$149-$289/年
- 开源免费：申请开源项目 License
- 学生/教师免费：edu 邮箱即可`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [114],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1270,
                title: 'Sublime Text / Notepad++ 轻量编辑器',
                summary: '轻量级文本编辑器：Sublime Text 配置、Notepad++ 使用场景。',
                content: `# 轻量编辑器

## Sublime Text
### 下载
- sublimetext.com（付费，可无限试用）

### 核心特性
- Goto Anything（Ctrl+P）快速跳转
- 多选编辑（Ctrl+D / Ctrl+Click）
- 命令面板（Ctrl+Shift+P）
- 无干扰模式

### 必备插件
- Package Control（包管理器）
- Emmet（HTML/CSS 缩写）
- Python 3（Python 支持）
- GitGutter（Git 差异）
- BracketHighlighter

### 配置
\`\`\`json
{
    "font_size": 14,
    "tab_size": 4,
    "translate_tabs_to_spaces": true,
    "highlight_line": true,
    "spell_check": false
}
\`\`\`

## Notepad++
- Windows 免费首选
- 支持多语言语法高亮
- 插件丰富
- 启动极快

## 对比
| 维度 | Sublime | Notepad++ | VS Code |
|------|---------|-----------|---------|
| 启动 | 极快 | 极快 | 中等 |
| 内存 | ~50MB | ~30MB | ~300MB |
| 免费 | 付费 | 免费 | 免费 |
| 扩展 | Package Control | Plugin Manager | Marketplace |
| 跨平台 | ✓ | 仅 Windows | ✓ |`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [113, 108],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1271,
                title: '计算机基础：CPU/内存/硬盘/输入输出',
                summary: '从零理解计算机硬件组成与工作原理。',
                content: `# 计算机硬件基础

## 核心组件

### CPU（中央处理器）
- 指令执行核心
- 主频（GHz）= 每秒运算次数
- 核心数 / 线程数 = 并行处理能力
- 缓存（L1/L2/L3）= 加速数据访问

### 内存（RAM）
- 临时存储，断电丢失
- DDR4 / DDR5 代际
- 容量：8GB/16GB/32GB 起步
- 速度影响多任务能力

### 存储
| 类型 | 速度 | 容量 | 用途 |
|------|------|------|------|
| HDD（机械盘） | 5400-7200 RPM | 4-16TB | 大容量存储 |
| SATA SSD | 550 MB/s | 2-4TB | 主流选择 |
| NVMe SSD | 3500-7000 MB/s | 1-4TB | 高性能 |
| 缓存/闪存 | 极快 | 小容量 | CPU/SSD 内部 |

### 输入输出设备
- 输入：键盘、鼠标、扫描仪、麦克风、摄像头
- 输出：显示器、打印机、音箱
- 输入输出：网卡、USB

## 数据流
\`\`\`
输入 → CPU 处理 → 内存存储 → 硬盘持久化 → 输出
\`\`\`

## 选购建议
- 办公：i5/R5 + 16GB + 512GB SSD
- 开发：i7/R7 + 32GB + 1TB NVMe
- 游戏：i7/R7 + 32GB + 1TB NVMe + 独立显卡`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [115],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1272,
                title: '算法与数据结构入门',
                summary: '从零开始学算法：时间复杂度、常用数据结构、经典算法。',
                content: `# 算法与数据结构

## 复杂度分析

### 时间复杂度
| 复杂度 | 常见算法 | 说明 |
|--------|---------|------|
| O(1) | 数组随机访问 | 常数时间 |
| O(log n) | 二分查找 | 对数 |
| O(n) | 线性遍历 | 线性 |
| O(n log n) | 快排/归并 | 线性对数 |
| O(n²) | 冒泡/双重循环 | 平方 |
| O(2ⁿ) | 递归无记忆 | 指数 |

## 常用数据结构

### 线性结构
| 结构 | 特点 | 适用场景 |
|------|------|---------|
| 数组 | 随机访问快，插入慢 | 频繁读取 |
| 链表 | 插入快，访问慢 | 频繁增删 |
| 栈 | LIFO | 函数调用、括号匹配 |
| 队列 | FIFO | BFS、任务调度 |
| 哈希表 | O(1) 查找 | 键值映射 |

### 树形结构
- 二叉搜索树：中序遍历有序
- 平衡树（AVL/红黑树）：O(log n) 增删查
- 堆：优先队列
- Trie 树：前缀匹配

## 经典算法分类
- **排序**：快排、归并、堆排、计数排序
- **搜索**：BFS/DFS、二分查找、哈希查找
- **动态规划**：背包、最长子序列、编辑距离
- **贪心**：区间调度、 Huffman 编码
- **图算法**：Dijkstra、A*、最小生成树

## 学习路线
1. 先掌握基础数据结构 + 复杂度分析
2. 刷 LeetCode 简单题（200+ 道）
3. 学习经典算法思想
4. 系统设计 + 大厂真题`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [116],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1273,
                title: '计算机网络基础：TCP/IP 协议',
                summary: '网络分层、IP、TCP/UDP、HTTP/HTTPS、DNS 基础。',
                content: `# 计算机网络

## OSI 七层模型
| 层次 | 协议 | 说明 |
|------|------|------|
| 应用层 | HTTP/FTP/DNS | 应用间通信 |
| 表示层 | SSL/TLS | 数据格式转换/加密 |
| 会话层 | RPC | 会话管理 |
| 传输层 | TCP/UDP | 端到端传输 |
| 网络层 | IP/ICMP | 路由寻址 |
| 数据链路层 | Ethernet/ARP | 物理帧传输 |
| 物理层 | 电缆/光纤 | 物理介质 |

## TCP 三次握手
\`\`\`
客户端 → SYN → 服务器
服务器 → SYN+ACK → 客户端
客户端 → ACK → 服务器
→ 连接建立，开始数据传输
\`\`\`

## TCP vs UDP
| 维度 | TCP | UDP |
|------|-----|-----|
| 可靠性 | 可靠传输 | 不可靠 |
| 速度 | 较慢 | 较快 |
| 连接 | 面向连接 | 无连接 |
| 适用 | 文件/网页/邮件 | 视频/语音/DNS |

## HTTP/HTTPS
- HTTP：明文传输，端口 80
- HTTPS：加密传输（TLS），端口 443
- HTTP 2：多路复用、头部压缩
- HTTP 3：基于 QUIC（UDP）

## DNS 解析流程
1. 本地缓存 → 浏览器缓存 → 操作系统缓存
2. 根域名服务器 → 顶级域名 → 权威服务器
3. 返回 IP 地址

## 常用命令
\`\`\`bash
ping google.com       # 测试连通性
traceroute google.com # 路由跟踪
nslookup google.com   # DNS 查询
netstat -ano          # 网络连接查看
\`\`\``,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [117],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1274,
                title: '操作系统基础：进程/线程/内存管理',
                summary: 'OS 核心概念：进程、线程、调度、内存管理、文件系统。',
                content: `# 操作系统基础

## 进程 vs 线程
| 维度 | 进程 | 线程 |
|------|------|------|
| 定义 | 资源分配单位 | CPU 调度单位 |
| 地址空间 | 独立 | 共享进程 |
| 开销 | 较大 | 较小 |
| 通信 | IPC（管道/消息队列） | 共享内存 |

## 进程状态
\`\`\`
创建 → 就绪 → 运行 → 阻塞 ↔ 就绪 → 终止
\`\`\`

## 线程同步
- **Mutex（互斥锁）**：同一时刻只允许一个线程访问
- **Semaphore（信号量）**：控制并发数量
- **Condition Variable**：条件等待/通知
- **Read-Write Lock**：读多写少场景优化

## 内存管理
- **虚拟内存**：地址空间隔离
- **分页**：固定大小的内存块（Page）
- **分段**：可变大小的逻辑段
- **页面置换算法**：FIFO/LRU/LFU

## 文件系统
- FAT32 / NTFS（Windows）
- ext4 / XFS（Linux）
- APFS / HFS+（macOS）

## 常用命令
\`\`\`bash
# Linux
ps aux | grep python    # 查看进程
top / htop              # 实时监控
free -h                 # 内存使用
df -h                   # 磁盘空间
lsof -i :8080           # 端口占用

# Windows
tasklist / taskkill     # 进程管理
taskmgr                 # 任务管理器
resmon                  # 资源监视器
\`\`\``,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [118],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1275,
                title: '设计模式 23 种经典模式速查',
                summary: '创建型、结构型、行为型三大类 23 种 GoF 设计模式。',
                content: `# 23 种设计模式

## 创建型（5 种）
| 模式 | 说明 | 适用场景 |
|------|------|---------|
| 单例 | 唯一实例 | 配置中心、日志 |
| 工厂方法 | 子类决定创建 | 日志框架 |
| 抽象工厂 | 创建产品族 | 跨平台 UI |
| 建造者 | 分步骤构建 | 复杂对象 |
| 原型 | 克隆对象 | 缓存复制 |

## 结构型（7 种）
| 模式 | 说明 |
|------|------|
| 适配器 | 接口转换兼容 |
| 桥接 | 分离抽象与实现 |
| 组合 | 树形结构 |
| 装饰 | 动态添加功能 |
| 外观 | 简化复杂子系统 |
| 享元 | 共享对象减少开销 |
| 代理 | 间接访问控制 |

## 行为型（11 种）
| 模式 | 说明 |
|------|------|
| 责任链 | 请求传递 |
| 命令 | 请求封装为对象 |
| 解释器 | 语言解析 |
| 迭代器 | 集合遍历 |
| 中介者 | 对象通信协调 |
| 备忘录 | 状态保存恢复 |
| 观察者 | 发布订阅 |
| 状态 | 状态切换行为 |
| 策略 | 算法可切换 |
| 模板方法 | 固定步骤可扩展 |
| 访问者 | 数据结构与操作分离 |

## 代码示例（策略模式）
\`\`\`python
class PaymentStrategy(ABC):
    @abstractmethod
    def pay(self, amount): pass

class Alipay(PaymentStrategy):
    def pay(self, amount): print(f"支付宝支付 {amount}")

class WeChatPay(PaymentStrategy):
    def pay(self, amount): print(f"微信支付 {amount}")

class Order:
    def __init__(self, strategy: PaymentStrategy):
        self.strategy = strategy
    def checkout(self, amount):
        self.strategy.pay(amount)
\`\`\``,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [120],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1276,
                title: 'HTML/CSS/JavaScript 基础入门',
                summary: 'Web 前端三件套基础语法与核心概念。',
                content: `# Web 前端基础

## HTML 核心标签
\`\`\`html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>页面标题</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>页头</header>
    <nav>导航</nav>
    <main>
        <section>
            <article>文章</article>
            <aside>侧边栏</aside>
        </section>
    </main>
    <footer>页脚</footer>
    <script src="app.js"></script>
</body>
</html>
\`\`\`

## CSS 核心概念
- **选择器**：标签 / 类 / ID / 伪类 / 属性
- **盒模型**：margin / border / padding / content
- **布局**：Flexbox / Grid（现代）/ Float（传统）
- **响应式**：Media Query / rem / vw / %
- **动画**：transition / @keyframes

## JavaScript 核心
\`\`\`javascript
// 变量声明
let name = 'world';        // 可变
const PI = 3.14;           // 常量

// 函数
function greet(name) {
    return \`Hello, \${name}!\`;
}

// 箭头函数
const add = (a, b) => a + b;

// 异步
async function fetchData() {
    const res = await fetch('/api/data');
    return res.json();
}

// DOM 操作
document.querySelector('#app').innerHTML = '<h1>Hello</h1>';
\`\`\`

## 学习路线
1. HTML/CSS 基础 → 能写静态页面
2. JavaScript 基础 → 能做简单交互
3. ES6+ → 现代语法
4. 框架（Vue/React）→ 组件化开发
5. 工程化 → Webpack/Vite + Git`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [121, 122],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1277,
                title: 'C/C++ 编程入门与工具链',
                summary: 'C/C++ 语言特点、编译器选择、调试工具、学习路线。',
                content: `# C/C++ 开发

## 编译器选择
| 编译器 | 平台 | 说明 |
|--------|------|------|
| GCC | Linux/macOS | 默认编译器 |
| Clang | 跨平台 | LLVM 生态 |
| MSVC | Windows | Visual Studio 内置 |
| MinGW | Windows | GCC 的 Windows 移植 |

## 安装
### Windows
- Visual Studio 2022（含 C++ 桌面开发）
- MinGW-w64：winlibs.com
- MSYS2：msys2.org

### Linux
\`\`\`bash
sudo apt install build-essential gdb
# build-essential = gcc + g++ + make
\`\`\`

### macOS
\`\`\`bash
xcode-select --install
# 或
brew install gcc
\`\`\`

## 第一个 C 程序
\`\`\`c
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}
\`\`\`

## 编译与调试
\`\`\`bash
# 编译
gcc -o hello hello.c
# 运行
./hello
# 调试
gdb ./hello
# 编译 C++
g++ -o hello hello.cpp -std=c++20
\`\`\`

## IDE 选择
- **CLion**：JetBrains 出品，最强 C++ IDE
- **Visual Studio**：Windows 首选
- **VS Code + C/C++ 插件**：轻量跨平台
- **Code::Blocks**：开源免费

## 学习资源
- 《C Primer Plus》
- 《C++ Primer》
- LeetCode 刷题
- GitHub 开源项目`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [127],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1278,
                title: 'Rust / Go 语言环境搭建',
                summary: 'Rust 和 Go 的安装、工具链、IDE 选择、快速入门。',
                content: `# Rust & Go 开发

## Rust 安装
\`\`\`bash
# 官方安装器（推荐）
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
# 或 Windows：rustup.rs 下载安装

# 验证
rustc --version
cargo --version

# 第一个项目
cargo new hello_rust
cd hello_rust && cargo run
\`\`\`

## Rust 特点
- 内存安全（所有权系统 + 借用检查）
- 零成本抽象
- 并发安全（无数据竞争）
- 无 GC，高性能

## Go 安装
\`\`\`bash
# 下载
curl -LO https://go.dev/dl/go1.22.linux-amd64.tar.gz
# 解压到 /usr/local
sudo tar -C /usr/local -xzf go1.22.linux-amd64.tar.gz
# 添加到 PATH
export PATH=$PATH:/usr/local/go/bin
# 或用版本管理器
curl -sL goinstall.dev/gvm | bash
\`\`\`

## Go 特点
- 静态类型，编译型
- 原生并发（goroutine + channel）
- 简单语法，易于学习
- 内置格式化工具 gofmt

## IDE 选择
| 语言 | 推荐 IDE |
|------|---------|
| Rust | rust-analyzer + VS Code / CLion |
| Go | GoLand / VS Code + gopls |

## 学习资源
- Rust Book（doc.rust-lang.org）
- Go 官方教程（go.dev/tour）
- LeetCode 刷题`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [128, 129],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1279,
                title: '微信小程序 / 原生开发入门',
                summary: '微信开发者工具、原生开发、组件使用、接口调用。',
                content: `# 微信小程序开发

## 工具下载
- 微信开发者工具：developers.weixin.qq.com/miniprogram/dev/devtools/download.html
- VS Code + 微信插件：备选方案

## 核心概念
| 概念 | 说明 |
|------|------|
| 页面 | 每个页面由 .wxml + .wxss + .js + .json 组成 |
| 组件 | 可复用的 UI 模块 |
| 云开发 | 免服务器，使用微信云数据库 |
| 订阅消息 | 消息推送通知 |

## 基础结构
\`\`\`
miniprogram/
├── app.js          # 小程序入口
├── app.json        # 全局配置
├── app.wxss        # 全局样式
├── pages/
│   ├── index/
│   │   ├── index.js
│   │   ├── index.json
│   │   ├── index.wxml
│   │   └── index.wxss
│   └── logs/
└── utils/
\`\`\`

## WXML (模板)
\`\`\`xml
<view class="container">
    <text>{{message}}</text>
    <button bindtap="handleClick">点击</button>
</view>
\`\`\`

## JS 逻辑
\`\`\`javascript
Page({
    data: { message: 'Hello' },
    handleClick() {
        this.setData({ message: 'Clicked!' });
    }
});
\`\`\`

## 跨平台替代
| 框架 | 说明 |
|------|------|
| uni-app | Vue 语法，多端输出 |
| Taro | React/Vue 语法 |
| mpvue | Vue 语法（已停更） |
| mpx | 增强 Vue |`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [130, 131],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1280,
                title: '鸿蒙开发 / HarmonyOS 入门',
                summary: 'HarmonyOS、ArkTS、ArkUI、DevEco Studio 基础入门。',
                content: `# 鸿蒙开发

## 开发环境
### 下载 DevEco Studio
- developer.huawei.com/consumer/cn/deveco-studio

### 配置步骤
1. 安装 DevEco Studio
2. 下载 HarmonyOS SDK
3. 配置签名（发布应用必须）
4. 安装鸿蒙模拟器

## 核心技术
| 技术 | 说明 |
|------|------|
| ArkTS | 基于 TypeScript 的声明式 UI 框架 |
| ArkUI | 跨平台 UI 组件库 |
| ArkData | 数据管理框架 |
| ArkAuth | 统一身份认证 |
| ArkConnect | 分布式能力 |

## ArkTS 示例
\`\`\`typescript
@Entry
@Component
struct HelloWorld {
    build() {
        Column() {
            Text('Hello HarmonyOS!')
                .fontSize(30)
                .fontWeight(FontWeight.Bold)
            Button('点击我')
                .onClick(() => {
                    promptAction.showToast({ message: '欢迎！' });
                })
        }
        .width('100%')
        .height('100%')
        .justifyContent(FlexAlign.Center)
    }
}
\`\`\`

## 学习资源
- 华为开发者联盟（developer.huawei.com）
- HarmonyOS 官方文档
- 华为视频课程（免费）

## 对比其他平台
| 维度 | HarmonyOS | Android | iOS |
|------|-----------|---------|-----|
| 开发语言 | ArkTS | Kotlin/Java | Swift/Obj-C |
| 声明式 UI | ArkUI | Jetpack Compose | SwiftUI |
| 分布式 | ✓ 原生支持 | 有限 | 有限 |
| 市场 | 国内为主 | 全球 | 苹果生态 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 3,
                tagIds: [132],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1281,
                title: '数据库原理与 SQL 入门',
                summary: '关系型数据库基础、SQL 语法、ER 模型、范式理论。',
                content: `# 数据库原理

## 关系型数据库基础
- **表（Table）**：数据的存储单元
- **行（Row）**：一条记录
- **列（Column）**：一个字段
- **主键（PK）**：唯一标识
- **外键（FK）**：表间关联

## ER 模型
- **实体**：矩形
- **属性**：椭圆
- **联系**：菱形（1:1 / 1:N / M:N）

## 三大范式
| 范式 | 要求 |
|------|------|
| 1NF | 属性原子性，无重复列 |
| 2NF | 消除非主属性对主键的部分函数依赖 |
| 3NF | 消除非主属性对主键的传递函数依赖 |

## SQL 基础语法
\`\`\`sql
-- 查询
SELECT name, age FROM users WHERE age > 18 ORDER BY age DESC;

-- 连接
SELECT u.name, o.total
FROM users u
JOIN orders o ON u.id = o.user_id
WHERE o.total > 100;

-- 聚合
SELECT category, AVG(price) as avg_price
FROM products
GROUP BY category
HAVING AVG(price) > 50;

-- 子查询
SELECT name FROM users
WHERE id IN (SELECT user_id FROM orders WHERE total > 100);

-- 增删改
INSERT INTO users (name, age) VALUES ('张三', 25);
UPDATE users SET age = 26 WHERE name = '张三';
DELETE FROM users WHERE name = '张三';
\`\`\`

## 常用数据库对比
| 数据库 | 类型 | 适用场景 |
|--------|------|---------|
| MySQL | 关系型 | 通用 Web 应用 |
| PostgreSQL | 关系型 | 复杂查询 / GIS |
| Oracle | 关系型 | 企业级 |
| MongoDB | 文档型 | 灵活结构 |
| Redis | 键值型 | 缓存 / 会话 |`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [119],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1282,
                title: '包管理器全面对比',
                summary: 'npm/pnpm/yarn/pip/conda/apt/homebrew/choco 全对比。',
                content: `# 包管理器对比

## 按语言 / 平台分类

| 管理器 | 生态 | 包数量 | 说明 |
|--------|------|--------|------|
| npm | JavaScript | 200万+ | Node.js 官方 |
| pnpm | JavaScript | 同 npm | 硬链接，磁盘高效 |
| yarn | JavaScript | 同 npm | Facebook 出品 |
| bun | JavaScript | 同 npm | 极快运行时 |
| pip | Python | 50万+ | Python 标准 |
| conda | Python/R | 多语言 | 数据科学 |
| gem | Ruby | 20万+ | RubyGems |
| cargo | Rust | 15万+ | Rust 官方 |
| go mod | Go | 10万+ | Go 官方 |

## 按操作系统分类
| 管理器 | 系统 | 说明 |
|--------|------|------|
| apt / yum / dnf | Linux | Debian/RHEL 系 |
| pacman / yay | Linux | Arch 系 |
| brew | macOS/Linux | Homebrew |
| choco / winget | Windows | Chocolatey / winget |
| scoop | Windows | Scoop |

## npm / pnpm / yarn 深度对比
| 维度 | npm | pnpm | yarn | bun |
|------|-----|------|------|-----|
| 安装速度 | 中 | 快 | 快 | 极快 |
| 磁盘占用 | 高 | 低（硬链接） | 中 | 低 |
| Monorepo | workspaces | workspaces | workspaces | workspaces |
| 版本锁定 | package-lock.json | pnpm-lock.yaml | yarn.lock | bun.lockb |
| 严格隔离 | ❌ | ✅ | ❌ | ✅ |

## 推荐
- 个人项目：pnpm（省空间，安全）
- 团队项目：根据已有选择统一
- 新项目：直接 pnpm 或 bun
- Python 数据科学：conda + pip 组合`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [125, 126],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1283,
                title: '容器与虚拟化技术对比',
                summary: 'Docker / Podman / K8s / VMware / VirtualBox 全面对比。',
                content: `# 容器与虚拟化

## 核心概念
| 技术 | 说明 |
|------|------|
| 容器 | 轻量级进程隔离，共享内核 |
| 虚拟机 | 完整 OS 隔离，独立内核 |
| Hypervisor | 虚拟机监控器 |
| Namespace | Linux 命名空间（PID/NET/MNT 等） |
| Cgroup | 资源控制（CPU/内存） |

## 容器对比
| 容器运行时 | 特点 |
|-----------|------|
| Docker | 最流行，生态完善 |
| Podman | 无守护进程，rootless |
| containerd | CNCF 毕业，K8s 默认 |
| cri-o | Kubernetes 原生 |
| nerdctl | Docker 兼容（containerd 后端） |

## Podman vs Docker
| 维度 | Podman | Docker |
|------|--------|--------|
| 守护进程 | 无 | dockerd |
| rootless | 默认支持 | 需要配置 |
| 命令兼容 | 大部分 docker 命令 | 原生 |
| 镜像 | OCI/Docker | OCI/Docker |
| Kubernetes | 原生兼容 | 需 containerd |

## Kubernetes 架构
\`\`\`
Master 节点:
  API Server + Controller + Scheduler + etcd

Worker 节点:
  Kubelet + Kube Proxy + Container Runtime

核心概念:
  Pod / Service / Deployment / ConfigMap / Secret
  Ingress / Namespace / Label / Annotation
\`\`\`

## 虚拟化对比
| Hypervisor | 平台 | 特点 |
|-----------|------|------|
| VMware | 全平台 | 最成熟 |
| VirtualBox | 全平台 | 免费开源 |
| Hyper-V | Windows | 原生 |
| KVM | Linux | 内核级 |
| Xen | Linux | 云场景 |
| QEMU | 全平台 | 模拟器 |

## 云原生工具链
- Helm：K8s 包管理
- ArgoCD：GitOps 部署
- Prometheus：监控
- Grafana：可视化
- Istio：Service Mesh`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [124, 100],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1284,
                title: 'Git 之外的版本管理工具',
                summary: 'Mercurial / SVN / Fossil / Darcs 等版本控制系统。',
                content: `# 其他版本管理工具

## Git 虽好，但不是唯一选择

## 对比表
| 工具 | 类型 | 特点 | 适用场景 |
|------|------|------|---------|
| Git | 分布式 | 最流行，速度快 | 几乎所有新项目 |
| Mercurial | 分布式 | 简单易学 | 部分企业 |
| SVN | 集中式 | 易学，权限好 | 企业内部 |
| Fossil | 分布式 | 单文件，自包含 | 小型项目 |
| Darcs | 分布式 | 基于补丁 | 学术研究 |
| Bazaar | 分布式 | Canonical 出品 | 已停止维护 |
| Plastic SCM | 分布式 | 图形化，游戏行业 | 游戏开发 |
| Perforce | 集中式 | 大规模二进制 | 游戏/影视 |

## SVN（Subversion）
\`\`\`bash
# 创建仓库
svnadmin create /path/to/repo

# 检出
svn checkout svn://server/repo

# 日常操作
svn add file.txt
svn commit -m "message"
svn update
svn log
svn diff
svn merge
\`\`\`

## Mercurial
\`\`\`bash
# 初始化
hg init
hg add .
hg commit -m "init"
hg log
hg push
hg pull
hg update
\`\`\`

## 版本控制选择建议
- 新项目 → Git（事实标准）
- 大型二进制项目 → Perforce
- 企业内部 + 权限 → SVN
- 单机小项目 → Fossil
- 游戏开发 → Plastic SCM`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [123, 98],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1285,
                title: '一站式本地开发环境：Dev Container / Nix / asdf',
                summary: '一键可复现开发环境：Dev Container、Nix、asdf、mise 等。',
                content: `# 一键环境搭建

## Dev Container（VS Code）
### .devcontainer/devcontainer.json
\`\`\`json
{
    "name": "My Project",
    "image": "python:3.12",
    "features": {
        "ghcr.io/devcontainers/features/git:1": {},
        "ghcr.io/devcontainers/features/node:1": {
            "version": "20"
        }
    },
    "postCreateCommand": "pip install -r requirements.txt"
}
\`\`\`

## Nix / NixOS
### 声明式环境
\`\`\`nix
{ pkgs }: {
  devShells.default = pkgs.mkShell {
    buildInputs = with pkgs; [
      python312
      nodejs_20
      git
      docker
    ];
  };
}
\`\`\`
\`\`\`bash
# 进入环境
nix develop
\`\`\`

## asdf / mise
### 多语言版本管理
\`\`\`bash
# 安装 asdf
git clone https://github.com/asdf-vm/asdf.git ~/.asdf

# 添加插件
asdf plugin add nodejs
asdf plugin add python
asdf plugin add golang

# 安装版本
asdf install nodejs latest
asdf install python 3.12.0
asdf install golang 1.22.0

# 设为全局 / 项目版本
asdf global nodejs latest
asdf local python 3.12.0  # 当前目录
\`\`\`

## mise（asdf 替代品）
\`\`\`bash
# 更快的 asdf 替代品
mise install python@3.12
mise use python@3.12  # 当前目录
\`\`\`

## 对比
| 工具 | 语言 | 特点 |
|------|------|------|
| asdf | Shell | 多语言，慢 |
| mise | Rust | 快，兼容 asdf 配置 |
| Nix | Nix | 声明式，可复现 |
| Dev Container | Docker | 容器化，VS Code 原生 |
| pyenv + nvm + ... | 各语言 | 手动组合 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [102, 126],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1286,
                title: '多元化工具选择指南：不只是 VS Code',
                summary: '根据不同场景推荐最佳工具，每人都有自己的"顺心"选择。',
                content: `# 工具选择哲学

> 没有最好的工具，只有最适合你的工具

## 场景化推荐

### 写代码
| 场景 | 推荐 |
|------|------|
| Python 入门 | Thonny → PyCharm |
| Python 进阶 | VS Code / PyCharm Professional |
| Java 开发 | IntelliJ IDEA |
| C/C++ | CLion / Visual Studio |
| 前端 | WebStorm / VS Code |
| 数据科学 | Jupyter + PyCharm |
| 系统编程 | Vim / Emacs / CLion |
| 游戏开发 | Rider (Unity) / VS (Unreal) |

### 编辑文本
| 场景 | 推荐 |
|------|------|
| 快速编辑 | Sublime Text / Notepad++ |
| 代码编辑 | VS Code / JetBrains 系列 |
| 富文本 | Typora / Obsidian / Notion |
| Markdown | Typora / VS Code + 插件 |

### 终端
| 场景 | 推荐 |
|------|------|
| Windows | Windows Terminal / Cmder |
| macOS | iTerm2 / Warp |
| Linux | Alacritty / Kitty / 内置 |
| 跨平台 | Tabby / Terminator |

### 文件管理
| 场景 | 推荐 |
|------|------|
| Windows | Explorer / Total Commander |
| macOS | Finder / ForkLift |
| Linux | Nautilus / Dolphin / ranger |
| 跨平台 | Double Commander |

### 笔记
| 场景 | 推荐 |
|------|------|
| 本地优先 | Obsidian / Logseq |
| 云同步 | Notion / 飞书文档 |
| 代码笔记 | VS Code / Boostnote |
| 思维导图 | XMind / MindMaster / FreeMind |

## 试试不同的工具
不要被"主流"束缚。花半天试用竞品：
- 试试 Neovim，感受终端的力量
- 试试 Zed，感受 Rust 的速度
- 试试 Obsidian，感受本地知识管理
- 试试 Raycast，感受 macOS 的效率

工具的本质是让你**更专注于创造**，而不是被工具本身分心。`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [126, 113, 108, 109],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1287,
                title: '音频处理工具全览：Audacity → Audition → Logic',
                summary: '从免费到专业的音频编辑工具选择。',
                content: `# 音频处理工具

## 入门级
| 工具 | 价格 | 平台 | 特点 |
|------|------|------|------|
| Audacity | 免费 | 全平台 | 开源，功能强大 |
| GarageBand | 免费 | macOS/iOS | 苹果生态入门 |
| LMMS | 免费 | 全平台 | 开源 DAW |

## 中级
| 工具 | 价格 | 平台 |
|------|------|------|
| Adobe Audition | 订阅 | 全平台 |
| Audacity | 免费 | 全平台 |
| Reaper | 个人$60 | 全平台 |

## 专业级（DAW）
| 工具 | 价格 | 平台 | 适用 |
|------|------|------|------|
| Logic Pro | $199 | macOS | 苹果专业制作 |
| Pro Tools | $999+ | 全平台 | 行业标准 |
| Ableton Live | $799 | 全平台 | 电子音乐 |
| Cubase | $999+ | 全平台 | 音乐制作 |
| FL Studio | $199+ | Windows | HIP-HOP/EDM |
| Studio One | $399 | 全平台 | PreSonus |

## 常用操作
### Audacity 基础
\`\`\`bash
# 下载
# audacityteam.org

# 基础操作
# 1. 录音：点击红色圆点
# 2. 剪辑：选择区域 → Ctrl+X / Ctrl+V
# 3. 效果：效果菜单 → 降噪 / 变调 / 变速
# 4. 导出：文件 → 导出 → MP3/WAV
\`\`\`

## 语音编辑工具
- Voicemod：实时变声
- Voiceter Pro：变声器
- MorphVOX：变声
- Adobe Audition：专业降噪
- Descript：AI 驱动语音编辑

## 学习建议
1. 先用 Audacity 掌握基础概念
2. 根据需要选择进阶工具
3. 若需要音乐制作 → Logic Pro / Ableton
4. 若需要语音处理 → Adobe Audition + Descript`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 2,
                tagIds: [107, 106],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1288,
                title: 'AIGC 概论：AI 创作全领域指南',
                summary: 'AIGC 是什么、能做什么、主流工具一览、应用场景。',
                content: `# AIGC（AI Generative Content）

## 什么是 AIGC
利用 AI 生成文本、图像、音频、视频、3D 等内容的技术。

## 技术分类
| 模态 | 代表模型 | 代表产品 |
|------|---------|---------|
| 文本 | GPT-4o / Claude 3 | ChatGPT / Claude |
| 图像 | SDXL / DALL-E 3 | Midjourney / SD / DALL-E |
| 视频 | Sora / Kling / Pika | Runway / Pika / 可灵 |
| 音频 | AudioLDM / TTA | Suno / Udio / MusicGen |
| 3D | Point-E / Shap-E | Meshy / Tripo / Rodin |
| 代码 | Codex / StarCoder | GitHub Copilot / Cursor |

## 核心能力
- 文本生成：写作、对话、翻译、代码
- 图像生成：插画、设计、概念图、风格迁移
- 视频生成：故事板、特效、口型同步
- 音乐生成：作曲、编曲、歌声合成
- 代码生成：函数、调试、重构
- 科学发现：蛋白质预测、药物设计

## 学习路线
1. 体验主流工具（免费 tier）
2. 理解 Prompt Engineering
3. 本地部署开源模型
4. 微调专属模型
5. 搭建完整 AI 应用`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [133],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1289,
                title: 'Midjourney AI 绘画从入门到精通',
                summary: 'Midjourney 教程：订阅、Prompt、参数、进阶技巧。',
                content: `# Midjourney 教程

## 入门准备
1. 注册 Discord
2. 加入 Midjourney 服务器
3. 订阅计划（$10-$60/月）

## 基础命令
/imagine prompt:描述 --ar 16:9 --v 6
/settings /describe /blend /insight

## Prompt 结构
subject + style + medium + lighting + color + composition

## 进阶技巧
- 图片加权: --iw 2
- 多图混合: /blend
- 人物一致性: --cref
- 高分辨率: /upscale
- 种子锁定: --seed`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [138, 134],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1290,
                title: 'Stable Diffusion 本地部署完整教程',
                summary: 'SD 安装、WebUI、模型下载、插件、ControlNet。',
                content: `# Stable Diffusion 本地部署

## 硬件要求
GPU 4GB 显存起步，推荐 8GB+

## 安装方式
### Automatic1111 WebUI
git clone github.com/AUTOMATIC1111/stable-diffusion-webui
双击 webui-user.bat

## 模型下载
SD 1.5 / SDXL / SD 3 / FLUX.1 / LoRA

## 必备插件
- ControlNet：姿势/深度/线稿
- LoRA Loader：风格模型
- Inpainting：局部重绘

## 核心功能
文生图 / 图生图 / Inpainting / ControlNet / LoRA`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [139, 134],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1291,
                title: 'ComfyUI 工作流可视化创作',
                summary: 'ComfyUI 节点式工作流：安装、节点、工作流分享。',
                content: `# ComfyUI 教程

## 为什么选 ComfyUI
- 节点式可视化工作流
- 批量处理高效
- 可保存复用

## 核心节点
Load Checkpoint / CLIP Text Encode / KSampler / VAEDecode

## 工作流示例
文生图 / ControlNet / 批量生成 / 图像放大 / AnimateDiff`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [140, 134],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1292,
                title: 'AI 视频生成：Runway / Pika / Kling 对比',
                summary: 'AI 视频生成工具全面对比：在线/本地。',
                content: `# AI 视频生成

## 在线工具
| 工具 | 特点 |
|------|------|
| Runway Gen-3 | 最稳定 |
| Pika 1.5 | 运动控制好 |
| Kling (可灵) | 国产中文支持 |
| Sora | 最佳质量 |
| Vidu | 国产 |
| Luma Dream Machine | 电影感 |

## 本地开源
AnimateDiff / deforum / Open-Sora / MiniMax

## 工作流
脚本 → 分镜图 → AI 生成片段 → 合成 → 后期 → 配音`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [141, 135],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1293,
                title: 'AI 音乐生成：Suno / Udio / MusicGen',
                summary: 'AI 作曲、编曲、歌声合成工具。',
                content: `# AI 音乐生成

## 在线工具
| 工具 | 特点 |
|------|------|
| Suno AI | 最强大，带人声 |
| Udio | 音质好，编曲专业 |
| AIVA | 古典/电影配乐 |
| Soundraw | 风格化生成 |

## 本地开源
MusicGen / AudioLDM2 / Stable Audio / Riffusion

## Suno 使用
1. 访问 suno.com
2. 输入 Prompt: 风格+主题+情绪
3. 选择模式: 音乐/创意
4. 生成并下载`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [142, 136],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1294,
                title: 'AI 写作工具：从对话到创作',
                summary: 'AI 写作助手：主流工具对比与使用技巧。',
                content: `# AI 写作工具

## 主流工具
| 工具 | 优势 |
|------|------|
| ChatGPT | 通用强大 |
| Claude 3.5 | 长文本最佳 |
| 豆包 | 中文最佳 |
| 文心一言 | 中文优化 |
| Perplexity | 研究型 |

## 写作场景
文章写作 / 社交媒体 / 商务邮件 / 技术文档 / 创意写作

## RAG 增强
上传知识库，让 AI 基于你的资料写作：
Dify / FastGPT / Coze`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [137, 143],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1295,
                title: 'Ollama 本地大模型部署',
                summary: 'Ollama 安装、模型下载、API 调用、Web UI。',
                content: `# Ollama 本地部署

## 安装
macOS: brew install ollama
Linux: curl -fsSL ollama.com/install.sh | sh

## 常用模型
llama3.2(2GB) / llama3.1(8GB) / qwen2.5(7GB) / deepseek-r1(7GB) / phi4(14GB)

## 模型操作
ollama pull llama3.1
ollama run llama3.1
ollama list / ollama rm

## API 调用
POST localhost:11434/api/generate

## Web UI
Open WebUI / LobeChat / Anything LLM / Continue.dev`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [148, 143],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1296,
                title: 'LangChain / LangGraph 应用开发',
                summary: 'LangChain 基础、Chain、Agent、Memory、工具调用。',
                content: `# LangChain 开发

## 核心概念
LLM / Chain / Agent / Memory / Tool / Retriever

## 基础示例
from langchain_ollama import ChatOllama
llm = ChatOllama(model="qwen2.5")

## 实战应用
- 知识库问答（RAG）
- 数据分析助手
- 代码审查机器人
- 多 Agent 协作`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [147, 143],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1297,
                title: '大模型微调：LoRA / SFT / RLHF',
                summary: '大模型微调方法：全量/LoRA/QLoRA/SFT/RLHF。',
                content: `# 大模型微调

## 方法对比
| 方法 | 显存 | 适用 |
|------|------|------|
| 全量微调 | 极大 | 大集群 |
| LoRA | 小 | 个人/小团队 |
| QLoRA | 极小 | 消费级 GPU |
| SFT | 中 | 指令微调 |
| DPO | 中 | 对齐 |

## 微调工具
Axolotl / LLaMA-Factory / Unsloth / PEFT

## 数据集准备
质量 > 数量，多样性覆盖`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [145, 144],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1298,
                title: 'RAG 检索增强：知识库问答系统',
                summary: 'RAG 架构：嵌入、向量数据库、检索、生成。',
                content: `# RAG（检索增强生成）

## 架构
文档 → 分块 → 嵌入 → 向量库 → 检索 → LLM → 答案

## 核心组件
- 文档加载: Unstructured / LlamaIndex
- 文本分块: RecursiveCharacterTextSplitter
- 嵌入模型: bge-large-zh / text-embedding-3-small
- 向量数据库: Chroma / FAISS / Milvus / Qdrant

## 框架
Dify / FastGPT / Coze / Flowise / GraphRAG`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [146, 147],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1299,
                title: '大模型量化：4bit/8bit 部署优化',
                summary: '模型量化技术：GPTQ/AWQ/GGUF。',
                content: `# 模型量化

## 为什么需要量化
70B FP16 → 140GB → 35GB (4-bit)，可在 4090 运行

## 量化方法
| 方法 | 特点 |
|------|------|
| GPTQ | 后训练量化 |
| AWQ | 激活感知 |
| GGUF | llama.cpp 格式 |
| EXL2 | 混合量化最佳 |

## 部署工具
llama.cpp / vLLM / LMDeploy / TGI`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [149, 148],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1300,
                title: '大语言模型训练：从零到分布式',
                summary: 'LLM 训练流程：数据→架构→分布式→评估。',
                content: `# LLM 训练

## 训练流程
数据采集 → 清洗 → 分词 → 预训练 → SFT → RLHF → 评估

## 分布式训练
Data Parallel / Model Parallel / Pipeline Parallel / ZeRO / FSDP

## 训练工具
Megatron-LM / Colossal-AI / DeepSpeed

## 个人可行路线
1. 从开源模型微调开始
2. 使用 Colab/Kaggle 免费 GPU
3. 小规模数据 + LoRA
4. 参与开源项目`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [144, 143],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1301,
                title: '软件工程：从代码到产品',
                summary: '软件工程核心：需求、设计、开发、测试、运维。',
                content: `# 软件工程

## 生命周期
需求 → 设计 → 编码 → 测试 → 部署 → 运维

## 核心知识域
- 需求工程：用例图/原型
- 系统设计：架构/数据库/接口
- 编码实现：规范/版本控制/Code Review
- 测试：单元/集成/系统/性能
- DevOps：CI/CD/容器/监控`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [151, 162],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1302,
                title: '人工智能专业学习路线',
                summary: 'AI 学习路径：数学→ML→DL→大模型。',
                content: `# AI 学习路线

## 阶段一：数学基础
线性代数 / 微积分 / 概率统计 / 信息论

## 阶段二：机器学习
监督/无监督/强化学习

## 阶段三：深度学习
CNN / RNN / Transformer / GAN / Diffusion

## 阶段四：大模型
Transformer / 预训练 / 微调 / Agent / RAG

## 必学框架
PyTorch / TensorFlow / JAX / Hugging Face / LangChain`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [152],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1303,
                title: '网络工程：从布线到 SDN',
                summary: '网络工程学习：路由→交换→安全→SDN。',
                content: `# 网络工程

## 路由交换
VLAN / STP / OSPF / BGP / NAT

## 网络安全
防火墙 / VPN / IDS / DDoS / 零信任

## 现代网络
SDN / NFV / Service Mesh / 5G

## 认证
CCNA/CCNP/CCIE / HCIA/HCIP/HCIE

## 实验工具
GNS3 / EVE-NG / Packet Tracer / Wireshark`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [154, 117],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1304,
                title: '云计算：IaaS/PaaS/SaaS 实践',
                summary: '云计算三层服务模型与主流平台对比。',
                content: `# 云计算

## 三层模型
IaaS / PaaS / SaaS

## 主流平台
AWS / 阿里云 / 腾讯云 / 华为云 / Azure / GCP

## 核心服务
计算(EC2) / 存储(S3) / 数据库(RDS) / 网络(VPC) / 容器(EKS) / AI

## 容器与编排
Docker / Kubernetes / Service Mesh / Serverless`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [161],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1305,
                title: '微服务架构设计实战',
                summary: '微服务设计：拆分原则、通信模式、服务治理。',
                content: `# 微服务架构

## 服务拆分
单一职责 / 领域驱动 / 数据隔离 / 松耦合

## 通信模式
RESTful / gRPC / 消息队列 / GraphQL

## 服务治理
Nacos / Sentinel / SkyWalking / Spring Cloud Gateway

## 分布式问题
事务 / 锁 / ID / 缓存一致性`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [163, 161],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1306,
                title: 'DevOps 文化与工具链',
                summary: 'DevOps 理念、CI/CD 流水线、监控告警。',
                content: `# DevOps

## 工具链
计划(Jira) → 开发(Git) → 构建(Maven) → CI(GitHub Actions) → CD(ArgoCD) → 部署(K8s) → 监控(Prometheus)

## GitOps
ArgoCD / Flux

## DORA 指标
部署频率 / 交付时间 / 变更失败率 / 恢复时间`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [162, 161],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1307,
                title: '游戏开发：Unity / Unreal Engine 入门',
                summary: '游戏引擎对比、Unity/UE 学习路线。',
                content: `# 游戏开发

## 引擎对比
Unity(C#) / Unreal Engine(C++) / Godot(GDScript) / Cocos(TS)

## Unity 学习
C# → Editor → 组件 → 物理 → 动画 → UI → 资源管理 → 网络

## UE 学习
C++/蓝图 → 关卡 → 渲染 → 物理 → Niagara → 网络

## 游戏管线
设计 → 原型 → 开发 → 测试 → 发布 → 运营`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 3,
                tagIds: [158],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1308,
                title: '性能优化：从分析到极致',
                summary: '性能分析方法论、CPU/内存/IO/网络优化。',
                content: `# 性能优化

## 方法论
测量先行 → 瓶颈定位 → 80/20 → 基准测试

## 分析工具
CPU(perf) / 内存(valgrind) / IO(iostat) / 网络(Wireshark) / 火焰图

## 前端优化
CDN / 压缩 / 懒加载 / 虚拟滚动 / HTTP2

## 后端优化
缓存 / 索引 / 连接池 / 异步 / 负载均衡`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [164],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1309,
                title: '区块链/Web3 开发入门',
                summary: '区块链基础、Solidity、智能合约、DApp。',
                content: `# 区块链开发

## 概念
区块 / 链 / 共识 / 智能合约 / DApp / DeFi / NFT / DAO

## 平台
Ethereum(Solidity) / Solana(Rust) / Polygon / Hyperledger Fabric

## 工具
Hardhat / Truffle / Remix / MetaMask / Web3.js

## 应用
交易 / 溯源 / NFT / DAO / DeFi`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [159],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1310,
                title: '嵌入式开发：单片机到 RTOS',
                summary: '嵌入式系统开发：单片机、驱动、RTOS。',
                content: `# 嵌入式开发

## 硬件平台
51 / Arduino / STM32 / ESP32 / Raspberry Pi / Jetson Nano

## 学习路线
C → 数字电路 → 单片机 → 外设驱动 → RTOS → Linux 驱动

## 工具
Keil / CubeIDE / PlatformIO / OpenOCD

## Linux 嵌入式
Buildroot / Yocto / 交叉编译 / 设备驱动 / 设备树`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [160],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1311,
                title: '物联网工程：感知→传输→应用',
                summary: '物联网架构：感知层、网络层、应用层。',
                content: `# 物联网（IoT）

## 三层架构
感知层 → 网络层 → 应用层

## 感知层
RFID / 传感器 / 摄像头 / MEMS / NFC

## 网络层
WiFi / Bluetooth / Zigbee / LoRa / NB-IoT / 5G / MQTT

## 应用层
AWS IoT / 阿里云 IoT / EMQX / ThingsBoard

## 应用场景
智慧城市 / 智能制造 / 智慧农业 / 可穿戴 / 车联网`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [157],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1312,
                title: '多模态大模型：文本+图像+视频',
                summary: '多模态模型架构：GPT-4o/Sora/VLM。',
                content: `# 多模态大模型

## 主流模型
GPT-4o / Claude 3.5 / Gemini / Qwen-VL / LLaVA / Sora / FLUX

## 技术架构
Early Fusion / Late Fusion / Cross-Attention / Q-Former

## 应用
图像描述 / VQA / 文档理解 / OCR / 视频理解生成

## 开发实践
HuggingFace / LLaVA 部署 / Gradio Demo / Next.js 生产`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [150, 134],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1313,
                title: '信息安全专业：攻防对抗',
                summary: '信息安全学习：密码→网络安全→渗透→逆向。',
                content: `# 信息安全学习路线

## 基础
密码学 / 网络基础 / 操作系统 / C/Python

## 进阶
Web 安全 / 渗透测试 / 逆向工程 / 恶意代码

## 认证
CISSP / CISP / OSCP / CEH

## 实战平台
Hack The Box / TryHackMe / VulnHub / BUUCTF`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 5,
                tagIds: [155],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1314,
                title: '数据科学：统计分析到机器学习',
                summary: '数据科学路线：统计→分析→ML→DL→部署。',
                content: `# 数据科学学习路线

## 技术栈
Python / R / SQL / Jupyter

## 核心库
Pandas / NumPy / Matplotlib / scikit-learn / PyTorch

## 流程
业务→数据采集→清洗→EDA→特征工程→建模→评估→部署

## 竞赛
Kaggle / 天池 / DataFountain`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 4,
                tagIds: [156],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1315,
                title: '计算机科学：CS 自学完整路线',
                summary: 'CS 自学路线：算法→系统→网络→数据库。',
                content: `# CS 自学路线

## 核心课程
数据结构与算法 / 操作系统 / 计算机网络 / 数据库 / 编译原理

## 编程入门
Python → 50+ 练习 → 2-3 项目 → 阅读开源代码

## 系统学习
进程/内存/文件 → TCP/IP → SQL/事务 → 分布式

## 工程项目
命令行工具 / Web 服务器 / 数据库 / 分布式 KV

## 资源
MIT OCW / Stanford / CSAPP / CLRS / GitHub`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 1,
                tagIds: [153, 115],
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
            },
            {
                id: 1101,
                title: '计算机一级考试：基础知识',
                summary: '计算机一级MS Office/WPS考试核心知识点：计算机基础、操作系统、办公软件、网络安全。',
                content: `# 计算机一级考试指南

## 一、计算机基础知识

### 1. 计算机的发展
- 第一台计算机：ENIAC（1946年，美国）
- 发展阶段：电子管 → 晶体管 → 集成电路 → 大规模/超大规模集成电路
- 我国计算机发展里程碑

### 2. 计算机分类
- 按规模：巨型机、大型机、中型机、小型机、微型机
- 按用途：通用计算机、专用计算机

### 3. 计算机工作原理
- 冯·诺依曼体系结构：存储程序、顺序执行
- 五大部件：运算器、控制器、存储器、输入设备、输出设备

### 4. 数制与编码
\`\`\`
二进制 (Binary) - 0, 1
十进制 (Decimal) - 0-9
十六进制 (Hex) - 0-9, A-F

转换示例：
(1010)₂ = (10)₁₀ = (A)₁₆
(255)₁₀ = (11111111)₂ = (FF)₁₆
\`\`\`

### 5. ASCII 编码
- 7位二进制表示一个字符
- 共128个字符（0-127）
- 数字：48-57，大写字母：65-90，小写字母：97-122

## 二、操作系统 (Windows)

### 1. 基本操作
- 窗口操作：最小化、最大化、关闭、移动
- 菜单操作：下拉菜单、快捷菜单
- 对话框操作

### 2. 文件管理
\`\`\`
文件命名规则：
- 文件名最长255个字符
- 不能使用 \\ / : * ? " < > |
- 不区分大小写
- 扩展名表示文件类型
\`\`\`

### 3. 控制面板
- 添加/删除程序
- 日期和时间设置
- 显示设置
- 用户账户管理

## 三、办公软件

### Word 核心考点
- 文本格式化：字体、字号、颜色、对齐
- 段落格式化：缩进、行距、段落间距
- 样式的使用与修改
- 表格操作
- 图文混排

### Excel 核心考点
\`\`\`
常用函数：
- SUM(range)       求和
- AVERAGE(range)    平均值
- MAX/MIN(range)    最大/最小
- COUNT(range)      计数
- IF(cond, T, F)    条件判断
- VLOOKUP(...)      垂直查找
\`\`\`

- 数据排序、筛选、分类汇总
- 图表创建与编辑
- 数据透视表

## 四、网络与安全

### 1. 网络基础
- IP地址：IPv4 (32位)、IPv6 (128位)
- 域名系统 DNS
- HTTP/HTTPS 协议

### 2. 安全意识
- 密码设置原则：长度≥8位，包含大小写字母、数字、符号
- 防范钓鱼网站
- 定期更新杀毒软件
- 不随意点击陌生链接

## 五、考试技巧
1. 合理分配时间：理论30分钟，操作90分钟
2. 先易后难，确保会做的题不丢分
3. 操作题注意保存路径和文件名
4. 理论题重点复习历年真题`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 9,
                tagIds: [1, 3],
                createdAt: Date.now() - 30 * 86400000,
                updatedAt: Date.now() - 30 * 86400000
            },
            {
                id: 1102,
                title: '计算机一级：Word 排版技巧',
                summary: 'Word 高级排版：样式、目录、页眉页脚、分栏、公式编辑、邮件合并。',
                content: `# Word 高级排版

## 1. 样式与格式刷
\`\`\`
创建样式：
1. 选中文字 → 设置格式
2. 右键"样式"面板 → 创建快捷样式
3. 应用到其他段落

格式刷：单击用一次，双击连续使用
\`\`\`

## 2. 自动目录
1. 使用"标题1""标题2""标题3"样式
2. 引用 → 目录 → 自动目录
3. 更新目录：右键 → 更新域

## 3. 页眉页脚
- 首页不同设计
- 奇偶页不同
- 插入章节标题
- 页码设置

## 4. 分栏与分节
- 页面布局 → 分栏
- 分节符实现不同页面设置
- 报刊式排版

## 5. 公式编辑
- 插入 → 公式
- 常用符号模板
- 公式编号

## 6. 邮件合并
\`\`\`
步骤：
1. 创建数据源 (Excel/Access)
2. 主文档中插入合并域
3. 预览结果
4. 完成合并
\`\`\``,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 9,
                tagIds: [2],
                createdAt: Date.now() - 25 * 86400000,
                updatedAt: Date.now() - 25 * 86400000
            },
            {
                id: 1103,
                title: '计算机一级：Excel 函数与数据管理',
                summary: 'Excel 核心函数、数据透视表、条件格式、数据验证、高级筛选。',
                content: `# Excel 核心功能

## 1. 常用函数详解

### 数学与统计
\`\`\`excel
=SUM(A1:A10)          '求和
=AVERAGE(B1:B50)      '平均
=COUNT(C1:C100)       '数字计数
=COUNTA(D1:D100)      '非空计数
=COUNTIF(E1:E50,">60")'条件计数
=SUMIF(A1:A100,"<100",B1:B100) '条件求和
\`\`\`

### 查找与引用
\`\`\`excel
=VLOOKUP(key, table, col, FALSE)
=HLOOKUP(key, table, row, FALSE)
=INDEX(array, row, col)
=MATCH(lookup_value, array, type)
=INDIRECT("A"&ROW())
\`\`\`

### 逻辑函数
\`\`\`excel
=IF(A2>=60,"及格","不及格")
=IFS(A2>=90,"A",A2>=80,"B",A2>=60,"C",TRUE,"D")
=AND(A2>=60,B2>=60)
=OR(A2="优秀",B2="优秀")
\`\`\`

## 2. 数据透视表
\`\`\`
操作步骤：
1. 选中数据区域
2. 插入 → 数据透视表
3. 拖放字段：行/列/值/筛选
4. 设置汇总方式
5. 创建透视图
\`\`\`

## 3. 条件格式
- 突出显示单元格规则
- 项目选取规则（前10名等）
- 数据条、色阶、图标集
- 公式确定规则

## 4. 数据验证
- 限制输入范围
- 下拉列表
- 输入提示
- 出错警告

## 5. 高级筛选
\`\`\`
条件区域设置：
- 同一行：AND 关系
- 不同行：OR 关系
- 字段名必须与表头一致
\`\`\``,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 9,
                tagIds: [2, 3],
                createdAt: Date.now() - 20 * 86400000,
                updatedAt: Date.now() - 20 * 86400000
            },
            {
                id: 1104,
                title: '计算机二级：MS Office 高级应用',
                summary: '二级Office考试重点：函数计算、数据透视、VBA宏、PowerPoint高级技巧。',
                content: `# 计算机二级 Office 高级应用

## 一、Excel 高级应用

### 1. 复杂函数组合
\`\`\`excel
'多条件查找
=INDEX(数据区, MATCH(1, (条件1)*(条件2), 0), 列号)

'动态统计
=OFFSET(起始点, 0, 0, COUNTA(列), 1)

'去重统计
=SUMPRODUCT(1/COUNTIF(范围, 范围))
\`\`\`

### 2. 数组公式
\`\`\`excel
{=SUM((条件1)*(条件2)*(求和区域))}
{=LARGE(IF(条件, 数据), ROW(INDIRECT("1:10")))}
\`\`\`

### 3. VBA 基础
\`\`\`vba
Sub 求和示例()
    Dim i As Integer, total As Double
    For i = 1 To 100
        total = total + Cells(i, 1).Value
    Next i
    MsgBox "总和：" & total
End Sub

Sub 格式化表格()
    Range("A1:D100").Font.Bold = True
    Range("A1:D100").Interior.Color = RGB(255, 230, 180)
End Sub
\`\`\`

## 二、Word 高级应用

### 1. 宏与自动化
\`\`\`vba
Sub 批量设置标题()
    Selection.Style = ActiveDocument.Styles("标题 1")
    Selection.Font.Size = 16
    Selection.Font.Bold = True
End Sub
\`\`\`

### 2. 域与自动化
- 交叉引用
- 书签
- 邮件合并进阶
- 表单域

## 三、PowerPoint 高级

### 1. 母版设计
- 幻灯片母版
- 讲义母版
- 备注母版

### 2. 动画与交互
- 触发器动画
- 自定义路径
- 超链接交互
- VBA 按钮交互

### 3. 演示文稿优化
- 图片压缩
- 视频嵌入
- PDF 导出
- 幻灯片放映设置`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 10,
                tagIds: [2, 3],
                createdAt: Date.now() - 45 * 86400000,
                updatedAt: Date.now() - 45 * 86400000
            },
            {
                id: 1105,
                title: '计算机二级：Python 程序设计',
                summary: '二级 Python 考试核心：语法基础、数据类型、流程控制、函数、文件操作、常用库。',
                content: `# 二级 Python 考试指南

## 一、基础语法

### 1. 变量与数据类型
\`\`\`python
# 基本类型
int_num = 42
float_num = 3.14
str_val = "Hello"
bool_val = True

# 容器类型
list_val = [1, 2, 3]           # 有序可变
tuple_val = (1, 2, 3)          # 有序不可变
dict_val = {"a": 1, "b": 2}    # 键值对
set_val = {1, 2, 3}            # 集合
\`\`\`

### 2. 流程控制
\`\`\`python
# 条件语句
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 60:
    grade = "C"
else:
    grade = "D"

# 循环
for i in range(1, 11):
    print(i)

while n > 0:
    n -= 1
\`\`\`

## 二、核心功能

### 1. 函数
\`\`\`python
def fibonacci(n):
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

# Lambda 表达式
square = lambda x: x ** 2
\`\`\`

### 2. 列表/字典推导式
\`\`\`python
squares = [x**2 for x in range(10)]
evens = [x for x in range(20) if x % 2 == 0]
word_len = {w: len(w) for w in ["hello", "world"]}
\`\`\`

### 3. 文件操作
\`\`\`python
# 读取文件
with open("data.txt", "r", encoding="utf-8") as f:
    content = f.read()
    lines = f.readlines()

# 写入文件
with open("output.txt", "w", encoding="utf-8") as f:
    f.write("Hello World\\n")
    f.writelines(["line1\\n", "line2\\n"])

# CSV 操作
import csv
with open("data.csv", "r") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row)
\`\`\`

## 三、常用库

### 1. 标准库
\`\`\`python
import os, sys, datetime, json, re
import collections, itertools, functools

# 日期时间
from datetime import datetime, timedelta
now = datetime.now()
future = now + timedelta(days=7)

# JSON 处理
data = {"name": "张三", "age": 20}
json_str = json.dumps(data, ensure_ascii=False)
parsed = json.loads(json_str)
\`\`\`

### 2. 第三方库
\`\`\`python
# 数据分析
import pandas as pd
import numpy as np

# 网页爬虫
import requests
from bs4 import BeautifulSoup

# 数据可视化
import matplotlib.pyplot as plt

# GUI
import tkinter as tk
\`\`\`

## 四、常考算法
1. 排序算法（冒泡、选择、快速）
2. 查找算法（顺序、二分）
3. 递归与动态规划
4. 字符串处理
5. 基本的面向对象编程`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 10,
                tagIds: [2, 3, 7],
                createdAt: Date.now() - 40 * 86400000,
                updatedAt: Date.now() - 40 * 86400000
            },
            {
                id: 1106,
                title: '计算机三级：数据库技术',
                summary: '三级数据库技术：SQL语言、数据库设计、范式理论、存储过程、事务与锁。',
                content: `# 三级数据库技术

## 一、SQL 语言核心

### 1. 查询语句
\`\`\`sql
-- 基础查询
SELECT name, age FROM students WHERE age > 20;

-- 多表连接
SELECT s.name, c.course_name
FROM students s
INNER JOIN enrollments e ON s.id = e.student_id
INNER JOIN courses c ON e.course_id = c.id;

-- 聚合与分组
SELECT dept, AVG(salary) as avg_sal
FROM employees
GROUP BY dept
HAVING AVG(salary) > 5000;

-- 子查询
SELECT * FROM students
WHERE id IN (SELECT student_id FROM scholarships WHERE amount > 1000);
\`\`\`

### 2. 数据操作
\`\`\`sql
-- 插入
INSERT INTO students(name, age, dept)
VALUES ('张三', 21, '计算机');

-- 更新
UPDATE students SET age = age + 1 WHERE id = 1;

-- 删除
DELETE FROM students WHERE graduated = 1;
\`\`\`

### 3. 表结构定义
\`\`\`sql
CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    age INT CHECK (age >= 18),
    dept VARCHAR(30),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 建立索引
CREATE INDEX idx_name ON students(name);
CREATE UNIQUE INDEX idx_email ON users(email);
\`\`\`

## 二、数据库设计

### 1. 范式理论
- **1NF**：属性不可再分
- **2NF**：消除非主属性对候选码的部分依赖
- **3NF**：消除非主属性对候选码的传递依赖
- **BCNF**：每个决定因素都是候选码
- **4NF**：消除非平凡且非函数依赖的多值依赖

### 2. E-R 模型
- 实体（矩形）
- 属性（椭圆）
- 联系（菱形：1:1, 1:N, M:N）

### 3. 模式分解
- 无损连接
- 保持函数依赖

## 三、高级特性

### 1. 存储过程
\`\`\`sql
CREATE PROCEDURE get_student(IN sid INT)
BEGIN
    SELECT * FROM students WHERE id = sid;
END;

CALL get_student(1);
\`\`\`

### 2. 触发器
\`\`\`sql
CREATE TRIGGER audit_log
AFTER INSERT ON students
FOR EACH ROW
BEGIN
    INSERT INTO logs(action, time, detail)
    VALUES ('INSERT', NOW(), CONCAT('新增学生:', NEW.name));
END;
\`\`\`

### 3. 事务控制
\`\`\`sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
-- 出错时 ROLLBACK;
\`\`\`

## 四、考试重点
1. SQL 语句编写（占比60%+）
2. 范式判断与模式分解
3. E-R 图设计
4. 存储过程与触发器
5. 事务与并发控制`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 11,
                tagIds: [2, 3],
                createdAt: Date.now() - 50 * 86400000,
                updatedAt: Date.now() - 50 * 86400000
            },
            {
                id: 1107,
                title: '计算机三级：网络技术',
                summary: '三级网络技术：OSI模型、TCP/IP、路由协议、网络安全、Linux网络配置。',
                content: `# 三级网络技术

## 一、网络基础

### 1. OSI 七层模型
\`\`\`
7. 应用层    → HTTP, FTP, SMTP, DNS
6. 表示层    → SSL/TLS, 数据格式转换
5. 会话层    → NetBIOS, RPC
4. 传输层    → TCP, UDP
3. 网络层    → IP, ICMP, ARP
2. 数据链路层 → Ethernet, PPP
1. 物理层    → 光纤, 双绞线, 无线
\`\`\`

### 2. TCP/IP 模型
\`\`\`
应用层 → HTTP, DNS, SSH
传输层 → TCP (可靠), UDP (高效)
网际层 → IP, ICMP
网络接口层 → Ethernet, WiFi
\`\`\`

## 二、IP 与路由

### 1. IP 地址
\`\`\`
IPv4: 32位，点分十进制
  - A类: 1.0.0.0 - 127.255.255.255 (大型)
  - B类: 128.0.0.0 - 191.255.255.255 (中型)
  - C类: 192.0.0.0 - 223.255.255.255 (小型)
  - D类: 224.0.0.0 - 239.255.255.255 (组播)
  - E类: 240.0.0.0 - 255.255.255.255 (保留)

子网掩码：255.255.255.0 (/24)
私有地址：10.x.x.x, 172.16-31.x.x, 192.168.x.x
\`\`\`

### 2. 路由协议
\`\`\`
- RIP: 距离向量，最大15跳
- OSPF: 链路状态，区域划分
- BGP: 路径向量，AS之间
- ICMP: Ping, Traceroute
\`\`\`

## 三、网络服务

### 1. 常用协议
\`\`\`
HTTP: 80端口，明文传输
HTTPS: 443端口，TLS加密
FTP: 21端口，文件传输
DNS: 53端口，域名解析
SMTP: 25端口，邮件发送
POP3: 110端口，邮件接收
IMAP: 143端口，邮件访问
SSH: 22端口，远程登录
\`\`\`

### 2. DHCP 与 NAT
- DHCP 动态分配 IP
- NAT 网络地址转换（私有→公有IP）
- PAT 端口地址转换

## 四、网络安全

### 1. 常见攻击
- DoS/DDoS 拒绝服务
- SQL 注入
- XSS 跨站脚本
- CSRF 跨站请求伪造
- 中间人攻击
- 社会工程学

### 2. 防护措施
- 防火墙（包过滤/应用层网关）
- IDS/IPS 入侵检测/防御
- WAF Web应用防火墙
- VPN 虚拟专用网
- 定期补丁更新
- 安全编码实践

## 五、Linux 网络配置
\`\`\`bash
# 查看网络接口
ip addr show
ifconfig

# 配置 IP
ip addr add 192.168.1.100/24 dev eth0
ip link set eth0 up

# 路由配置
ip route add default via 192.168.1.1
route -n

# DNS 配置
cat /etc/resolv.conf

# 防火墙
iptables -L -n
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 11,
                tagIds: [2, 3],
                createdAt: Date.now() - 48 * 86400000,
                updatedAt: Date.now() - 48 * 86400000
            },
            {
                id: 1108,
                title: '计算机四级：软件设计师',
                summary: '四级软件设计师：软件工程、数据结构、算法、操作系统、编译原理、数据库系统。',
                content: `# 四级软件设计师

## 一、数据结构与算法

### 1. 线性结构
\`\`\`
- 数组：随机访问，O(1)查找
- 链表：顺序访问，O(1)插入/删除
- 栈：后进先出，递归、表达式求值
- 队列：先进先出，BFS、任务调度
- 串：KMP算法、BF算法
\`\`\`

### 2. 树形结构
\`\`\`
- 二叉树遍历：前序、中序、后序、层序
- 二叉搜索树：中序遍历得有序序列
- 平衡树：AVL、红黑树、B树/B+树
- 堆：完全二叉树，优先队列
- 哈夫曼树：最小带权路径长度
\`\`\`

### 3. 图
- 存储：邻接矩阵、邻接表
- 遍历：DFS（栈/递归）、BFS（队列）
- 最短路径：Dijkstra、Floyd
- 最小生成树：Prim、Kruskal
- 拓扑排序、关键路径

### 4. 排序算法
\`\`\`
冒泡排序 O(n²) 稳定
选择排序 O(n²) 不稳定
插入排序 O(n²) 稳定
快速排序 O(nlogn) 不稳定
归并排序 O(nlogn) 稳定
堆排序 O(nlogn) 不稳定
希尔排序 O(n^1.3) 不稳定
基数排序 O(k×n) 稳定
\`\`\`

## 二、操作系统

### 1. 进程管理
- 进程状态：新建、就绪、运行、阻塞、终止
- 进程调度：FCFS、SJF、RR、优先级
- 进程同步：互斥、信号量、管程
- 死锁：必要条件、预防、避免、检测

### 2. 内存管理
- 连续分配：单一、固定分区、动态分区
- 非连续分配：分页、分段、段页式
- 虚拟内存：页面置换算法
  - OPT最优、FIFO、LRU、LFU、Clock
- 缺页率、工作集

### 3. 文件系统
- 文件物理结构：连续、链接、索引
- 目录结构：单级、两级、树形、图
- 文件分配表：FAT、NTFS、Ext4

## 三、软件工程

### 1. 软件开发模型
- 瀑布模型：阶段式，文档驱动
- 原型模型：快速构建原型
- 螺旋模型：风险驱动
- V模型：测试与开发对应
- 敏捷开发：Scrum、极限编程

### 2. UML 图
- 结构图：类图、对象图、组件图、部署图
- 行为图：用例图、时序图、活动图、状态图

### 3. 测试方法
\`\`\`
- 单元测试：白盒，覆盖分支/路径
- 集成测试：模块间接口
- 系统测试：功能、性能、安全
- 验收测试：用户确认
- 黑盒测试：等价类、边界值
- 白盒测试：逻辑覆盖、基本路径
\`\`\`

## 四、数据库系统
- SQL 语言（数据定义、操纵、控制）
- 关系代数与关系演算
- 范式理论（1NF~BCNF）
- 事务特性：ACID
- 并发控制：封锁、时间戳、乐观
- 恢复技术：日志、检查点

## 五、编译原理
- 词法分析：正则表达式、NFA/DFA
- 语法分析：LL(1)、LR(0)、SLR、LALR
- 语义分析：类型检查、中间代码生成
- 代码优化：局部优化、循环优化、全局优化`,
                difficulty: 4,
                status: 'PUBLISHED',
                categoryId: 12,
                tagIds: [2, 3],
                createdAt: Date.now() - 60 * 86400000,
                updatedAt: Date.now() - 60 * 86400000
            },
            {
                id: 1109,
                title: '计算机四级：数据库工程师',
                summary: '四级数据库工程师：数据库原理、设计与实现、事务管理、性能优化、分布式数据库。',
                content: `# 四级数据库工程师

## 一、数据库原理

### 1. 关系模型
- 关系、元组、属性、码
- 关系代数：选择、投影、连接、除
- 关系演算：元组演算、域演算

### 2. 数据模型
- 层次模型（树状）
- 网络模型（网状）
- 关系模型（表）
- 面向对象模型

## 二、SQL 深入

### 1. 复杂查询
\`\`\`sql
-- 排名查询
SELECT name, score,
       RANK() OVER (ORDER BY score DESC) as rank
FROM students;

-- 累计统计
SELECT dept, month, sales,
       SUM(sales) OVER (PARTITION BY dept ORDER BY month) as cumulative
FROM monthly_sales;

-- 透视查询
SELECT year,
       SUM(CASE WHEN quarter=1 THEN amount END) as Q1,
       SUM(CASE WHEN quarter=2 THEN amount END) as Q2,
       SUM(CASE WHEN quarter=3 THEN amount END) as Q3,
       SUM(CASE WHEN quarter=4 THEN amount END) as Q4
FROM orders
GROUP BY year;
\`\`\`

### 2. 存储过程与函数
\`\`\`sql
CREATE OR REPLACE PROCEDURE transfer(
    from_id INT, to_id INT, amount DECIMAL)
IS
    v_balance DECIMAL;
BEGIN
    SELECT balance INTO v_balance
    FROM accounts WHERE id = from_id FOR UPDATE;
    
    IF v_balance < amount THEN
        RAISE insufficient_funds;
    END IF;
    
    UPDATE accounts SET balance = balance - amount WHERE id = from_id;
    UPDATE accounts SET balance = balance + amount WHERE id = to_id;
    COMMIT;
EXCEPTION
    WHEN insufficient_funds THEN
        ROLLBACK;
END;
\`\`\`

## 三、事务与并发控制

### 1. ACID 特性
- **原子性** (Atomicity)：要么全做，要么全不做
- **一致性** (Consistency)：数据保持一致
- **隔离性** (Isolation)：并发事务互不干扰
- **持久性** (Durability)：提交后永久保存

### 2. 封锁协议
- 一级封锁：修改前加 X 锁
- 二级封锁：读取前加 S 锁、修改前加 X 锁
- 三级封锁：读取前加 S 锁并保持到事务结束

### 3. 隔离级别
\`\`\`
读未提交 → 脏读、不可重复读、幻读
读已提交 → 不可重复读、幻读
可重复读 → 幻读
串行化 → 无
\`\`\`

## 四、性能优化

### 1. 索引优化
- B+树索引：等值、范围查询
- 哈希索引：等值查询
- 全文索引：文本搜索
- 覆盖索引：索引包含所有查询列

### 2. 查询优化
\`\`\`sql
-- EXPLAIN 分析执行计划
EXPLAIN SELECT * FROM orders WHERE customer_id = 123;

-- 避免全表扫描
SELECT * FROM big_table WHERE indexed_col = 'value';

-- 使用 LIMIT 分页
SELECT * FROM products ORDER BY id LIMIT 20 OFFSET 100;

-- 避免 SELECT *
SELECT id, name, price FROM products;

-- 使用 JOIN 代替子查询
\`\`\`

### 3. 数据库设计
- 合理的范式（3NF 为标准）
- 适度反范式（空间换时间）
- 分区表（水平/垂直分区）
- 读写分离、主从复制

## 五、分布式数据库
- 分片策略：水平分片、垂直分片
- 分布式事务：两阶段提交 (2PC)
- CAP 定理：一致性、可用性、分区容错性
- BASE 理论：基本可用、软状态、最终一致`,
                difficulty: 4,
                status: 'PUBLISHED',
                categoryId: 12,
                tagIds: [2, 3],
                createdAt: Date.now() - 55 * 86400000,
                updatedAt: Date.now() - 55 * 86400000
            },
            {
                id: 1280,
                title: '开发环境配置完全指南：从零搭建你的编程工作台',
                summary: '涵盖 Windows / macOS / Linux 三平台开发环境搭建，一次搞定所有配置。',
                content: `# 开发环境配置完全指南

## 为什么要配置开发环境

开发环境是编程的"地基"，包括：
- 编程语言运行时（Python、Java、Node.js 等）
- 代码编辑器/IDE
- 版本控制工具
- 调试工具与插件
- 包管理器

## Windows 平台配置

### 必备工具清单
| 工具 | 用途 | 下载地址 |
|------|------|----------|
| Git | 版本控制 | git-scm.com |
| VS Code | 代码编辑器 | code.visualstudio.com |
| Python | 编程语言 | python.org |
| Node.js | JavaScript 运行时 | nodejs.org |
| JDK | Java 开发包 | adoptium.net |

### Windows 环境变量设置
\`\`\`
1. 右键「此电脑」→ 属性 → 高级系统设置
2. 点击「环境变量」
3. 在「系统变量」中找到 Path
4. 点击「编辑」→「新建」
5. 添加路径（如 C:\\Python312\\）
\`\`\`

### Windows Terminal + WSL2
\`\`\`powershell
# 以管理员身份运行 PowerShell
wsl --install
# 安装 Ubuntu 发行版
# 重启后设置用户名密码
\`\`\`

## macOS 平台配置

### 安装 Homebrew（包管理器）
\`\`\`bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 使用 Homebrew 安装软件
brew install python node git
brew install --cask visual-studio-code
\`\`\`

### macOS 环境变量配置
\`\`\`bash
# 编辑 ~/.zshrc 或 ~/.bash_profile
export PATH="/usr/local/bin:$PATH"
export JAVA_HOME=$(/usr/libexec/java_home)
export MAVEN_HOME=/usr/local/apache-maven

# 立即生效
source ~/.zshrc
\`\`\`

## Linux 平台配置

### Ubuntu/Debian
\`\`\`bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装开发工具
sudo apt install -y git curl wget vim build-essential
sudo apt install -y python3 python3-pip python3-venv
sudo apt install -y nodejs npm

# 设置 Python3 为默认
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3 1
\`\`\`

### CentOS/RHEL
\`\`\`bash
sudo yum update -y
sudo yum groupinstall -y "Development Tools"
sudo yum install -y git curl wget
sudo yum install -y python3 python3-pip
\`\`\`

## IDE 配置建议

### VS Code 必装插件
| 插件 | 功能 |
|------|------|
| Chinese Language Pack | 中文语言包 |
| Python | Python 开发 |
| ESLint + Prettier | 代码规范 |
| GitLens | Git 可视化 |
| Remote SSH | 远程开发 |
| Live Server | 实时预览 |

### JetBrains 系列
- PyCharm：Python 开发
- IntelliJ IDEA：Java 开发
- WebStorm：前端开发
- CLion：C/C++ 开发
- Rider：.NET 开发

## 环境验证清单
配置完成后，逐个验证：
\`\`\`bash
# Git 版本
git --version

# Python 版本
python --version

# Node.js 版本
node --version

# npm 版本
npm --version

# Java 版本
java --version

# 编译器
gcc --version
g++ --version
\`\`\`

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| 命令找不到 | 检查 PATH 环境变量 |
| 版本冲突 | 使用版本管理器（pyenv、nvm、sdkman） |
| 权限不足 | Linux/macOS 用 sudo，Windows 用管理员 |
| 编码问题 | 设置 UTF-8：export LANG=en_US.UTF-8 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 13,
                tagIds: [165, 166, 177, 178],
                createdAt: Date.now() - 30 * 86400000,
                updatedAt: Date.now() - 30 * 86400000
            },
            {
                id: 1281,
                title: 'Python 开发环境配置：从安装到虚拟环境',
                summary: 'Python 多版本管理、虚拟环境、包管理器、Anaconda 完整配置指南。',
                content: `# Python 开发环境配置

## 安装 Python

### 官方安装
\`\`\`bash
# Windows：下载安装包
# 勾选 "Add Python to PATH"
python.org/downloads

# macOS / Linux
brew install python@3.12
sudo apt install python3 python3-pip python3-venv

# 验证
python --version
# Python 3.12.x
\`\`\`

### 版本管理器 pyenv
\`\`\`bash
# 安装 pyenv
curl https://pyenv.run | bash

# 配置环境变量（添加到 ~/.zshrc）
export PYENV_ROOT="$HOME/.pyenv"
export PATH="$PYENV_ROOT/bin:$PATH"
eval "$(pyenv init -)"

# 安装指定版本
pyenv install 3.11.7
pyenv install 3.12.0

# 设置全局版本
pyenv global 3.12.0

# 设置项目版本
cd my-project
pyenv local 3.11.7
\`\`\`

## 虚拟环境

### venv（内置）
\`\`\`bash
# 创建虚拟环境
python -m venv venv

# 激活
# Windows: venv\\Scripts\\activate
# macOS/Linux: source venv/bin/activate

# 退出虚拟环境
deactivate
\`\`\`

### virtualenv
\`\`\`bash
pip install virtualenv
virtualenv -p python3 myenv
source myenv/bin/activate
\`\`\`

### conda（Anaconda/Miniconda）
\`\`\`bash
# 创建环境
conda create -n myenv python=3.11
# 激活
conda activate myenv
# 安装包
conda install numpy pandas
# 或用 pip
pip install requests flask
# 查看所有环境
conda env list
\`\`\`

## 包管理

### pip 使用
\`\`\`bash
# 安装单个包
pip install requests
# 安装指定版本
pip install django==4.2.0
# 安装多个包
pip install -r requirements.txt
# 升级包
pip install --upgrade package
# 卸载
pip uninstall package
# 导出依赖
pip freeze > requirements.txt
\`\`\`

### requirements.txt 文件
\`\`\`txt
# 生成
pip freeze > requirements.txt

# 安装
pip install -r requirements.txt

# 常用格式
requests==2.31.0
django>=4.2.0
flask
\`\`\`

## IDE 配置

### VS Code Python 配置
1. 安装 Python 插件
2. 选择解释器：Ctrl+Shift+P → "Python: Select Interpreter"
3. 配置 settings.json：
\`\`\`json
{
    "python.defaultInterpreterPath": "./venv/bin/python",
    "python.testing.pytestEnabled": true,
    "python.analysis.extraPaths": ["src"],
    "editor.formatOnSave": true,
    "python.linting.pylintEnabled": true
}
\`\`\`

### PyCharm 配置
1. File → Settings → Project → Python Interpreter
2. 添加虚拟环境：Add → Virtualenv Environment
3. 配置代码格式化：Black / isort
4. 配置测试框架：pytest

## 实战：从零创建项目
\`\`\`bash
# 1. 创建项目目录
mkdir my-python-project && cd my-python-project

# 2. 创建虚拟环境
python -m venv venv

# 3. 激活环境
source venv/bin/activate

# 4. 安装依赖
pip install requests flask
pip freeze > requirements.txt

# 5. 创建项目结构
mkdir src tests
touch src/__init__.py src/main.py
touch tests/__init__.py

# 6. 编写代码
# src/main.py
\`\`\`python
def hello(name: str) -> str:
    return f"Hello, {name}!"

if __name__ == "__main__":
    print(hello("World"))
\`\`\`

# 7. 运行
python src/main.py
\`\`\`

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| pip 安装速度慢 | 使用国内镜像：pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple |
| 环境激活失败 | 检查脚本路径，Windows 可能需要 Set-ExecutionPolicy |
| 多个 Python 版本 | 使用 pyenv 管理 |
| conda 环境冲突 | 使用 conda env remove -n name 删除 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 14,
                tagIds: [167, 183, 165],
                createdAt: Date.now() - 28 * 86400000,
                updatedAt: Date.now() - 28 * 86400000
            },
            {
                id: 1282,
                title: 'Java 开发环境配置：JDK、Maven、Gradle 全流程',
                summary: 'JDK 安装、环境变量、构建工具、IDE 配置，完整 Java 开发环境搭建。',
                content: `# Java 开发环境配置

## JDK 安装

### 选择 JDK 发行版
| 发行版 | 特点 | 下载 |
|--------|------|------|
| Oracle JDK | 官方版本 | oracle.com/java |
| OpenJDK | 开源免费 | openjdk.org |
| Temurin (Eclipse) | 推荐开发 | adoptium.net |
| Amazon Corretto | AWS 版本 | corretto.github.io |
| Azul Zulu | 多平台 | azul.com |

### 安装 JDK 17（LTS 推荐）
\`\`\`bash
# Windows：下载 .msi 安装包，默认路径安装

# macOS
brew install --cask temurin17

# Linux
# Ubuntu
sudo apt install openjdk-17-jdk

# CentOS
sudo yum install java-17-openjdk

# 验证
java -version
# openjdk version "17.0.x" ...
javac -version
\`\`\`

## 环境变量配置

### Windows
\`\`\`
JAVA_HOME = C:\\Program Files\\Java\\jdk-17
Path 添加 %JAVA_HOME%\\bin
\`\`\`

### macOS / Linux
\`\`\`bash
# 添加到 ~/.zshrc 或 ~/.bashrc
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
export PATH=$JAVA_HOME/bin:$PATH
export CLASSPATH=.:$JAVA_HOME/lib

# 立即生效
source ~/.zshrc

# 验证
echo $JAVA_HOME
java -version
\`\`\`

## 构建工具配置

### Maven 配置
\`\`\`bash
# 下载 Maven
curl -LO https://dlcdn.apache.org/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.tar.gz
tar -xzf apache-maven-3.9.6-bin.tar.gz

# 配置环境变量
export MAVEN_HOME=/path/to/apache-maven-3.9.6
export PATH=$MAVEN_HOME/bin:$PATH

# 验证
mvn --version

# 配置国内镜像（~/.m2/settings.xml）
\`\`\`xml
<settings>
  <mirrors>
    <mirror>
      <id>aliyun</id>
      <mirrorOf>central</mirrorOf>
      <url>https://maven.aliyun.com/repository/central</url>
    </mirror>
  </mirrors>
</settings>
\`\`\`

### Gradle 配置
\`\`\`bash
# 安装
brew install gradle
# 或使用 Gradle Wrapper（推荐）
gradle wrapper

# 生成 gradlew 脚本
./gradlew build
./gradlew run
\`\`\`

## IDE 配置

### IntelliJ IDEA
1. 下载：jetbrains.com/idea
2. 安装后配置 JDK：File → Project Structure → SDKs
3. 配置 Maven：Settings → Build Tools → Maven
4. 常用插件：Lombok、Key Promoter X、Rainbow Brackets

### VS Code + Java 插件
\`\`\`json
// settings.json
{
    "java.configuration.runtimes": [
        {
            "name": "JavaSE-17",
            "path": "/usr/lib/jvm/java-17-openjdk",
            "default": true
        }
    ]
}
\`\`\`

## 实战：创建第一个项目

### Maven 项目
\`\`\`bash
# 生成项目
mvn archetype:generate \\
    -DgroupId=com.example \\
    -DartifactId=hello-world \\
    -Dversion=1.0.0 \\
    -Dpackage=com.example.hello

cd hello-world
mvn compile
mvn package
java -jar target/hello-world-1.0.0.jar
\`\`\`

### 代码示例
\`\`\`java
package com.example.hello;

public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
        
        // Java 17 新特性：Switch 表达式
        String day = "MONDAY";
        String result = switch (day) {
            case "MONDAY", "FRIDAY" -> "busy";
            case "SUNDAY" -> "rest";
            default -> "normal";
        };
        System.out.println(result);
    }
}
\`\`\`

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| JAVA_HOME 未设置 | 配置环境变量指向 JDK 根目录 |
| Maven 下载慢 | 配置阿里云/华为云镜像 |
| 版本冲突 | 使用 SDKMAN 管理多版本 |
| IDEA 找不到 JDK | 在 Project Structure 中手动添加 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 15,
                tagIds: [168, 179, 165],
                createdAt: Date.now() - 27 * 86400000,
                updatedAt: Date.now() - 27 * 86400000
            },
            {
                id: 1283,
                title: 'Node.js 前端环境配置与包管理器使用',
                summary: 'Node.js 安装、npm/yarn/pnpm 对比、前端项目初始化、开发调试配置。',
                content: `# Node.js 前端环境配置

## Node.js 安装

### 版本管理器 nvm（推荐）
\`\`\`bash
# 安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# 配置环境变量（添加到 ~/.zshrc）
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"

# 常用命令
nvm install 20        # 安装 Node.js 20
nvm install 18        # 安装 Node.js 18
nvm use 20            # 切换版本
nvm alias default 20  # 设置默认版本
nvm ls                # 查看已安装版本
\`\`\`

### 直接安装
\`\`\`bash
# macOS
brew install node

# Windows：nodejs.org 下载 LTS 版本

# Ubuntu
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install nodejs

# 验证
node --version   # v20.x.x
npm --version    # 10.x.x
\`\`\`

## 包管理器对比

| 特性 | npm | yarn | pnpm |
|------|-----|------|------|
| 安装速度 | 慢 | 快 | 最快 |
| 磁盘占用 | 高 | 高 | 低（硬链接） |
| Monorepo | workspaces | workspaces | workspaces |
| 自动 peer 依赖 | ❌ | ❌ | ✅ |
| 锁文件 | package-lock.json | yarn.lock | pnpm-lock.yaml |

### npm 使用
\`\`\`bash
# 初始化项目
npm init -y

# 安装依赖
npm install              # 安装所有依赖
npm install vue react    # 安装运行时依赖
npm install -D typescript # 安装开发依赖
npm install -g vite      # 全局安装

# 其他命令
npm update               # 更新所有包
npm outdated             # 查看过期包
npm run dev              # 运行脚本
npm publish              # 发布到 npm
\`\`\`

### pnpm 使用（推荐）
\`\`\`bash
# 全局安装
npm install -g pnpm

# 常用命令
pnpm install
pnpm add vue
pnpm add -D vite
pnpm run dev

# Monorepo
pnpm workspace init
pnpm add -w typescript  # 根目录安装
\`\`\`

## 前端项目初始化

### Vite 创建项目
\`\`\`bash
# 创建 Vue 项目
pnpm create vite my-vue-app --template vue
# 创建 React 项目
pnpm create vite my-react-app --template react-ts
# 创建 Svelte 项目
pnpm create vite my-svelte-app --template svelte

cd my-vue-app
pnpm install
pnpm dev          # 启动开发服务器
pnpm build        # 构建生产版本
pnpm preview      # 预览生产版本
\`\`\`

### Next.js 创建项目
\`\`\`bash
npx create-next-app@latest my-app \\
    --typescript \\
    --tailwind \\
    --app \\
    --src-dir

cd my-app
npm run dev
\`\`\`

## 配置国内镜像
\`\`\`bash
# npm 镜像
npm config set registry https://registry.npmmirror.com

# pnpm 镜像
pnpm config set registry https://registry.npmmirror.com

# yarn 镜像
yarn config set registry https://registry.npmmirror.com

# 验证
npm config get registry
\`\`\`

## 开发环境配置

### ESLint + Prettier
\`\`\`bash
pnpm add -D eslint prettier
pnpm eslint --init
\`\`\`json
// .eslintrc.json
{
    "extends": ["eslint:recommended", "plugin:vue/vue3-recommended"],
    "rules": {
        "no-unused-vars": "warn"
    }
}
\`\`\`
\`\`\`json
// .prettierrc
{
    "semi": false,
    "singleQuote": true,
    "tabWidth": 2
}
\`\`\`

### Git hooks（Husky）
\`\`\`bash
pnpm add -D husky lint-staged
npx husky init
echo "npx lint-staged" > .husky/pre-commit
\`\`\`json
// package.json
{
    "lint-staged": {
        "*.{js,ts,vue}": ["eslint --fix", "prettier --write"]
    }
}
\`\`\`

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| npm install 卡死 | 切换到国内镜像 |
| node-sass 编译失败 | 用 sass 替代 |
| 端口被占用 | 修改 vite.config.js 的 server.port |
| 依赖版本冲突 | 删除 node_modules 和 lock 文件重装 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 16,
                tagIds: [169, 170, 180],
                createdAt: Date.now() - 25 * 86400000,
                updatedAt: Date.now() - 25 * 86400000
            },
            {
                id: 1284,
                title: 'C/C++ 开发环境配置：编译器、调试器、IDE',
                summary: 'GCC/Clang 安装、CMake 配置、调试技巧，C/C++ 多平台开发环境搭建。',
                content: `# C/C++ 开发环境配置

## 编译器选择

| 编译器 | 平台 | 特点 |
|--------|------|------|
| GCC | Linux/macOS | 开源、广泛使用 |
| Clang | 全平台 | 错误提示友好 |
| MSVC | Windows | 微软官方 |
| MinGW | Windows | GCC 的 Windows 版 |

## 安装编译器

### Linux
\`\`\`bash
# Ubuntu/Debian
sudo apt update
sudo apt install -y build-essential
# build-essential 包含 gcc、g++、make、libc

# 验证
gcc --version
g++ --version
make --version

# 安装 Clang
sudo apt install -y clang lldb
\`\`\`

### macOS
\`\`\`bash
# 安装 Xcode Command Line Tools
xcode-select --install

# 或用 Homebrew
brew install gcc
brew install cmake

# 验证
gcc --version
clang --version
\`\`\`

### Windows
\`\`\`
方案1：安装 MinGW-w64
1. 下载 winlibs.com/mingw/releases
2. 解压到 C:\\mingw64
3. 添加 C:\\mingw64\\bin 到 PATH

方案2：安装 MSYS2
1. 下载 msys2.org
2. pacman -S mingw-w64-x86_64-gcc mingw-w64-x86_64-cmake

方案3：Visual Studio
1. 下载 visualstudio.microsoft.com
2. 安装时勾选 "使用 C++ 的桌面开发"
\`\`\`

## 构建系统

### CMake（推荐）
\`\`\`bash
# 安装 CMake
# Linux
sudo apt install cmake
# macOS
brew install cmake
# Windows：下载 cmake.org

# 基本使用
mkdir build && cd build
cmake ..                    # 配置
cmake --build .             # 编译
cmake --install .          # 安装
ctest                      # 运行测试
\`\`\`

### CMakeLists.txt 示例
\`\`\`cmake
cmake_minimum_required(VERSION 3.16)
project(MyProject VERSION 1.0.0)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 添加可执行文件
add_executable(main src/main.cpp)

# 添加库
add_library(mylib src/mylib.cpp)
target_include_directories(mylib PUBLIC include/)

# 链接库
target_link_libraries(main PRIVATE mylib)

# 测试
enable_testing()
add_subdirectory(tests)
\`\`\`

### Make 基础
\`\`\`makefile
# Makefile 示例
CC = gcc
CFLAGS = -Wall -Wextra -O2
SRCDIR = src
BUILDDIR = build
TARGET = main

SOURCES = $(wildcard $(SRCDIR)/*.c)
OBJECTS = $(patsubst $(SRCDIR)/%.c,$(BUILDDIR)/%.o,$(SOURCES))

all: $(TARGET)

$(TARGET): $(OBJECTS)
	$(CC) $(CFLAGS) -o $@ $^

$(BUILDDIR)/%.o: $(SRCDIR)/%.c
	$(CC) $(CFLAGS) -c -o $@ $<

clean:
	rm -rf $(BUILDDIR) $(TARGET)

.PHONY: all clean
\`\`\`

## 调试器

### GDB 使用
\`\`\`bash
# 编译时加调试信息
gcc -g -o main main.c

# 启动 GDB
gdb ./main

# 常用命令
break main          # 在 main 设置断点
run                 # 运行程序
next                # 单步执行（不进入函数）
step                # 单步执行（进入函数）
print variable      # 打印变量值
backtrace           # 查看调用栈
frame 0             # 切换栈帧
quit                # 退出 GDB
\`\`\`

### GDB 图形界面
- DDD（Data Display Debugger）
- VS Code CodeLLDB 插件
- CLion 内置调试器

## IDE 配置

### VS Code
1. 安装 C/C++ 插件（Microsoft）
2. 安装 CMake Tools 插件
3. 配置 c_cpp_properties.json：
\`\`\`json
{
    "configurations": [{
        "name": "Linux",
        "includePath": ["\${workspaceFolder}/**"],
        "compilerPath": "/usr/bin/g++",
        "cStandard": "c17",
        "cppStandard": "c++17",
        "intelliSenseMode": "linux-gcc-x64"
    }]
}
\`\`\`

### CLion（推荐）
1. 下载 jetbrains.com/clion
2. 打开项目，CMake 自动配置
3. 点击绿色三角编译运行
4. 内置调试器，断点、变量查看一应俱全

## 实战项目结构
\`\`\`
my-project/
├── CMakeLists.txt
├── include/
│   └── mylib.h
├── src/
│   ├── main.cpp
│   └── mylib.cpp
├── tests/
│   ├── test_main.cpp
│   └── CMakeLists.txt
└── README.md
\`\`\`

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| 编译找不到头文件 | 检查 include 路径 |
| undefined reference | 检查是否链接了对应库 |
| C++11 特性不可用 | 添加 -std=c++11 编译选项 |
| Windows 中文乱码 | 代码文件保存为 UTF-8 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 13,
                tagIds: [171, 166, 165],
                createdAt: Date.now() - 24 * 86400000,
                updatedAt: Date.now() - 24 * 86400000
            },
            {
                id: 1285,
                title: 'MySQL 数据库环境配置与初始化',
                summary: 'MySQL 8.0 安装、配置文件、用户权限、字符集、常见问题处理。',
                content: `# MySQL 数据库环境配置

## 安装 MySQL 8.0

### Linux 安装
\`\`\`bash
# Ubuntu/Debian
sudo apt update
sudo apt install -y mysql-server

# 启动服务
sudo systemctl start mysql
sudo systemctl enable mysql

# 查看状态
sudo systemctl status mysql

# CentOS/RHEL
sudo yum install -y mysql-server
sudo systemctl start mysqld
\`\`\`

### macOS 安装
\`\`\`bash
# 使用 Homebrew
brew install mysql@8.0
brew services start mysql

# 或下载 dmg 安装包
# dev.mysql.com/downloads/mysql
\`\`\`

### Windows 安装
\`\`\`
1. 下载 MySQL Installer（dev.mysql.com）
2. 选择 "Server only" 或 "Developer Default"
3. 配置类型：Developer
4. 设置 root 密码（记住它！）
5. 端口默认 3306
6. 完成安装
\`\`\`

## 配置文件

### 查找配置文件
\`\`\`bash
# 查找 my.cnf / my.ini
mysql --help | grep my.cnf
# Linux: /etc/mysql/my.cnf
# macOS: /etc/my.cnf
# Windows: C:\\ProgramData\\MySQL\\MySQL Server 8.0\\my.ini
\`\`\`

### 推荐配置（my.cnf）
\`\`\`ini
[mysqld]
# 数据目录
datadir=/var/lib/mysql

# 端口
port=3306

# 字符集（必须 utf8mb4）
character-set-server=utf8mb4
collation-server=utf8mb4_unicode_ci

# 最大连接数
max_connections=500

# InnoDB 缓冲池（建议物理内存的 70%）
innodb_buffer_pool_size=1G

# 日志
log-error=/var/log/mysql/error.log
general_log=OFF
slow_query_log=ON
long_query_time=2

# 时区
default-time-zone='+08:00'

# 密码策略
validate_password.policy=LOW
validate_password.length=6

[client]
default-character-set=utf8mb4

[mysql]
default-character-set=utf8mb4
\`\`\`

## 初始化安全设置

### 修改 root 密码
\`\`\`sql
-- 登录
mysql -u root -p

-- 修改密码
ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_password';

-- 创建远程 root
CREATE USER 'root'@'%' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON *.* TO 'root'@'%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
\`\`\`

### 创建普通用户
\`\`\`sql
-- 创建用户
CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'StrongPass123!';

-- 授权
GRANT SELECT, INSERT, UPDATE, DELETE ON app_db.* TO 'app_user'@'localhost';
GRANT CREATE, ALTER, DROP ON app_db.* TO 'app_user'@'localhost';
FLUSH PRIVILEGES;

-- 查看权限
SHOW GRANTS FOR 'app_user'@'localhost';

-- 撤销权限
REVOKE ALL PRIVILEGES ON app_db.* FROM 'app_user'@'localhost';
\`\`\`

## 数据库基础操作

### 创建数据库和表
\`\`\`sql
-- 创建数据库
CREATE DATABASE my_db
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE my_db;

-- 创建表
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
\`\`\`

### 常用工具命令
\`\`\`bash
# 备份数据库
mysqldump -u root -p my_db > backup.sql

# 恢复数据库
mysql -u root -p my_db < backup.sql

# 导入 CSV
LOAD DATA INFILE 'data.csv' INTO TABLE users
FIELDS TERMINATED BY ',' LINES TERMINATED BY '\\n'
IGNORE 1 LINES;

# 查看表大小
SELECT
    TABLE_NAME,
    ROUND(DATA_LENGTH/1024/1024, 2) AS data_mb
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'my_db';
\`\`\`

## 客户端工具
| 工具 | 类型 | 说明 |
|------|------|------|
| MySQL Workbench | GUI | 官方工具 |
| Navicat | GUI | 商业工具，功能强大 |
| DBeaver | GUI | 免费开源，支持多种数据库 |
| HeidiSQL | GUI | 免费轻量 |
| mysql CLI | 命令行 | 内置 |

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| 远程连接失败 | 检查 bind-address、防火墙、用户 host |
| 中文乱码 | 设置 character-set=utf8mb4 |
| 忘记 root 密码 | 用 skip-grant-tables 模式重启 |
| 连接超时 | 检查 max_connections、wait_timeout |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 17,
                tagIds: [172, 173, 165],
                createdAt: Date.now() - 23 * 86400000,
                updatedAt: Date.now() - 23 * 86400000
            },
            {
                id: 1286,
                title: 'MongoDB + Redis 环境配置与使用',
                summary: 'MongoDB 文档数据库和 Redis 缓存服务的安装、配置与基础使用。',
                content: `# MongoDB + Redis 环境配置

## MongoDB 配置

### 安装 MongoDB 7.0

#### Linux
\`\`\`bash
# Ubuntu
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \\
    sudo gpg --dearmor -o /usr/share/keyrings/mongodb-server-7.0.gpg

echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] \\
    http://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \\
    sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

sudo apt update
sudo apt install -y mongodb-org

sudo systemctl start mongod
sudo systemctl enable mongod
\`\`\`

#### macOS
\`\`\`bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
\`\`\`

#### Windows
\`\`\`
1. 下载 MongoDB Installer：mongodb.com/try/download/community
2. 选择 "Complete" 安装
3. 配置为 Windows 服务
4. 安装 MongoDB Compass（GUI 工具）
\`\`\`

### MongoDB 配置文件
\`\`\`yaml
# /etc/mongod.conf
systemLog:
  destination: file
  path: /var/log/mongodb/mongod.log
  logAppend: true

storage:
  dbPath: /var/lib/mongodb
  journal:
    enabled: true

net:
  port: 27017
  bindIp: 127.0.0.1  # 0.0.0.0 允许远程

security:
  authorization: enabled  # 开启认证
\`\`\`

### MongoDB 基础操作
\`\`\`javascript
// 连接
mongosh

// 创建数据库
use my_db

// 插入文档
db.users.insertOne({
    name: "张三",
    email: "zhangsan@example.com",
    age: 25,
    tags: ["developer", "python"],
    createdAt: new Date()
})

// 查询
db.users.find()
db.users.find({ age: { $gt: 20 } })
db.users.findOne({ name: "张三" })

// 更新
db.users.updateOne(
    { name: "张三" },
    { $set: { age: 26 } }
)

// 删除
db.users.deleteOne({ name: "张三" })

// 聚合管道
db.users.aggregate([
    { $match: { age: { $gt: 20 } } },
    { $group: { _id: "$tags", count: { $sum: 1 } } },
    { $sort: { count: -1 } }
])
\`\`\`

### 创建用户和权限
\`\`\`javascript
// 切换到 admin 数据库
use admin

// 创建管理员
db.createUser({
    user: "admin",
    pwd: "Admin123!",
    roles: [{ role: "root", db: "admin" }]
})

// 创建应用用户
db.createUser({
    user: "app_user",
    pwd: "App123!",
    roles: [
        { role: "readWrite", db: "my_db" },
        { role: "read", db: "my_db" }
    ]
})
\`\`\`

## Redis 配置

### 安装 Redis 7
\`\`\`bash
# Linux
sudo apt install -y redis-server

# macOS
brew install redis
brew services start redis

# Windows：使用 Memurai 或 WSL2
# 或下载 Redis for Windows（非官方）

# 验证
redis-cli ping
# 返回 PONG
\`\`\`

### Redis 配置文件
\`\`\`conf
# redis.conf
# 绑定地址
bind 127.0.0.1

# 端口
port 6379

# 密码
requirepass your_redis_password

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

# 内存管理
maxmemory 256mb
maxmemory-policy allkeys-lru

# 日志
loglevel notice
logfile /var/log/redis/redis.log

# 禁用危险命令
rename-command FLUSHALL ""
rename-command CONFIG "CONFIG_a1b2c3"
\`\`\`

### Redis 基础操作
\`\`\`bash
# 连接
redis-cli -a your_password

# 字符串操作
SET name "张三"
GET name
SETNX counter 0           # 不存在才设置
INCR counter              # 自增
EXPIRE name 3600          # 设置过期时间

# Hash 操作
HSET user:1 name "张三" age 25 email "test@test.com"
HGET user:1 name
HGETALL user:1
HKEYS user:1

# List 操作
LPUSH queue task1 task2
RPUSH queue task3
LRANGE queue 0 -1

# Set 操作
SADD tags python java go
SMEMBERS tags
SISMEMBER tags python

# Sorted Set
ZADD ranking 100 "张三" 95 "李四"
ZRANGE ranking 0 -1 WITHSCORES
ZREVRANGE ranking 0 9

# Key 管理
KEYS *                    # 列出所有键（生产禁用）
SCAN 0                    # 游标遍历（推荐）
EXISTS name
DEL name
TTL name                  # 查看剩余过期时间
TYPE name
\`\`\`

### 常用 Redis 场景
| 场景 | 数据结构 | 说明 |
|------|----------|------|
| 缓存 | String / Hash | 设置过期时间 |
| 计数器 | String (INCR) | 原子操作 |
| 排行榜 | Sorted Set | 游戏、比赛 |
| 消息队列 | List | LPUSH + BRPOP |
| 会话存储 | Hash | 用户登录状态 |
| 限流 | String + EXPIRE | 滑动窗口 |
| 布隆过滤器 | Bloom Filter | 存在性判断 |

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| MongoDB 启动失败 | 检查数据目录权限 |
| Redis 内存暴涨 | 设置 maxmemory 和淘汰策略 |
| 连接超时 | 检查 bind 地址和防火墙 |
| 持久化丢失 | 开启 AOF + everysec 策略 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 17,
                tagIds: [174, 175, 165],
                createdAt: Date.now() - 22 * 86400000,
                updatedAt: Date.now() - 22 * 86400000
            },
            {
                id: 1287,
                title: 'Linux 服务器基础环境配置',
                summary: 'Linux 系统初始化、用户管理、SSH、软件源、防火墙、定时任务配置。',
                content: `# Linux 服务器基础环境配置

## 系统初始化

### 首次登录后必做
\`\`\`bash
# 1. 更新系统
sudo apt update && sudo apt upgrade -y

# 2. 设置时区
timedatectl set-timezone Asia/Shanghai

# 3. 设置主机名
hostnamectl set-hostname my-server

# 4. 配置 hosts
echo "127.0.0.1 my-server" | sudo tee -a /etc/hosts

# 5. 创建普通用户
sudo useradd -m -s /bin/bash devuser
sudo passwd devuser
sudo usermod -aG sudo devuser
\`\`\`

### 软件源配置（国内加速）
\`\`\`bash
# Ubuntu 清华源
sudo cp /etc/apt/sources.list /etc/apt/sources.list.bak
sudo sed -i 's|archive.ubuntu.com|mirrors.tuna.tsinghua.edu.cn|g' /etc/apt/sources.list
sudo apt update

# CentOS 阿里源
sudo yum install -y epel-release
sudo yum install -y https://mirrors.aliyun.com/repo/epel-release-latest-8.noarch.rpm
\`\`\`

## SSH 配置

### 密钥登录
\`\`\`bash
# 本地生成密钥
ssh-keygen -t ed25519 -C "mykey"

# 上传公钥到服务器
ssh-copy-id -i ~/.ssh/id_ed25519.pub user@server-ip

# 服务器端配置
sudo mkdir -p /root/.ssh
sudo chmod 700 /root/.ssh
sudo vim /etc/ssh/sshd_config
# PubkeyAuthentication yes
# PasswordAuthentication no  # 禁用密码登录
# Port 2222                     # 修改端口

# 重启 SSH
sudo systemctl restart sshd
\`\`\`

### SSH 安全加固
\`\`\`bash
# /etc/ssh/sshd_config
Port 2222
PermitRootLogin no
PasswordAuthentication no
MaxAuthTries 3
ClientAliveInterval 300
ClientAliveCountMax 2
AllowUsers devuser deploy

# 配置后测试新连接，确认成功再关闭旧连接！
\`\`\`

## 防火墙配置

### UFW（Ubuntu）
\`\`\`bash
sudo ufw enable
sudo ufw default deny incoming
sudo ufw default allow outgoing

# 允许 SSH
sudo ufw allow 2222/tcp
# 允许 HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
# 允许特定 IP
sudo ufw allow from 192.168.1.0/24

# 查看规则
sudo ufw status verbose
\`\`\`

### firewalld（CentOS）
\`\`\`bash
sudo systemctl start firewalld
sudo firewall-cmd --permanent --add-port=80/tcp
sudo firewall-cmd --permanent --add-port=443/tcp
sudo firewall-cmd --reload
sudo firewall-cmd --list-all
\`\`\`

## 软件包管理

### apt 常用命令
\`\`\`bash
sudo apt update              # 刷新包列表
sudo apt upgrade             # 升级所有包
sudo apt install package     # 安装包
sudo apt remove package      # 卸载包
sudo apt purge package       # 彻底删除（含配置）
sudo apt autoremove          # 清理无用依赖
sudo apt search keyword      # 搜索包
sudo apt show package        # 查看包信息
\`\`\`

### rpm/yum/dnf
\`\`\`bash
# CentOS
sudo yum install package
sudo yum remove package
sudo yum update

# Fedora
sudo dnf install package
sudo dnf search keyword
\`\`\`

## 定时任务

### crontab 配置
\`\`\`bash
# 编辑定时任务
crontab -e

# 格式：分 时 日 月 周 命令
# 示例
0 0 * * * /backup.sh          # 每天凌晨备份
*/5 * * * * /health-check.sh   # 每5分钟检查
0 9 * * 1 /weekly-report.sh    # 每周一早上9点

# 查看当前 cron
crontab -l

# 删除 cron
crontab -r
\`\`\`

### systemd timer（推荐）
\`\`\`bash
# 创建 timer 文件 /etc/systemd/system/myjob.timer
[Unit]
Description=Run my job daily

[Timer]
OnCalendar=daily
Persistent=true

[Install]
WantedBy=timers.target

# 创建 service 文件 /etc/systemd/system/myjob.service
[Unit]
Description=My Job

[Service]
ExecStart=/path/to/script.sh
\`\`\`

## 系统监控
\`\`\`bash
# 实时查看进程
top
htop  # 更友好的 top

# 内存使用
free -h

# 磁盘空间
df -h
du -sh /var/log/*

# CPU 信息
lscpu

# 网络状态
ss -tlnp       # 监听端口
netstat -tlnp  # 传统命令
\`\`\`

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| SSH 连不上 | 检查端口、防火墙、密钥权限 |
| apt 速度慢 | 换国内源 |
| 磁盘满 | du 查找大文件，清理日志 |
| 内存不足 | free -m 查看，kill 无用进程 |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 18,
                tagIds: [176, 165, 166],
                createdAt: Date.now() - 20 * 86400000,
                updatedAt: Date.now() - 20 * 86400000
            },
            {
                id: 1288,
                title: 'Git 版本控制工具安装与配置',
                summary: 'Git 安装、配置、SSH 密钥、GitHub/GitLab 连接、常用工作流。',
                content: `# Git 版本控制配置

## 安装 Git

### 各平台安装
\`\`\`bash
# Linux
sudo apt install git     # Ubuntu
sudo yum install git    # CentOS

# macOS
xcode-select --install  # 或 brew install git

# Windows
# 下载 git-scm.com，安装时保持默认选项

# 验证
git --version
\`\`\`

## 初始配置

### 用户名和邮箱
\`\`\`bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# 查看配置
git config --list
\`\`\`

### 其他配置
\`\`\`bash
# 默认编辑器
git config --global core.editor "vim"  # 或 "code --wait"

# 默认分支
git config --global init.defaultBranch main

# 换行符处理（Windows）
git config --global core.autocrlf true

# 颜色显示
git config --global color.ui auto

# 别名
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.lg "log --oneline --graph --all"
\`\`\`

## SSH 密钥配置

### 生成 SSH 密钥
\`\`\`bash
# 生成 ed25519 密钥（推荐）
ssh-keygen -t ed25519 -C "your@email.com"

# 或 RSA
ssh-keygen -t rsa -b 4096 -C "your@email.com"

# 查看公钥
cat ~/.ssh/id_ed25519.pub
\`\`\`

### 配置 GitHub/GitLab
1. 复制公钥内容
2. GitHub → Settings → SSH and GPG keys → New SSH key
3. GitLab → Preferences → SSH Keys
4. 粘贴公钥，添加

### 测试连接
\`\`\`bash
ssh -T git@github.com
# Hi username! You've successfully authenticated...
\`\`\`

## 基础工作流

### 初始化仓库
\`\`\`bash
# 创建新仓库
git init
git add .
git commit -m "Initial commit"

# 关联远程
git remote add origin git@github.com:user/repo.git
git push -u origin main
\`\`\`

### 日常提交流程
\`\`\`bash
# 查看状态
git status

# 添加修改
git add file1 file2
git add .          # 添加所有
git add -p         # 交互式添加

# 提交
git commit -m "feat: add new feature"
git commit -am "fix: quick fix"  # 跳过 add（仅限已追踪文件）

# 推送
git push origin main
\`\`\`

### 分支管理
\`\`\`bash
# 查看分支
git branch              # 本地分支
git branch -a           # 所有分支
git branch -r           # 远程分支

# 创建分支
git branch feature/login
git checkout -b feature/login  # 创建并切换

# 合并分支
git checkout main
git merge feature/login
git branch -d feature/login    # 删除已合并分支

# 删除远程分支
git push origin --delete feature/login
\`\`\`

### 撤销操作
\`\`\`bash
# 撤销 git add
git reset HEAD file

# 撤销 git commit（保留修改）
git reset --soft HEAD^

# 撤销 git commit（丢弃修改）
git reset --hard HEAD^

# 撤销 git push
git revert <commit-hash>

# 查看操作记录
git reflog
\`\`\`

## .gitignore 配置
\`\`\`gitignore
# 依赖
node_modules/
__pycache__/
vendor/

# 编译产物
*.exe
*.dll
*.so
*.class

# IDE
.idea/
.vscode/
*.swp

# 系统
.DS_Store
Thumbs.db

# 环境
.env
.env.local
.venv/

# 日志
*.log
npm-debug.log*
\`\`\`

## Git GUI 工具
| 工具 | 平台 | 特点 |
|------|------|------|
| GitKraken | 全平台 | 界面漂亮 |
| SourceTree | 全平台 | 免费 |
| Git GUI | 全平台 | 官方工具 |
| VS Code Git | 全平台 | 内置，够用 |
| TortoiseGit | Windows | 右键操作 |

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| push 被拒 | 先 git pull --rebase，再 push |
| 合并冲突 | 手动解决后 git add + commit |
| SSH 权限 | 检查 ~/.ssh 权限：chmod 700 |
| 大文件提交 | 使用 Git LFS |`,
                difficulty: 1,
                status: 'PUBLISHED',
                categoryId: 13,
                tagIds: [181, 165],
                createdAt: Date.now() - 19 * 86400000,
                updatedAt: Date.now() - 19 * 86400000
            },
            {
                id: 1289,
                title: 'Docker 容器环境配置与使用',
                summary: 'Docker 安装、镜像管理、容器操作、Dockerfile 编写、Compose 编排。',
                content: `# Docker 容器环境配置

## 安装 Docker

### Linux 安装
\`\`\`bash
# Ubuntu
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER   # 当前用户免 sudo
newgrp docker

# 验证
docker --version
docker run hello-world
\`\`\`

### macOS 安装
\`\`\`bash
# 下载 Docker Desktop
# docker.com/products/docker-desktop
# 或用 Homebrew
brew install --cask docker

# 或用 Colima（轻量替代）
brew install colima docker
colima start
\`\`\`

### Windows 安装
\`\`\`
1. 下载 Docker Desktop：docker.com
2. 启用 WSL2
3. 安装时勾选 "Use WSL 2 instead of Hyper-V"
4. 安装完成后重启
\`\`\`

## Docker 基础操作

### 镜像管理
\`\`\`bash
# 搜索镜像
docker search nginx

# 拉取镜像
docker pull nginx:latest
docker pull python:3.12-slim

# 查看本地镜像
docker images

# 删除镜像
docker rmi nginx
docker image prune  # 清理悬空镜像

# 导出/导入
docker save -o nginx.tar nginx:latest
docker load -i nginx.tar
\`\`\`

### 容器操作
\`\`\`bash
# 运行容器
docker run -d --name my-nginx -p 8080:80 nginx
# 参数：-d 后台运行，--name 指定名称，-p 端口映射

# 查看容器
docker ps          # 运行中
docker ps -a       # 所有（包括停止的）

# 停止/启动
docker stop my-nginx
docker start my-nginx

# 进入容器
docker exec -it my-nginx bash

# 查看日志
docker logs -f my-nginx

# 删除容器
docker rm my-nginx
docker rm -f my-nginx  # 强制删除运行中的
\`\`\`

## Dockerfile 编写

### 基础模板
\`\`\`dockerfile
# 基础镜像
FROM python:3.12-slim

# 工作目录
WORKDIR /app

# 复制依赖文件
COPY requirements.txt .

# 安装依赖
RUN pip install --no-cache-dir -r requirements.txt

# 复制源代码
COPY . .

# 暴露端口
EXPOSE 8000

# 环境变量
ENV PYTHONUNBUFFERED=1

# 启动命令
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
\`\`\`

### 多阶段构建（减小体积）
\`\`\`dockerfile
# 构建阶段
FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 运行阶段
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
\`\`\`

### 构建与运行
\`\`\`bash
# 构建镜像
docker build -t my-app:1.0 .

# 运行
docker run -d -p 8080:8000 my-app:1.0

# 查看
docker images
docker ps
\`\`\`

## Docker Compose

### docker-compose.yml 示例
\`\`\`yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "8080:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp
    depends_on:
      - db
      - redis

  db:
    image: postgres:16
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    command: redis-server --requirepass redis_password

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./static:/usr/share/nginx/html

volumes:
  pgdata:
\`\`\`

### Compose 命令
\`\`\`bash
# 启动所有服务
docker compose up -d

# 查看状态
docker compose ps

# 查看日志
docker compose logs -f web

# 进入服务
docker compose exec web bash

# 停止并删除
docker compose down

# 重建
docker compose up -d --build
\`\`\`

## 数据持久化
\`\`\`bash
# Volume（推荐）
docker run -v mydata:/data my-app

# Bind mount
docker run -v /host/path:/container/path my-app

# 查看 volumes
docker volume ls
docker volume inspect mydata
\`\`\`

## 常见问题
| 问题 | 解决方案 |
|------|----------|
| 权限拒绝 | 当前用户加入 docker 组 |
| 镜像拉取慢 | 配置镜像加速器 |
| 端口冲突 | 换端口：-p 8081:80 |
| 容器内时间不对 | 挂载 /etc/localtime |
| 磁盘占满 | docker system prune -a |`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 13,
                tagIds: [182, 165, 166],
                createdAt: Date.now() - 18 * 86400000,
                updatedAt: Date.now() - 18 * 86400000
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
            },
            {
                id: 2104,
                title: 'VLOOKUP 返回错误值或结果错误',
                errorMessage: 'VLOOKUP 查找返回 #N/A 或数值不正确',
                solution: '检查数据类型、查找区域首列、精确匹配设 FALSE。改用 INDEX+MATCH 组合。',
                severity: 'HIGH',
                noteId: 1112,
                createdAt: Date.now() - 10 * 86400000,
                updatedAt: Date.now() - 10 * 86400000
            },
            {
                id: 2105,
                title: '数据透视表无法刷新数据',
                errorMessage: '右键刷新按钮灰色或刷新后数据未更新',
                solution: '检查数据源区域完整性；修改数据源重新选择区域。',
                severity: 'MEDIUM',
                noteId: 1110,
                createdAt: Date.now() - 9 * 86400000,
                updatedAt: Date.now() - 9 * 86400000
            },
            {
                id: 2106,
                title: '数组公式按 Enter 未生效',
                errorMessage: '输入数组公式后结果不正确或报错',
                solution: '数组公式必须用 Ctrl+Shift+Enter 三键组合确认。',
                severity: 'HIGH',
                noteId: 1115,
                createdAt: Date.now() - 8 * 86400000,
                updatedAt: Date.now() - 8 * 86400000
            },
            {
                id: 2107,
                title: '宏安全设置导致无法运行',
                errorMessage: '点击运行宏提示「宏已被禁用」',
                solution: '文件→选项→安全→宏安全级别设为「中」或「低」。',
                severity: 'MEDIUM',
                noteId: 1113,
                createdAt: Date.now() - 7 * 86400000,
                updatedAt: Date.now() - 7 * 86400000
            },
            {
                id: 2108,
                title: '邮件合并记录错位或格式错乱',
                errorMessage: '合并后的文档数据对应不上或格式丢失',
                solution: '确保数据源第一行是唯一表头；建议 .xlsx 格式。',
                severity: 'MEDIUM',
                noteId: 1109,
                createdAt: Date.now() - 6 * 86400000,
                updatedAt: Date.now() - 6 * 86400000
            },
            {
                id: 2201,
                title: '弱密码导致账号被盗',
                errorMessage: '使用生日、手机号等弱密码，或所有网站使用相同密码',
                solution: '使用 12 位以上强密码；不同网站不同密码；使用密码管理器；开启 2FA。',
                severity: 'HIGH',
                noteId: 1205,
                createdAt: Date.now() - 20 * 86400000,
                updatedAt: Date.now() - 20 * 86400000
            },
            {
                id: 2202,
                title: '点击钓鱼链接导致信息泄露',
                errorMessage: '收到伪装成银行/电商的邮件/短信，点击后输入账号密码',
                solution: '检查发件人域名；悬停检查真实 URL；官方渠道核实。',
                severity: 'HIGH',
                noteId: 1203,
                createdAt: Date.now() - 18 * 86400000,
                updatedAt: Date.now() - 18 * 86400000
            },
            {
                id: 2203,
                title: '公共 WiFi 下操作网银导致被盗',
                errorMessage: '在公共 WiFi 下登录网银，被中间人攻击截获凭证',
                solution: '使用 4G/5G 流量；必须用 WiFi 时通过 VPN 加密；确认 HTTPS。',
                severity: 'HIGH',
                noteId: 1207,
                createdAt: Date.now() - 15 * 86400000,
                updatedAt: Date.now() - 15 * 86400000
            },
            {
                id: 2204,
                title: '勒索软件加密文件无法恢复',
                errorMessage: '电脑感染勒索软件，文件被加密并要求支付赎金',
                solution: '不要支付赎金；使用离线备份恢复；立即断网防止扩散。',
                severity: 'CRITICAL',
                noteId: 1204,
                createdAt: Date.now() - 12 * 86400000,
                updatedAt: Date.now() - 12 * 86400000
            },
            {
                id: 2205,
                title: '未开启双因素认证导致账号被盗',
                errorMessage: '账号仅靠密码保护，密码泄露即全部沦陷',
                solution: '邮箱/社交/金融/GitHub 立即开启 2FA。',
                severity: 'MEDIUM',
                noteId: 1205,
                createdAt: Date.now() - 10 * 86400000,
                updatedAt: Date.now() - 10 * 86400000
            },
            {
                id: 2104,
                title: 'Windows 环境变量不生效',
                errorMessage: '安装 Git/Python 后命令行提示"不是内部或外部命令"',
                solution: '将安装目录的 bin 路径添加到系统 PATH 环境变量，重启终端。',
                severity: 'HIGH',
                noteId: 1249,
                createdAt: Date.now() - 2 * 86400000,
                updatedAt: Date.now() - 2 * 86400000
            },
            {
                id: 2105,
                title: 'pip 安装包速度慢',
                errorMessage: 'pip install 下载速度慢或超时',
                solution: '配置国内镜像：pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple',
                severity: 'LOW',
                noteId: 1254,
                createdAt: Date.now() - 2 * 86400000,
                updatedAt: Date.now() - 2 * 86400000
            },
            {
                id: 2106,
                title: 'Docker 容器无法访问外网',
                errorMessage: 'docker run 容器内无法联网',
                solution: '检查 Docker daemon 网络配置，或使用 --network host 模式。',
                severity: 'MEDIUM',
                noteId: 1256,
                createdAt: Date.now() - 1 * 86400000,
                updatedAt: Date.now() - 1 * 86400000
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

    getParentCategories() {
        return this.load().parentCategories || [];
    },

    getSubCategories(parentId) {
        return this.load().categories.filter(c => c.parentId === parentId);
    },

    getTags() {
        return this.load().tags;
    },

    getNotes(categoryId = null, type = null) {
        const data = this.load();
        let notes = data.notes;
        if (categoryId) {
            notes = notes.filter(n => n.categoryId === categoryId);
        }
        if (type) {
            notes = notes.filter(n => (n.type || 'tutorial') === type);
        }
        return notes.sort((a, b) => b.updatedAt - a.updatedAt);
    },

    getPersonalNotes() {
        return this.getNotes(null, 'personal');
    },

    getTutorialNotes() {
        return this.getNotes(null, 'tutorial');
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

    getErrorsByNoteId(noteId) {
        return this.load().errorLogs.filter(e => e.noteId === noteId);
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
            if (!note.type) note.type = 'tutorial';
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
