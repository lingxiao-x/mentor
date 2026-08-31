            {
                id: 1610,
                title: 'Python 环境与工具',
                summary: 'Python 开发环境完整指南：多版本管理、虚拟环境、包管理器、IDE 配置、常用开发工具链。',
                content: `# Python 环境与工具

## 🎯 学习目标
- 掌握 Python 多版本管理工具（pyenv、conda）
- 理解虚拟环境的概念并熟练使用 venv/virtualenv
- 学会 pip/conda/poetry 等包管理器的使用
- 配置 Python 开发 IDE（VS Code/PyCharm）
- 掌握 Python 代码质量工具（ruff、black、mypy）
- 了解 Python 常用开发辅助工具

## 📋 Python 工具生态总览

| 类别 | 工具 | 用途 | 推荐指数 |
|------|------|------|----------|
| 版本管理 | pyenv | Python 多版本切换 | ⭐⭐⭐⭐⭐ |
| 版本管理 | conda | 数据科学全家桶 | ⭐⭐⭐⭐ |
| 虚拟环境 | venv | Python 标准库 | ⭐⭐⭐⭐⭐ |
| 虚拟环境 | virtualenv | 第三方虚拟环境 | ⭐⭐⭐⭐ |
| 包管理 | pip | Python 标准包管理 | ⭐⭐⭐⭐⭐ |
| 包管理 | poetry | 现代项目管理 | ⭐⭐⭐⭐⭐ |
| 包管理 | pip-tools | 依赖锁定 | ⭐⭐⭐⭐ |
| 代码检查 | ruff | 高性能 linter | ⭐⭐⭐⭐⭐ |
| 格式化 | black | 代码格式化 | ⭐⭐⭐⭐⭐ |
| 类型检查 | mypy | 静态类型检查 | ⭐⭐⭐⭐ |
| 测试 | pytest | 测试框架 | ⭐⭐⭐⭐⭐ |
| IDE | PyCharm | 专业 Python IDE | ⭐⭐⭐⭐⭐ |
| IDE | VS Code | 轻量编辑器 | ⭐⭐⭐⭐⭐ |

## 🔧 Python 安装与版本管理

### pyenv 多版本管理（推荐）

#### 安装 pyenv
\`\`\`bash
# macOS/Linux 安装编译依赖
# macOS
brew install openssl readline sqlite3 xz zlib tcl-tk

# Ubuntu/Debian
sudo apt install -y make build-essential libssl-dev zlib1g-dev \\
    libbz2-dev libreadline-dev libsqlite3-dev wget curl llvm \\
    libncursesw5-dev xz-utils tk-dev libxml2-dev libxmlsec1-dev \\
    libffi-dev liblzma-dev

# CentOS/RHEL
sudo dnf install -y openssl-devel bzip2-devel readline-devel sqlite-devel \\
    xz-devel zlib-devel gcc make

# 安装 pyenv
curl https://pyenv.run | bash

# 配置环境变量到 ~/.zshrc
export PYENV_ROOT="$HOME/.pyenv"
export PATH="$PYENV_ROOT/bin:$PATH"
eval "$(pyenv init -)"
\`\`\`

#### pyenv 常用命令
\`\`\`bash
# 查看可安装版本
pyenv install --list | grep "3.12"

# 安装指定版本
pyenv install 3.12.1
pyenv install 3.11.7
pyenv install 3.10.13

# 查看已安装版本
pyenv versions

# 设置全局版本
pyenv global 3.12.1

# 设置当前目录版本（创建 .python-version 文件）
pyenv local 3.12.1

# 设置 shell 会话版本
pyenv shell 3.11.7

# 卸载版本
pyenv uninstall 3.10.13

# 重新安装（修复损坏）
pyenv rehash
\`\`\`

### Conda 数据科学环境（推荐数据科学场景）

#### 安装 Miniconda
\`\`\`bash
# 下载 Miniconda
# macOS (Apple Silicon)
curl -LO https://repo.anaconda.com/miniconda/Miniconda3-latest-MacOSX-arm64.sh
# Linux (x86_64)
curl -LO https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh

# 安装
bash Miniconda3-latest-Linux-x86_64.sh

# 初始化
conda init zsh
source ~/.zshrc
\`\`\`

#### conda 常用命令
\`\`\`bash
# 创建环境
conda create -n myenv python=3.12
conda create -n data-science python=3.12 numpy pandas jupyter

# 激活环境
conda activate myenv
conda deactivate

# 管理环境
conda env list
conda env remove -n myenv

# 安装包
conda install numpy pandas matplotlib
conda install -c conda-forge opencv  # 指定频道

# 更新包
conda update python
conda update --all

# 导出/导入环境
conda env export > environment.yml
conda env create -f environment.yml
\`\`\`

#### Conda 国内镜像
\`\`\`bash
# 配置清华镜像
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main/
conda config --set show_channel_urls yes
\`\`\`

### 官方 Python 安装
\`\`\`bash
# 从 python.org 下载安装包
# 或通过 Homebrew (macOS)
brew install python

# 验证
python3 --version
pip3 --version

# 创建别名
alias python="python3"
alias pip="pip3"
\`\`\`

## 🏝️ 虚拟环境管理

### venv（标准库，推荐）
\`\`\`bash
# 创建虚拟环境
python -m venv venv
python -m venv venv --upgrade-deps  # 同时升级 pip/setuptools/wheel

# 激活虚拟环境
# macOS/Linux:
source venv/bin/activate
# Windows (cmd):
venv\\Scripts\\activate.bat
# Windows (PowerShell):
.\\venv\\Scripts\\Activate.ps1

# 验证环境
which python  # 应该指向 venv 内的 python
python --version
pip list

# 安装包
pip install requests numpy pandas

# 导出依赖
pip freeze > requirements.txt

# 从文件恢复
pip install -r requirements.txt

# 退出
deactivate

# 删除（直接删除目录）
rm -rf venv
\`\`\`

### virtualenv（第三方）
\`\`\`bash
# 安装
pip install virtualenv

# 创建
virtualenv venv
virtualenv -p python3.12 venv  # 指定 Python 版本

# 激活和使用与 venv 相同
\`\`\`

### pyenv-virtualenv（配合 pyenv）
\`\`\`bash
# 安装插件
brew install pyenv-virtualenv

# 配置到 ~/.zshrc
eval "$(pyenv virtualenv-init -)"

# 创建虚拟环境
pyenv virtualenv 3.12.1 my-project
pyenv virtualenv 3.11.7 legacy-project

# 列出所有虚拟环境
pyenv virtualenvs

# 激活
pyenv activate my-project
pyenv deactivate

# 自动激活（在项目目录创建 .python-version）
cd my-project
pyenv local my-project  # 进入自动激活
\`\`\`

### poetry（现代项目管理）
\`\`\`bash
# 安装 poetry
pip install poetry

# 创建新项目
poetry new my-project
cd my-project

# 或在现有项目中初始化
poetry init

# 配置虚拟环境
poetry config virtualenvs.in-project true  # 在项目内创建

# 安装依赖
poetry add requests
poetry add --group dev pytest black ruff mypy

# 安装所有依赖
poetry install

# 激活环境
poetry shell
# 或直接运行
poetry run python main.py
poetry run pytest

# 查看依赖
poetry show
poetry show --tree

# 更新依赖
poetry update
poetry update requests  # 仅更新指定包
\`\`\`

### 项目依赖管理对比
| 工具 | 依赖文件 | 锁文件 | 虚拟环境 | 适用场景 |
|------|----------|--------|----------|----------|
| pip + venv | requirements.txt | 手动维护 | venv | 简单项目 |
| poetry | pyproject.toml | poetry.lock | 自动 | 现代项目 |
| pip-tools | pyproject.toml | requirements.txt | 可选 | 依赖锁定 |
| conda | environment.yml | conda 环境 | conda env | 数据科学 |

## 📦 包管理器

### pip 核心命令
\`\`\`bash
# 安装包
pip install package
pip install package==1.0.0      # 指定版本
pip install "package>=1.0,<2.0"  # 版本范围
pip install -r requirements.txt  # 批量安装
pip install -e .                 # 安装当前项目（开发模式）

# 升级
pip install --upgrade pip
pip install --upgrade package

# 卸载
pip uninstall package

# 查看
pip show package
pip list
pip list --outdated              # 查看可升级包

# 搜索
pip search keyword               # 已弃用，用 PyPI 网站

# 缓存管理
pip cache list
pip cache purge
\`\`\`

### pip 国内镜像
\`\`\`bash
# 临时使用
pip install django -i https://pypi.tuna.tsinghua.edu.cn/simple

# 永久配置
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
pip config set global.trusted-host pypi.tuna.tsinghua.edu.cn

# 其他镜像源
# 清华: https://pypi.tuna.tsinghua.edu.cn/simple
# 阿里云: https://mirrors.aliyun.com/pypi/simple
# 中科大: https://pypi.mirrors.ustc.edu.cn/simple
# 豆瓣: https://pypi.douban.com/simple
\`\`\`

### pip-tools（依赖锁定）
\`\`\`bash
# 安装
pip install pip-tools

# 生成 requirements.txt
# 首先在 pyproject.toml 或 requirements.in 中声明依赖
# requirements.in:
# requests
# flask>=2.0
# pandas

# 生成锁定版本
pip-compile requirements.in -o requirements.txt

# 同步安装（确保环境与 lock 文件一致）
pip-sync requirements.txt
\`\`\`

## ✨ 代码质量工具

### ruff（推荐，替代 flake8+isort+pyupgrade）
\`\`\`bash
# 安装
pip install ruff

# 检查代码
ruff check .
ruff check path/to/file.py

# 自动修复
ruff check --fix .
ruff check --select F401 --fix .  # 仅修复未使用导入

# 格式化（替代 black + isort）
ruff format .
ruff format --check .  # 检查格式

# 在 pyproject.toml 中配置
\`\`\`toml
[tool.ruff]
target-version = "py312"
line-length = 100

[tool.ruff.lint]
select = ["E", "F", "W", "I", "N", "UP", "B", "SIM"]
ignore = ["E501"]

[tool.ruff.format]
quote-style = "double"
indent-style = "space"

[tool.ruff.lint.isort]
known-first-party = ["myapp"]
\`\`\`

### black（代码格式化）
\`\`\`bash
# 安装
pip install black

# 格式化
black .
black file.py

# 检查模式（CI 使用）
black --check .
black --diff file.py  # 显示差异

# 配置（pyproject.toml）
\`\`\`toml
[tool.black]
line-length = 100
target-version = ["py312"]
include = '\.pyi?$'
extend-exclude = '''
/(
  \.eggs
  | \.git
  | \.hg
  | \.mypy_cache
  | \.tox
  | \.venv
  | _build
  | buck-out
  | build
  | dist
)/
\`\`\`

### mypy（静态类型检查）
\`\`\`bash
# 安装
pip install mypy

# 检查
mypy file.py
mypy src/
mypy --strict src/  # 严格模式

# 忽略特定行
# type: ignore
# type: ignore[attr-defined]

# 配置（pyproject.toml）
\`\`\`toml
[tool.mypy]
python_version = "3.12"
warn_return_any = true
warn_unused_configs = true
disallow_untyped_defs = true
check_untyped_defs = true

[[tool.mypy.overrides]]
module = ["third_party_library.*"]
ignore_missing_imports = true
\`\`\`

### pytest（测试框架）
\`\`\`bash
# 安装
pip install pytest pytest-cov pytest-xdist

# 运行测试
pytest
pytest tests/
pytest file.py::test_function
pytest -k "test_login"  # 按名称过滤
pytest -m "slow"  # 按标记过滤

# 常用选项
pytest -v          # 详细输出
pytest -s          # 显示 print 输出
pytest -x          # 首个失败即停止
pytest --tb=short  # 简短回溯
pytest -n auto     # 并行运行

# 覆盖率
pytest --cov=myapp --cov-report=html tests/
\`\`\`

## 💻 IDE 配置

### VS Code 配置
\`\`\`json
// settings.json
{
    // Python 解释器
    "python.defaultInterpreterPath": "${workspaceFolder}/.venv/bin/python",
    
    // 分析设置
    "python.analysis.typeCheckingMode": "basic",
    "python.analysis.autoImportCompletions": true,
    "python.analysis.diagnosticMode": "workspace",
    "python.analysis.extraPaths": ["${workspaceFolder}/src"],
    
    // 格式化
    "[python]": {
        "editor.defaultFormatter": "charliermarsh.ruff",
        "editor.formatOnSave": true,
        "editor.codeActionsOnSave": {
            "source.organizeImports": "explicit"
        }
    },
    
    // Ruff 配置
    "ruff.enable": true,
    "ruff.organizeImports": true,
    "ruff.fixOnSave": true,
    
    // 测试
    "python.testing.pytestEnabled": true,
    "python.testing.pytestArgs": ["tests"],
    "python.testing.unittestEnabled": false,
    
    // 调试
    "debugpy.justMyCode": true,
    
    // 终端
    "python.terminal.activateEnvironment": true
}
\`\`\`

### PyCharm 配置
1. **安装**：jetbrains.com/pycharm 下载 Professional 或 Community 版
2. **配置 Python 解释器**：Settings → Project → Python Interpreter
3. **配置虚拟环境**：Settings → Project → Python Interpreter → Add
4. **配置 Ruff**：Settings → Tools → Ruff
5. **配置 pytest**：Settings → Tools → Python Integrated Tools → Testing
6. **配置 Django/Flask**：Settings → Languages & Frameworks

#### PyCharm 推荐设置
| 设置项 | 推荐值 | 说明 |
|--------|--------|------|
| 缩进 | 4 空格 | Python 标准 |
| 行宽 | 100 | 适合现代显示器 |
| 自动格式化 | Ruff | 保存时自动格式化 |
| 导入优化 | Ruff | 自动整理导入 |
| 类型检查 | MyPy | 实时类型检查 |
| Docstring | Google/reST | 统一风格 |

## 🛠️ 其他 Python 工具

### jupyter（交互式笔记本）
\`\`\`bash
pip install jupyter jupyterlab

# 启动
jupyter lab
jupyter notebook

# 扩展
jupyter labextension list
\`\`\`

### black 与 isort（已被 ruff 取代，了解即可）
\`\`\`bash
pip install black isort

# 配置 pyproject.toml
[tool.isort]
profile = "black"
line_length = 100
\`\`\`

### bandit（安全检查）
\`\`\`bash
pip install bandit
bandit -r myapp -o results.html
\`\`\`

### mypy 类型注解最佳实践
\`\`\`python
from typing import Optional, List, Dict, Tuple, Union
from dataclasses import dataclass

@dataclass
class User:
    id: int
    name: str
    email: Optional[str] = None
    roles: List[str] = field(default_factory=list)
    
def get_user(user_id: int) -> Optional[User]:
    """根据 ID 获取用户
    
    Args:
        user_id: 用户 ID
        
    Returns:
        用户对象或 None
    """
    ...

def process_data(data: List[Dict[str, Union[str, int]]]) -> Tuple[float, int]:
    """处理数据并返回统计结果"""
    ...
\`\`\`

### Python 项目结构最佳实践
\`\`\`
my-project/
├── pyproject.toml           # 项目配置（PEP 621）
├── README.md
├── LICENSE
├── .gitignore
├── .pre-commit-config.yaml  # pre-commit 配置
├── src/
│   └── myapp/
│       ├── __init__.py
│       ├── main.py
│       ├── config.py
│       ├── models/
│       │   ├── __init__.py
│       │   └── user.py
│       ├── services/
│       │   ├── __init__.py
│       │   └── auth.py
│       └── utils/
│           ├── __init__.py
│           └── helpers.py
├── tests/
│   ├── __init__.py
│   ├── conftest.py
│   ├── test_main.py
│   └── test_services/
├── docs/
│   └── conf.py
├── .venv/                   # 虚拟环境（不提交）
└── requirements.txt         # 仅在不用 poetry 时使用
\`\`\`

### pyproject.toml 示例
\`\`\`toml
[build-system]
requires = ["setuptools>=68.0", "wheel"]
build-backend = "setuptools.backends._legacy:_Backend"

[project]
name = "myapp"
version = "1.0.0"
description = "我的 Python 应用"
readme = "README.md"
license = {text = "MIT"}
requires-python = ">=3.10"
dependencies = [
    "requests>=2.31",
    "flask>=3.0",
    "pydantic>=2.0",
]

[project.optional-dependencies]
dev = [
    "pytest>=8.0",
    "ruff>=0.1",
    "mypy>=1.8",
    "black>=24.0",
]

[project.scripts]
myapp = "myapp.main:cli"

[tool.setuptools.packages.find]
where = ["src"]

[tool.ruff]
target-version = "py312"
line-length = 100

[tool.ruff.lint]
select = ["E", "F", "W", "I", "N", "UP", "B", "SIM"]

[tool.ruff.format]
quote-style = "double"

[tool.mypy]
python_version = "3.12"
warn_return_any = true
disallow_untyped_defs = true

[tool.pytest.ini_options]
testpaths = ["tests"]
pythonpath = ["src"]
\`\`\`

### pre-commit 钩子
\`\`\`bash
# 安装
pip install pre-commit

# 初始化
pre-commit install

# 手动运行
pre-commit run --all-files
\`\`\`

### .pre-commit-config.yaml
\`\`\`yaml
repos:
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.3.0
    hooks:
      - id: ruff
        args: [--fix]
      - id: ruff-format
  
  - repo: https://github.com/pre-commit/mirrors-mypy
    rev: v1.8.0
    hooks:
      - id: mypy
        additional_dependencies: [types-requests]
  
  - repo: https://github.com/pycqa/isort
    rev: 5.13.2
    hooks:
      - id: isort
\`\`\`

## ⚠️ 常见问题排查

### 安装问题
| 问题 | 解决方案 |
|------|----------|
| pip install 权限错误 | 使用虚拟环境或 --user 标志 |
| 编译失败 | 安装 python3-dev 或使用预编译版本 |
| 版本冲突 | 使用 pyenv 管理多版本 |

### 虚拟环境问题
| 问题 | 解决方案 |
|------|----------|
| venv 创建失败 | 确认 Python 版本正确，升级 pip |
| 环境激活失败 | 检查 shell 配置，手动 source |
| 环境包损坏 | 删除重建虚拟环境 |

### IDE 问题
| 问题 | 解决方案 |
|------|----------|
| VS Code 找不到解释器 | Ctrl+Shift+P → "Python: Select Interpreter" |
| Ruff 不生效 | 确认已安装 ruff 插件 |
| 类型检查报错 | 添加 type: ignore 或完善类型注解 |

## ✅ 配置检查清单
- [ ] pyenv 或 conda 已安装
- [ ] Python 3.12 已设为默认版本
- [ ] 虚拟环境创建和使用正常
- [ ] pip 国内镜像已配置
- [ ] ruff + black 已配置（或只用 ruff）
- [ ] mypy 类型检查已配置
- [ ] pytest 测试框架已配置
- [ ] VS Code/PyCharm 已配置
- [ ] pyproject.toml 已创建
- [ ] pre-commit 钩子已配置

## 🎯 练习任务
1. 使用 pyenv 安装 Python 3.10/3.11/3.12，在不同项目中切换
2. 使用 poetry 创建一个新项目，添加依赖并锁定版本
3. 配置 ruff + mypy + pre-commit 完整代码质量工具链
4. 编写带类型注解的 Python 代码，用 mypy 检查通过
5. 用 pytest 编写单元测试，覆盖率达到 80% 以上
6. 使用 conda 创建数据科学环境，安装 numpy/pandas/jupyter`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 14,
                tagIds: [167, 180, 165],
                createdAt: Date.now() - 19 * 86400000,
                updatedAt: Date.now() - 19 * 86400000
            },