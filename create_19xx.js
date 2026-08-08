                                                            {
                                                                id: 1901,
                                                                title: 'Python 装饰器与元编程',
                                                                summary: '深入理解 Python 装饰器、闭包、上下文管理器与元编程技术，编写优雅且可复用的代码。',
                                                                content: `# Python 装饰器与元编程

## 🎯 学习目标
- 深入理解闭包和装饰器的工作原理
- 能够编写带参数的装饰器和类装饰器
- 掌握上下文管理器的实现和使用
- 理解元类的概念和元编程技术
- 学会使用 functools 模块中的高级工具

## 📦 闭包

### 什么是闭包
闭包是指有权访问另一个函数作用域中变量的函数。

\\\`\\\`\\\`python
def make_counter():
    count = 0
    def counter():
        nonlocal count
        count += 1
        return count
    return counter

c = make_counter()
print(c())  # 1
print(c())  # 2
print(c())  # 3
\\\`\\\`\\\`

### 闭包的应用
\\\`\\\`\\\`python
def make_multiplier(n):
    def multiplier(x):
        return x * n
    return multiplier

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5))   # 10
print(triple(5))   # 15
\\\`\\\`\\\`

## 🎨 装饰器基础

### 什么是装饰器
装饰器是一种在不修改原函数代码的情况下扩展函数功能的机制。

\\\`\\\`\\\`python
def my_decorator(func):
    def wrapper():
        print("函数执行前")
        func()
        print("函数执行后")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
\\\`\\\`\\\`

### 带参数的装饰器
\\\`\\\`\\\`python
def repeat(n):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")
\\\`\\\`\\\`

### 常用装饰器模式

#### 计时装饰器
\\\`\\\`\\\`python
import time
import functools

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} 耗时: {end - start:.4f}秒")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    return "完成"
\\\`\\\`\\\`

#### 缓存装饰器
\\\`\\\`\\\`python
def cache(func):
    stored = {}
    @functools.wraps(func)
    def wrapper(*args):
        if args not in stored:
            stored[args] = func(*args)
        return stored[args]
    return wrapper

@cache
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
\\\`\\\`\\\`

#### 权限检查装饰器
\\\`\\\`\\\`python
def require_auth(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        if not kwargs.get('user'):
            raise PermissionError("需要登录")
        return func(*args, **kwargs)
    return wrapper

@require_auth
def delete_user(user, user_id):
    print(f"删除用户 {user_id}")
\\\`\\\`\\\`

### 类装饰器
\\\`\\\`\\\`python
class Singleton:
    def __init__(self, cls):
        self._instance = None
        self._cls = cls

    def __call__(self, *args, **kwargs):
        if self._instance is None:
            self._instance = self._cls(*args, **kwargs)
        return self._instance

@Singleton
class Database:
    def __init__(self):
        self.connection = "已连接"

db1 = Database()
db2 = Database()
print(db1 is db2)  # True
\\\`\\\`\\\`

## 📋 上下文管理器

### with 语句基础
\\\`\\\`\\\`python
with open("file.txt", "r") as f:
    content = f.read()
\\\`\\\`\\\`

### 自定义上下文管理器
\\\`\\\`\\\`python
class DatabaseConnection:
    def __init__(self, host):
        self.host = host

    def __enter__(self):
        print(f"连接到 {self.host}")
        self.connection = {"host": self.host, "status": "active"}
        return self.connection

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("关闭连接")
        if exc_type:
            print(f"发生错误: {exc_val}")
        return False

with DatabaseConnection("localhost") as conn:
    print(f"使用连接: {conn}")
\\\`\\\`\\\`

### contextmanager 装饰器
\\\`\\\`\\\`python
from contextlib import contextmanager

@contextmanager
def temporary_dir():
    import tempfile, os
    orig_dir = os.getcwd()
    tmp = tempfile.mkdtemp()
    os.chdir(tmp)
    try:
        yield tmp
    finally:
        os.chdir(orig_dir)
        os.rmdir(tmp)
\\\`\\\`\\\`

## 🔮 元编程

### 什么是元编程
元编程是让程序在运行时检查和修改自身结构的技术。

### 装饰器栈
\\\`\\\`\\\`python
def bold(func):
    @functools.wraps(func)
    def wrapper():
        return f"<b>{func()}</b>"
    return wrapper

def italic(func):
    @functools.wraps(func)
    def wrapper():
        return f"<i>{func()}</i>"
    return wrapper

@bold
@italic
def greet():
    return "Hello"

print(greet())  # <b><i>Hello</i></b>
\\\`\\\`\\\`

### 元类基础
\\\`\\\`\\\`python
class Meta(type):
    def __new__(cls, name, bases, attrs):
        attrs['version'] = 1.0
        return super().__new__(cls, name, bases, attrs)

class MyClass(metaclass=Meta):
    pass

print(MyClass.version)  # 1.0
\\\`\\\`\\\`

### __init_subclass__
\\\`\\\`\\\`python
class Base:
    def __init_subclass__(cls, **kwargs):
        super().__init_subclass__(**kwargs)
        print(f"子类创建: {cls.__name__}")
        cls.registered = True

class Child(Base):
    pass
\\\`\\\`\\\`

## 🛠️ functools 模块

###常用工具
| 工具 | 说明 |
|------|------|
| functools.wraps | 保留被装饰函数的元信息 |
| functools.partial | 部分应用函数参数 |
| functools.reduce | 累积计算 |
| functools.lru_cache | 缓存函数结果 |

### lru_cache 使用
\\\`\\\`\\\`python
from functools import lru_cache

@lru_cache(maxsize=128)
def expensive_computation(n):
    print(f"计算 {n}")
    return n * n

print(expensive_computation(5))  # 计算 5, 输出 25
print(expensive_computation(5))  # 25 (缓存)
\\\`\\\`\\\`

## ✅ 学习检查清单
- [ ] 理解闭包的概念和使用场景
- [ ] 能够编写基本的装饰器
- [ ] 掌握带参数的装饰器和类装饰器
- [ ] 理解上下文管理器的实现
- [ ] 了解元类和元编程的基本概念
- [ ] 熟练使用 functools 模块

## 🎯 练习任务
1. 编写一个装饰器，记录函数的所有调用参数和返回值
2. 实现一个带重试功能的装饰器，失败时自动重试
3. 创建一个上下文管理器，用于临时修改工作目录
4. 使用 lru_cache 优化斐波那契数列计算
5. 编写一个类装饰器，为类的所有方法添加日志
6. 综合练习：实现一个完整的插件系统，使用装饰器注册插件`,
                                                                difficulty: 3,
                                                                status: 'PUBLISHED',
                                                                categoryId: 1,
                                                                tagIds: [67, 73, 10],
                                                                createdAt: Date.now() - 5 * 86400000,
                                                                updatedAt: Date.now() - 5 * 86400000
                                                            }
            ,
                                                            {
                                                                id: 1902,
                                                                title: 'Python 并发编程',
                                                                summary: '掌握多线程、多进程、协程与异步编程，编写高性能并发代码。',
                                                                content: `# Python 并发编程

## 🎯 学习目标
- 理解并发和并行的区别
- 掌握使用 threading 模块进行多线程编程
- 学会使用 multiprocessing 模块进行多进程编程
- 理解协程和 asyncio 的使用
- 能够选择合适的并发模型解决实际问题

## 📖 并发基础

### 并发 vs 并行
| 概念 | 说明 |
|------|------|
| 并发 | 同时处理多个任务（单核交替执行） |
| 并行 | 同时执行多个任务（多核同时执行） |

### Python 并发模型
| 模型 | 适用场景 | 复杂度 |
|------|----------|--------|
| 多线程 | I/O 密集型任务 | 中 |
| 多进程 | CPU 密集型任务 | 中 |
| 协程/异步 | 高并发 I/O 场景 | 高 |

## 🧵 多线程编程

### threading 基础
\\\`\\\`\\\`python
import threading
import time

def worker(name, seconds):
    print(f"线程 {name} 开始")
    time.sleep(seconds)
    print(f"线程 {name} 结束")

threads = []
for i in range(3):
    t = threading.Thread(target=worker, args=(i, 1))
    threads.append(t)
    t.start()

for t in threads:
    t.join()
print("所有线程完成")
\\\`\\\`\\\`

### 使用 Thread 子类
\\\`\\\`\\\`python
class MyThread(threading.Thread):
    def __init__(self, name, callback):
        super().__init__()
        self.name = name
        self.callback = callback

    def run(self):
        print(f"线程 {self.name} 运行中")
        self.callback()

def task():
    print("执行任务")

t = MyThread("Worker", task)
t.start()
t.join()
\\\`\\\`\\\`

### 线程同步

#### Lock
\\\`\\\`\\\`python
lock = threading.Lock()
shared_data = 0

def increment():
    global shared_data
    with lock:
        shared_data += 1

threads = [threading.Thread(target=increment) for _ in range(100)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(f"结果: {shared_data}")  # 100
\\\`\\\`\\\`

#### Event
\\\`\\\`\\\`python
event = threading.Event()

def waiter():
    print("等待事件")
    event.wait()
    print("事件触发")

def signaler():
    time.sleep(1)
    event.set()

t1 = threading.Thread(target=waiter)
t2 = threading.Thread(target=signaler)
t1.start()
t2.start()
\\\`\\\`\\\`

#### Semaphore
\\\`\\\`\\\`python
sem = threading.Semaphore(3)

def access_resource(name):
    with sem:
        print(f"{name} 访问资源")
        time.sleep(1)
        print(f"{name} 释放资源")

threads = [threading.Thread(target=access_resource, args=(i,)) for i in range(5)]
for t in threads:
    t.start()
\\\`\\\`\\\`

### GIL 全局解释器锁
GIL（Global Interpreter Lock）确保同一时刻只有一个线程执行 Python 字节码。
对于 I/O 密集型任务，多线程仍然有效。

## 🔀 多进程编程

### multiprocessing 基础
\\\`\\\`\\\`python
import multiprocessing
import time

def cpu_bound_task(n):
    total = 0
    for i in range(n):
        total += i * i
    return total

if __name__ == '__main__':
    with multiprocessing.Pool(4) as pool:
        results = pool.map(cpu_bound_task, [1000000] * 4)
        print(f"结果: {results}")
\\\`\\\`\\\`

### Process 类
\\\`\\\`\\\`python
def worker():
    print(f"进程 {multiprocessing.current_process().name}")

if __name__ == '__main__':
    processes = [multiprocessing.Process(target=worker) for _ in range(4)]
    for p in processes:
        p.start()
    for p in processes:
        p.join()
\\\`\\\`\\\`

### 进程间通信
\\\`\\\`\\\`python
queue = multiprocessing.Queue()

def producer():
    for i in range(5):
        queue.put(f"数据 {i}")

def consumer(q):
    while True:
        item = q.get()
        if item is None:
            break
        print(f"消费: {item}")

if __name__ == '__main__':
    p1 = multiprocessing.Process(target=producer)
    p2 = multiprocessing.Process(target=consumer, args=(queue,))
    p1.start()
    p2.start()
    p1.join()
    queue.put(None)
    p2.join()
\\\`\\\`\\\`

## 🎯 协程与异步

### 协程基础
\\\`\\\`\\\`python
import asyncio

async def hello():
    print("开始")
    await asyncio.sleep(1)
    print("结束")

asyncio.run(hello())
\\\`\\\`\\\`

### 多任务并发
\\\`\\\`\\\`python
async def task(name, seconds):
    print(f"任务 {name} 开始")
    await asyncio.sleep(seconds)
    print(f"任务 {name} 结束")

async def main():
    await asyncio.gather(
        task("A", 2),
        task("B", 1),
        task("C", 3)
    )

asyncio.run(main())
\\\`\\\`\\\`

### 异步上下文管理器
\\\`\\\`\\\`python
class AsyncDatabase:
    async def __aenter__(self):
        print("连接数据库")
        return self

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        print("断开数据库")

    async def query(self, sql):
        await asyncio.sleep(0.1)
        return f"查询结果: {sql}"

async def main():
    async with AsyncDatabase() as db:
        result = await db.query("SELECT * FROM users")
        print(result)
\\\`\\\`\\\`

### 异步迭代器
\\\`\\\`\\\`python
class AsyncRange:
    def __init__(self, limit):
        self.limit = limit
        self.current = 0

    def __aiter__(self):
        return self

    async def __anext__(self):
        if self.current >= self.limit:
            raise StopAsyncIteration
        await asyncio.sleep(0.1)
        self.current += 1
        return self.current

async def main():
    async for num in AsyncRange(3):
        print(num)
\\\`\\\`\\\`

## 📊 实战案例

### 案例一：并发网页请求
\\\`\\\`\\\`python
import aiohttp

async def fetch_url(session, url):
    async with session.get(url) as response:
        return await response.text()

async def main():
    urls = [
        "https://httpbin.org/get",
        "https://httpbin.org/get",
        "https://httpbin.org/get",
    ]
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_url(session, url) for url in urls]
        results = await asyncio.gather(*tasks)
        print(f"获取 {len(results)} 个页面")
\\\`\\\`\\\`

### 案例二：并发文件处理
\\\`\\\`\\\`python
import concurrent.futures

def process_file(filename):
    with open(filename) as f:
        return len(f.read())

with concurrent.futures.ProcessPoolExecutor() as executor:
    files = ["file1.txt", "file2.txt", "file3.txt"]
    results = list(executor.map(process_file, files))
\\\`\\\`\\\`

## ✅ 学习检查清单
- [ ] 理解并发和并行的区别
- [ ] 掌握 threading 模块的使用
- [ ] 学会使用 Lock、Event 进行线程同步
- [ ] 理解 GIL 及其影响
- [ ] 掌握 multiprocessing 模块
- [ ] 学会使用 asyncio 编写异步代码
- [ ] 能够选择合适的并发模型

## 🎯 练习任务
1. 使用多线程实现一个并发文件下载器
2. 用多进程实现一个并行数据处理程序
3. 使用 asyncio 编写一个并发 Web 爬虫
4. 实现一个线程安全的计数器
5. 编写一个异步的 TCP 聊天服务器
6. 综合练习：实现一个高并发的 API 代理服务器`,
                                                                difficulty: 3,
                                                                status: 'PUBLISHED',
                                                                categoryId: 1,
                                                                tagIds: [68, 73],
                                                                createdAt: Date.now() - 4 * 86400000,
                                                                updatedAt: Date.now() - 4 * 86400000
                                                            }
            ,
                                                            {
                                                                id: 1903,
                                                                title: 'Python 设计模式',
                                                                summary: '掌握 23 种经典设计模式在 Python 中的实现与应用，编写可维护的代码。',
                                                                content: `# Python 设计模式

## 🎯 学习目标
- 理解设计模式的概念和分类
- 掌握常用的创建型模式
- 学会使用结构型模式设计灵活的类层次
- 能够应用行为型模式解决实际问题
- 了解 Python 特有的设计模式实现

## 📖 设计模式概述

### 什么是设计模式
设计模式是解决特定问题的最佳实践总结，是可复用的设计方案。

### GoF 23 种模式分类
| 类型 | 模式 |
|------|------|
| 创建型 | 单例、工厂方法、抽象工厂、建造者、原型 |
| 结构型 | 适配器、装饰器、外观、享元、代理、组合、桥接 |
| 行为型 | 策略、观察者、命令、模板方法、迭代器、责任链、中介者、备忘录、状态、访问者 |

## 🏗️ 创建型模式

### 单例模式
\\\`\\\`\\\`python
class Singleton:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

s1 = Singleton()
s2 = Singleton()
print(s1 is s2)  # True
\\\`\\\`\\\`

### 工厂方法模式
\\\`\\\`\\\`python
class Animal:
    def speak(self):
        pass

class Dog(Animal):
    def speak(self):
        return "汪汪"

class Cat(Animal):
    def speak(self):
        return "喵喵"

def create_animal(animal_type):
    animals = {"dog": Dog, "cat": Cat}
    return animals[animal_type]()

dog = create_animal("dog")
print(dog.speak())  # 汪汪
\\\`\\\`\\\`

### 抽象工厂模式
\\\`\\\`\\\`python
class GUIFactory:
    def create_button(self):
        pass
    def create_checkbox(self):
        pass

class WindowsFactory(GUIFactory):
    def create_button(self):
        return "Windows 按钮"
    def create_checkbox(self):
        return "Windows 复选框"

class MacFactory(GUIFactory):
    def create_button(self):
        return "Mac 按钮"
    def create_checkbox(self):
        return "Mac 复选框"
\\\`\\\`\\\`

### 建造者模式
\\\`\\\`\\\`python
class Pizza:
    def __init__(self):
        self.size = None
        self.toppings = []

class PizzaBuilder:
    def __init__(self):
        self.pizza = Pizza()

    def set_size(self, size):
        self.pizza.size = size
        return self

    def add_topping(self, topping):
        self.pizza.toppings.append(topping)
        return self

    def build(self):
        return self.pizza

pizza = PizzaBuilder().set_size("大").add_topping("蘑菇").add_topping("奶酪").build()
\\\`\\\`\\\`

## 🏛️ 结构型模式

### 适配器模式
\\\`\\\`\\\`python
class EuropeanPlug:
    def voltage(self):
        return 230

class USPlug:
    def voltage(self):
        return 120

class Adapter:
    def __init__(self, plug):
        self.plug = plug

    def voltage(self):
        return self.plug.voltage()
\\\`\\\`\\\`

### 装饰器模式
\\\`\\\`\\\`python
class Coffee:
    def cost(self):
        return 10

class MilkDecorator:
    def __init__(self, coffee):
        self.coffee = coffee

    def cost(self):
        return self.coffee.cost() + 5

class SugarDecorator:
    def __init__(self, coffee):
        self.coffee = coffee

    def cost(self):
        return self.coffee.cost() + 2

coffee = Coffee()
coffee = MilkDecorator(coffee)
coffee = SugarDecorator(coffee)
print(coffee.cost())  # 17
\\\`\\\`\\\`

### 代理模式
\\\`\\\`\\\`python
class RealService:
    def request(self):
        return "真实服务响应"

class Proxy:
    def __init__(self):
        self._service = RealService()
        self._cache = None

    def request(self):
        if self._cache is None:
            self._cache = self._service.request()
        return self._cache
\\\`\\\`\\\`

## 🎭 行为型模式

### 策略模式
\\\`\\\`\\\`python
class Strategy:
    def execute(self, a, b):
        pass

class AddStrategy(Strategy):
    def execute(self, a, b):
        return a + b

class SubtractStrategy(Strategy):
    def execute(self, a, b):
        return a - b

class Context:
    def __init__(self, strategy):
        self.strategy = strategy

    def execute(self, a, b):
        return self.strategy.execute(a, b)

ctx = Context(AddStrategy())
print(ctx.execute(3, 5))  # 8
\\\`\\\`\\\`

### 观察者模式
\\\`\\\`\\\`python
class EventEmitter:
    def __init__(self):
        self._listeners = {}

    def on(self, event, callback):
        self._listeners.setdefault(event, []).append(callback)

    def emit(self, event, *args):
        for cb in self._listeners.get(event, []):
            cb(*args)

emitter = EventEmitter()
emitter.on("click", lambda: print("被点击了"))
emitter.emit("click")
\\\`\\\`\\\`

### 命令模式
\\\`\\\`\\\`python
class Command:
    def execute(self):
        pass

class LightOnCommand(Command):
    def __init__(self, light):
        self.light = light

    def execute(self):
        self.light.turn_on()

class Light:
    def turn_on(self):
        print("灯开")
\\\`\\\`\\\`

### 模板方法模式
\\\`\\\`\\\`python
class DataProcessor:
    def process(self):
        self.load_data()
        self.transform_data()
        self.save_data()

    def load_data(self):
        pass

    def transform_data(self):
        pass

    def save_data(self):
        pass

class CSVProcessor(DataProcessor):
    def load_data(self):
        print("加载 CSV 数据")

    def transform_data(self):
        print("转换 CSV 数据")

    def save_data(self):
        print("保存 CSV 数据")
\\\`\\\`\\\`

## 🐍 Python 特有模式

### 上下文管理器模式
\\\`\\\`\\\`python
class DatabaseConnection:
    def __enter__(self):
        self.connect()
        return self

    def __exit__(self, *args):
        self.disconnect()

    def connect(self):
        print("连接")

    def disconnect(self):
        print("断开")
\\\`\\\`\\\`

### 迭代器模式
\\\`\\\`\\\`python
class RangeIterator:
    def __init__(self, start, end):
        self.current = start
        self.end = end

    def __iter__(self):
        return self

    def __next__(self):
        if self.current >= self.end:
            raise StopIteration
        self.current += 1
        return self.current - 1
\\\`\\\`\\\`

## ✅ 学习检查清单
- [ ] 理解设计模式的概念和分类
- [ ] 掌握单例、工厂、建造者模式
- [ ] 理解适配器、装饰器、代理模式
- [ ] 掌握策略、观察者、命令模式
- [ ] 能够在实际项目中应用合适的模式

## 🎯 练习任务
1. 使用工厂模式实现一个日志记录器系统
2. 用装饰器模式实现一个多级缓存系统
3. 使用观察者模式实现一个事件总线
4. 用策略模式实现一个排序算法选择器
5. 使用代理模式实现一个延迟加载的图片浏览器
6. 综合练习：设计一个完整的文档处理流水线，使用多种模式`,
                                                                difficulty: 3,
                                                                status: 'PUBLISHED',
                                                                categoryId: 1,
                                                                tagIds: [68, 73, 120],
                                                                createdAt: Date.now() - 3 * 86400000,
                                                                updatedAt: Date.now() - 3 * 86400000
                                                            }
            ,
                                                            {
                                                                id: 1904,
                                                                title: 'Python 性能优化',
                                                                summary: '从代码优化到系统调优，全面提升 Python 程序运行效率。',
                                                                content: `# Python 性能优化

## 🎯 学习目标
- 理解性能优化的基本原则
- 掌握代码级优化技巧
- 学会使用性能分析工具
- 理解内存管理和优化
- 能够进行系统级性能调优

## 📊 性能分析工具

### 内置分析工具
\\\`\\\`\\\`python
import cProfile
import pstats

def slow_function():
    total = 0
    for i in range(1000000):
        total += i
    return total

profiler = cProfile.Profile()
profiler.enable()
slow_function()
profiler.disable()

stats = pstats.Stats(profiler)
stats.sort_stats('cumulative')
stats.print_stats(10)
\\\`\\\`\\\`

### timeit 模块
\\\`\\\`\\\`python
import timeit

setup = "import math"
stmt = "sum(math.sqrt(i) for i in range(1000))"
time = timeit.timeit(stmt, setup=setup, number=1000)
print(f"耗时: {time:.4f}秒")
\\\`\\\`\\\`

### line_profiler
\\\`\\\`\\\`python
# 安装: pip install line_profiler
from line_profiler import LineProfiler

def hot_path(data):
    result = []
    for item in data:
        if item > 0:
            result.append(item * 2)
    return result

lp = LineProfiler()
lp.add_function(hot_path)
lp.run('hot_path(range(-100, 100))')
lp.print_stats()
\\\`\\\`\\\`

## ⚡ 代码级优化

### 使用内置函数
\\\`\\\`\\\`python
# 慢
total = 0
for i in range(10000):
    total += i

# 快
total = sum(range(10000))
\\\`\\\`\\\`

### 使用列表推导式
\\\`\\\`\\\`python
# 慢
squares = []
for i in range(100):
    squares.append(i * i)

# 快
squares = [i * i for i in range(100)]
\\\`\\\`\\\`

### 生成器代替列表
\\\`\\\`\\\`python
# 使用生成器节省内存
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

gen = fibonacci()
for _ in range(10):
    print(next(gen))
\\\`\\\`\\\`

### 使用合适的数据结构
| 操作 | 推荐结构 | 时间复杂度 |
|------|----------|------------|
| 随机访问 | list | O(1) |
| 快速查找 | set/dict | O(1) |
| 有序数据 | bisect | O(log n) |
| LRU 缓存 | OrderedDict | O(1) |

## 🧠 内存优化

### 内存分析
\\\`\\\`\\\`python
import sys

a = [1, 2, 3]
print(sys.getsizeof(a))

# 使用生成器节省内存
def large_range(n):
    for i in range(n):
        yield i
\\\`\\\`\\\`

### 垃圾回收
\\\`\\\`\\\`python
import gc

gc.collect()
print(f"回收对象数: {gc.collect()}")
\\\`\\\`\\\`

### 内存 profiling
\\\`\\\`\\\`python
# 使用 memory_profiler
from memory_profiler import profile

@profile
def memory_heavy():
    data = [x ** 2 for x in range(1000000)]
    return sum(data)
\\\`\\\`\\\`

## 🚀 高级优化

### 使用 NumPy
\\\`\\\`\\\`python
import numpy as np

# 向量化运算
a = np.array([1, 2, 3, 4, 5])
b = np.array([10, 20, 30, 40, 50])
c = a + b
print(c)  # [11 22 33 44 55]
\\\`\\\`\\\`

### 使用 C 扩展
\\\`\\\`\\\`python
# Cython: Python 的 C 扩展
# cythonize -i fast.pyx

# ctypes: 调用 C 库
import ctypes
lib = ctypes.CDLL("libfast.so")
result = lib.fast_function(42)
\\\`\\\`\\\`

### 并发优化
\\\`\\\`\\\`python
from concurrent.futures import ThreadPoolExecutor

def process(item):
    return item * item

with ThreadPoolExecutor(max_workers=4) as executor:
    results = list(executor.map(process, range(1000)))
\\\`\\\`\\\`

## 📊 实战案例

### 案例一：大数据集处理
\\\`\\\`\\\`python
# 使用分块处理大文件
def process_large_file(filename, chunk_size=1000):
    with open(filename) as f:
        chunk = []
        for line in f:
            chunk.append(line)
            if len(chunk) >= chunk_size:
                process_chunk(chunk)
                chunk = []
        if chunk:
            process_chunk(chunk)
\\\`\\\`\\\`

### 案例二：缓存优化
\\\`\\\`\\\`python
from functools import lru_cache

@lru_cache(maxsize=128)
def expensive_query(key):
    # 昂贵的数据库查询
    return query_database(key)
\\\`\\\`\\\`

## ✅ 学习检查清单
- [ ] 能够使用 cProfile 进行性能分析
- [ ] 掌握代码级优化技巧
- [ ] 理解内存管理和垃圾回收
- [ ] 学会使用 NumPy 进行数值计算
- [ ] 了解并发优化方法

## 🎯 练习任务
1. 使用 cProfile 分析一个慢程序，找出性能瓶颈
2. 优化一个大数据处理脚本，使其运行时间减少 50%
3. 实现一个 LRU 缓存系统
4. 使用 NumPy 优化一个数值计算程序
5. 编写一个分块处理大文件的程序
6. 综合练习：将一个慢程序优化到最快`,
                                                                difficulty: 3,
                                                                status: 'PUBLISHED',
                                                                categoryId: 1,
                                                                tagIds: [68, 73, 164],
                                                                createdAt: Date.now() - 2 * 86400000,
                                                                updatedAt: Date.now() - 2 * 86400000
                                                            }
            ,
                                                            {
                                                                id: 1905,
                                                                title: 'Python 类型系统',
                                                                summary: '深入 Python 类型系统：类型提示、类型检查、泛型编程与类型元编程。',
                                                                content: `# Python 类型系统

## 🎯 学习目标
- 理解 Python 的动态类型系统
- 掌握类型提示（Type Hints）的使用
- 学会使用 mypy 进行静态类型检查
- 理解泛型编程的概念
- 掌握高级类型特性

## 📖 类型系统基础

### 动态类型
Python 是动态类型语言，变量类型在运行时确定。

\\\`\\\`\\\`python
x = 5       # int
x = "hello" # str (变量类型可以改变)
x = [1, 2]  # list
\\\`\\\`\\\`

### 类型提示
\\\`\\\`\\\`python
def greet(name: str) -> str:
    return f"Hello, {name}"

def add(a: int, b: int) -> int:
    return a + b
\\\`\\\`\\\`

## 📝 基本类型提示

### 变量类型
\\\`\\\`\\\`python
name: str = "Alice"
age: int = 25
height: float = 1.75
is_student: bool = True
scores: list[int] = [95, 87, 92]
\\\`\\\`\\\`

### 函数类型
\\\`\\\`\\\`python
from typing import Optional, List, Dict

def find_user(user_id: int) -> Optional[str]:
    users = {1: "Alice", 2: "Bob"}
    return users.get(user_id)

def get_scores() -> Dict[str, List[int]]:
    return {"math": [95, 87], "english": [88, 92]}
\\\`\\\`\\\`

### 类类型
\\\`\\\`\\\`python
class Person:
    name: str
    age: int

    def __init__(self, name: str, age: int) -> None:
        self.name = name
        self.age = age

    def greet(self) -> str:
        return f"我是 {self.name}"
\\\`\\\`\\\`

## 🔍 类型检查

### mypy 基础
\\\`\\\`\\\`bash
# 安装
pip install mypy

# 检查文件
mypy program.py

# 严格模式
mypy --strict program.py

# 忽略特定行
mypy program.py --ignore-missing-imports
\\\`\\\`\\\`

### 常见类型问题
\\\`\\\`\\\`python
# 类型不匹配
def add(a: int, b: int) -> int:
    return a + b

result: str = add("1", "2")  # mypy 会报错

# Optional 处理
def get_length(s: Optional[str]) -> int:
    if s is None:
        return 0
    return len(s)
\\\`\\\`\\\`

## 🏗️ 泛型编程

### TypeVar
\\\`\\\`\\\`python
from typing import TypeVar, List

T = TypeVar('T')

def first_item(items: List[T]) -> T:
    return items[0]

print(first_item([1, 2, 3]))      # 1
print(first_item(["a", "b"]))     # "a"
\\\`\\\`\\\`

### 泛型类
\\\`\\\`\\\`python
from typing import Generic, TypeVar

T = TypeVar('T')

class Stack(Generic[T]):
    def __init__(self) -> None:
        self._items: List[T] = []

    def push(self, item: T) -> None:
        self._items.append(item)

    def pop(self) -> T:
        return self._items.pop()

stack: Stack[int] = Stack()
stack.push(1)
stack.push(2)
\\\`\\\`\\\`

### 泛型函数
\\\`\\\`\\\`python
from typing import Callable, TypeVar

T = TypeVar('T')
R = TypeVar('R')

def transform(func: Callable[[T], R], value: T) -> R:
    return func(value)

result = transform(str.upper, "hello")  # "HELLO"
\\\`\\\`\\\`

## 🔮 高级类型

### Union 类型
\\\`\\\`\\\`python
from typing import Union

def process(value: Union[int, str]) -> str:
    if isinstance(value, int):
        return str(value)
    return value.upper()
\\\`\\\`\\\`

### Literal 类型
\\\`\\\`\\\`python
from typing import Literal

def set_mode(mode: Literal["dark", "light"]) -> None:
    print(f"设置 {mode} 模式")

set_mode("dark")
\\\`\\\`\\\`

### Protocol 类型
\\\`\\\`\\\`python
from typing import Protocol

class Drawable(Protocol):
    def draw(self) -> None: ...

class Circle:
    def draw(self) -> None:
        print("画圆")

def render(item: Drawable) -> None:
    item.draw()

render(Circle())
\\\`\\\`\\\`

### TypedDict
\\\`\\\`\\\`python
from typing import TypedDict

class User(TypedDict):
    name: str
    age: int
    email: str

user: User = {
    "name": "Alice",
    "age": 25,
    "email": "alice@example.com"
}
\\\`\\\`\\\`

## 🛠️ 类型工具

### dataclass
\\\`\\\`\\\`python
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

    def distance(self, other: 'Point') -> float:
        return ((self.x - other.x) ** 2 + 
                (self.y - other.y) ** 2) ** 0.5

p1 = Point(0, 0)
p2 = Point(3, 4)
print(p1.distance(p2))  # 5.0
\\\`\\\`\\\`

### Enum 类型
\\\`\\\`\\\`python
from enum import Enum

class Color(Enum):
    RED = "red"
    GREEN = "green"
    BLUE = "blue"

def paint(color: Color) -> None:
    print(f"使用 {color.value} 颜色")
\\\`\\\`\\\`

## ✅ 学习检查清单
- [ ] 理解 Python 的动态类型系统
- [ ] 掌握类型提示的使用
- [ ] 能够使用 mypy 进行类型检查
- [ ] 理解泛型编程的概念
- [ ] 掌握 Union、Literal、Protocol 等高级类型

## 🎯 练习任务
1. 为一个现有项目添加完整的类型提示
2. 使用 mypy 检查代码并修复所有类型错误
3. 实现一个泛型的缓存类
4. 使用 Protocol 定义接口并实现多态
5. 创建一个使用 TypedDict 的数据验证系统
6. 综合练习：将一个无类型项目改造为完全类型化`,
                                                                difficulty: 3,
                                                                status: 'PUBLISHED',
                                                                categoryId: 1,
                                                                tagIds: [68, 73],
                                                                createdAt: Date.now() - 1 * 86400000,
                                                                updatedAt: Date.now() - 1 * 86400000
                                                            }`;

fs.writeFileSync('/workspace/new_tutorials_19.txt', newTutorialsContent);
console.log('Tutorials 1901-1905 written');
console.log('Total length:', newTutorialsContent.length);