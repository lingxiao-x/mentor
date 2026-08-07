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
            { id: 7, name: 'WPS Office', color: '#d32f2f' },
            { id: 8, name: '网络安全素质教育', color: '#0ea5e9' }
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
            { id: 38, name: '应急响应' }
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
                categoryId: 8,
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
                categoryId: 8,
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
                categoryId: 7,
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

- 批量生成成绩单、证书、邀请函
- 批量打印工资条、准考证

## 操作步骤

1. 准备 Excel 数据源（第一行表头）
2. 创建主文档，固定内容
3. 邮件 → 选择收件人 → 使用现有列表
4. 插入合并域 → 预览 → 完成并合并`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 7,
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
                categoryId: 7,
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
                categoryId: 7,
                tagIds: [26, 16],
                createdAt: Date.now() - 15 * 86400000,
                updatedAt: Date.now() - 15 * 86400000
            },
            {
                id: 1112,
                title: 'WPS 表格高级函数：VLOOKUP / INDEX+MATCH',
                summary: '掌握查找引用三大神器，让跨表数据匹配轻而易举。',
                content: `# 高级查找函数

## VLOOKUP

\`\`\`
=VLOOKUP(查找值, 查找区域, 返回列号, 精确/模糊)
\`\`\`

## INDEX + MATCH

\`\`\`
=INDEX(返回列, MATCH(查找值, 查找列, 0))
\`\`\`

## 其他查找函数

- INDIRECT：动态引用
- CHOOSE：按索引取值
- SWITCH：多条件映射`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [31, 16],
                createdAt: Date.now() - 14 * 86400000,
                updatedAt: Date.now() - 14 * 86400000
            },
            {
                id: 1113,
                title: 'WPS 宏与 VBA 入门：录制、运行与调试',
                summary: '用宏自动化重复操作，用 VBA 编写自定义函数。',
                content: `# WPS 宏与 VBA

## 显示开发工具

文件 → 选项 → 自定义功能区 → 勾选「开发工具」

## 录制宏

\`\`\`
1. 开发工具 → 录制宏
2. 设置宏名 + 快捷键
3. 执行操作
4. 停止录制
\`\`\`

## VBA 基础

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
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [27],
                createdAt: Date.now() - 13 * 86400000,
                updatedAt: Date.now() - 13 * 86400000
            },
            {
                id: 1114,
                title: 'WPS 云文档协同：多人协作与权限管理',
                summary: 'WPS 云文档支持实时多人协作、评论、版本历史与权限控制。',
                content: `# WPS 云文档协同

## 分享文档

- 链接分享：设置查看/编辑/评论权限
- 指定人员：通过账号邀请

## 协作特色

- 实时看到他人光标位置
- 评论：选中文字 → 添加评论 → @某人
- 版本历史：随时对比恢复

## 权限角色

| 角色 | 权限 |
|------|------|
| 所有者 | 全部权限 |
| 可编辑 | 修改、评论、分享 |
| 仅查看 | 只读 |`,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 7,
                tagIds: [29, 30],
                createdAt: Date.now() - 12 * 86400000,
                updatedAt: Date.now() - 12 * 86400000
            },
            {
                id: 1115,
                title: 'WPS 数组公式与 SUMPRODUCT 高级应用',
                summary: '数组公式批量计算，SUMPRODUCT 多条件统计，突破普通函数局限。',
                content: `# 数组公式与 SUMPRODUCT

## 数组公式

- 用 Ctrl+Shift+Enter 确认
- 可以同时处理一组数据

\`\`\`excel
# 批量求和
{=SUM(A2:A10*B2:B10)}
\`\`\`

## SUMPRODUCT

\`\`\`excel
# 多条件计数
=SUMPRODUCT((条件1)*(条件2))

# 多条件求和
=SUMPRODUCT((条件1)*(条件2)*求和区域)
\`\`\`

## 实战

\`\`\`excel
# 统计华东区销售额>100的订单
=SUMPRODUCT((A2:A100="华东")*(D2:D100>100))
\`\`\``,
                difficulty: 3,
                status: 'PUBLISHED',
                categoryId: 7,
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
                categoryId: 8,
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
                categoryId: 8,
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
                categoryId: 8,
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
                categoryId: 8,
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
                categoryId: 8,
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
                categoryId: 8,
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
                categoryId: 8,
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
                categoryId: 8,
                tagIds: [38, 37],
                createdAt: Date.now() - 23 * 86400000,
                updatedAt: Date.now() - 23 * 86400000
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
