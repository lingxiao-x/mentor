            {
                id: 1604,
                title: 'VS Code 配置指南',
                summary: 'VS Code 从入门到精通：主题配置、快捷键、插件管理、调试配置、多语言开发环境搭建。',
                content: `# VS Code 配置指南

## 🎯 学习目标
- 掌握 VS Code 核心配置项的含义与最佳实践
- 学会配置适合自己的主题、字体和快捷键
- 掌握常用插件的安装与配置方法
- 理解 VS Code 的调试配置（launch.json）
- 学会配置多语言开发环境（Python/Java/Node.js/C++）
- 掌握 VS Code 的高级特性：Remote Development、Dev Containers

## 📦 安装与基础设置

### 下载安装
1. 访问 code.visualstudio.com 下载对应平台版本
2. Windows：下载 System Installer 版本（系统级安装）
3. macOS：下载 .zip 或通过 brew install --cask visual-studio-code
4. Linux：通过 snap、apt 或下载 .deb/.rpm

### 命令行 code 命令
\`\`\`bash
# macOS 需要手动添加
# 打开 VS Code → Cmd+Shift+P → 输入 "shell command" → 选择 "Install 'code' command in PATH"

# Linux 安装后通常自动可用
code --version

# 常用命令
code .                    # 打开当前目录
code file.txt             # 打开文件
code --diff file1 file2   # 对比两个文件
code --new-window         # 新建窗口
code --list-extensions    # 列出已安装插件
code --install-extension ms-python.python  # 安装插件
\`\`\`

## 🎨 外观配置

### 主题选择
VS Code 提供丰富的主题生态：

| 主题名称 | 风格 | 作者 | 推荐指数 |
|----------|------|------|----------|
| Dark+ (default) | 深色 | VS Code | ⭐⭐⭐⭐ |
| Light+ (default) | 浅色 | VS Code | ⭐⭐⭐ |
| One Dark Pro | 深色 | binaryif | ⭐⭐⭐⭐⭐ |
| Dracula | 紫色深色 | Dracula Theme | ⭐⭐⭐⭐ |
| Nord | 冷色蓝 | arcticicestudio | ⭐⭐⭐⭐ |
| Solarized Dark | 经典 | Ethan Schoonover | ⭐⭐⭐⭐ |
| Tokyo Night | 霓虹蓝 | enkia | ⭐⭐⭐⭐⭐ |
| Catppuccin | 柔和 | Catppuccin | ⭐⭐⭐⭐⭐ |
| GitHub Theme | GitHub 风格 | GitHub | ⭐⭐⭐⭐ |
| Material Theme | 扁平多彩 | Equinuscio | ⭐⭐⭐⭐ |

### 字体配置
推荐编程字体：

| 字体 | 特点 | 下载 |
|------|------|------|
| JetBrains Mono | 专为编程设计，辨识度高 | JetBrains.com |
| Fira Code | 连字效果，经典选择 | GitHub |
| Cascadia Code | 微软出品，现代感强 | GitHub |
| Source Code Pro | Adobe 出品，清晰简洁 | GitHub |
| Iosevka | 高度可定制 | GitHub |
| Hack | 等宽优化 | GitHub |
| Sarasa Gothic | 中文优化 | GitHub |

### settings.json 配置示例
\`\`\`json
{
    // 外观
    "workbench.colorTheme": "One Dark Pro",
    "workbench.iconTheme": "vscode-icons",
    "workbench.fontAliasing": "antialiased",
    "workbench.tree.indent": 16,
    "workbench.editor.tabSizing": "shrink",
    "workbench.editor.showTabs": "multiple",
    "workbench.startupEditor": "none",

    // 字体
    "editor.fontFamily": "JetBrains Mono, Cascadia Code, 'Sarasa Gothic SC', monospace",
    "editor.fontSize": 14,
    "editor.lineHeight": 22,
    "editor.fontWeight": "normal",
    "editor.fontLigatures": true,
    "editor.tabSize": 4,
    "editor.wordWrap": "on",
    "editor.wordWrapColumn": 120,

    // 编辑器行为
    "editor.formatOnSave": true,
    "editor.formatOnPaste": false,
    "editor.codeActionsOnSave": {
        "source.fixAll": "explicit"
    },
    "editor.rulers": [80, 100, 120],
    "editor.renderWhitespace": "boundary",
    "editor.renderControlCharacters": false,
    "editor.minimap.enabled": true,
    "editor.minimap.renderCharacters": false,
    "editor.minimap.maxColumn": 80,
    "editor.bracketPairColorization.enabled": true,
    "editor.guides.bracketPairs": "active",
    "editor.linkedEditing": true,
    "editor.suggestSelection": "first",
    "editor.tabCompletion": "on",

    // 终端
    "terminal.integrated.fontFamily": "JetBrains Mono",
    "terminal.integrated.fontSize": 13,
    "terminal.integrated.lineHeight": 1.2,
    "terminal.integrated.cursorBlinking": "smooth",
    "terminal.integrated.scrollback": 10000,

    // 文件
    "files.autoSave": "afterDelay",
    "files.autoSaveDelay": 1000,
    "files.exclude": {
        "**/.git": true,
        "**/.DS_Store": true,
        "**/node_modules": true,
        "**/__pycache__": true,
        "**/*.pyc": true
    },
    "files.watcherExclude": {
        "**/.git/objects/**": true,
        "**/.git/subtree-cache/**": true,
        "**/node_modules/**": true
    },

    // 搜索
    "search.exclude": {
        "**/node_modules": true,
        "**/bower_components": true,
        "**/*.code-search": true,
        "**/dist": true,
        "**/build": true
    },

    // Git
    "git.enableSmartCommit": true,
    "git.confirmSync": false,
    "git.autofetch": true,

    // Emmet
    "emmet.includeLanguages": {
        "javascript": "javascriptreact",
        "typescript": "typescriptreact"
    },

    // 工作台
    "workbench.autoRestoreWindows": "preserve",
    "window.restoreWindows": "preserve",
    "window.openFoldersInNewWindow": "off",

    // 安全
    "security.workspace.trust.startupPrompt": "never",
    "security.workspace.trust.untrustedFiles": "open",

    // 远程开发
    "remote.SSH.useLocalServer": false,
    "remote.SSH.enableDynamicForwarding": "auto",

    // 调试
    "debug.console.height": "30",
    "debug.inlineValues": true,

    // 性能
    "extensions.autoCheckUpdates": "onlyEnabledExtensions",
    "telemetry.telemetryLevel": "off",

    // 工作台颜色自定义
    "workbench.colorCustomizations": {
        "activityBar.background": "#1E2127",
        "activityBar.foreground": "#ABB2BF",
        "titleBar.activeBackground": "#1E2127",
        "titleBar.activeForeground": "#ABB2BF",
        "statusBar.background": "#1E2127",
        "statusBar.foreground": "#ABB2BF"
    }
}
\`\`\`

## ⌨️ 快捷键配置

### 常用快捷键
| 类别 | 快捷键 | 功能 |
|------|--------|------|
| 命令面板 | Ctrl+Shift+P | 打开命令面板 |
| 快速打开 | Ctrl+P | 快速打开文件 |
| 全局搜索 | Ctrl+Shift+F | 全局搜索 |
| 当前文件搜索 | Ctrl+F | 当前文件搜索 |
| 符号导航 | Ctrl+Shift+O | 跳转到符号 |
| 转到行 | Ctrl+G | 跳转到行号 |
| 切换标签页 | Ctrl+Tab | 切换标签页 |
| 分屏编辑 | Ctrl+\\ | 垂直分屏 |
| 关闭分屏 | Ctrl+W | 关闭当前标签 |
| 切换终端 | Ctrl+` | 切换终端 |
| 新建终端 | Ctrl+Shift+` | 新建终端 |
| 切换侧边栏 | Ctrl+B | 切换侧边栏 |
| 切换终端面板 | Ctrl+J | 切换底部面板 |
| 折叠区域 | Ctrl+Shift+[ | 折叠区域 |
| 展开区域 | Ctrl+Shift+] | 展开区域 |
| 注释 | Ctrl+/ | 行注释 |
| 块注释 | Shift+Alt+A | 块注释 |
| 格式化 | Shift+Alt+F | 格式化文档 |
| 多光标 | Alt+Click | 添加光标 |
| 列选择 | Shift+Alt+拖动 | 列选择 |
| 移动行 | Alt+↑/↓ | 移动当前行 |
| 复制行 | Shift+Alt+↑/↓ | 复制当前行 |

### macOS 对应快捷键
| 功能 | macOS 快捷键 |
|------|-------------|
| 命令面板 | Cmd+Shift+P |
| 快速打开 | Cmd+P |
| 全局搜索 | Cmd+Shift+F |
| 终端 | Ctrl+` |
| 注释 | Cmd+/ |
| 格式化 | Shift+Alt+F |
| 分屏 | Cmd+\\ |
| 侧边栏 | Cmd+B |
| 底部面板 | Cmd+J |

### 自定义快捷键
1. 打开快捷键设置：File → Preferences → Keyboard Shortcuts
2. 或使用命令面板搜索 "Keyboard Shortcuts"
3. 点击铅笔图标修改现有绑定
4. 或打开 keybindings.json 手动编辑：
\`\`\`json
// keybindings.json
[
    {
        "key": "ctrl+alt+o",
        "command": "editor.action.organizeImports",
        "when": "editorFocus"
    },
    {
        "key": "ctrl+alt+f",
        "command": "editor.action.formatDocument"
    },
    {
        "key": "alt+z",
        "command": "editor.action.toggleWordWrap"
    },
    {
        "key": "ctrl+shift+alt+l",
        "command": "workbench.view.extension.test",
        "args": "liveServer"
    }
]
\`\`\`

## 🔌 插件管理

### 插件安装方式
\`\`\`bash
# 命令行安装
code --install-extension ms-python.python
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint

# 查看已安装插件
code --list-extensions

# 卸载插件
code --uninstall-extension ms-python.python
\`\`\`

### 必装插件清单

#### 通用开发
| 插件 | ID | 功能 |
|------|----|------|
| ESLint | dbaeumer.vscode-eslint | JavaScript/TypeScript 代码检查 |
| Prettier | esbenp.prettier-vscode | 代码格式化 |
| GitLens | eamodio.gitlens | Git 增强 |
| Error Lens | usernamehw.errorlens | 错误/警告内联显示 |
| Path Intellisense | christian-kohler.path-intellisense | 路径补全 |
| Auto Rename Tag | formulahendry.auto-rename-tag | 自动重命名标签 |
| Bracket Pair Colorizer | coenjo.bracket-pair-colorizer | 括号配对色 |
| Peacock | johnpapa.vscode-peacock | 每个编辑器独特颜色 |

#### Python 开发
| 插件 | ID | 功能 |
|------|----|------|
| Python | ms-python.python | Python 核心支持 |
| Pylance | ms-python.vscode-pylance | 智能补全 |
| Jupyter | ms-toolsai.jupyter | Notebook 支持 |
| Ruff | charliermarsh.ruff | 代码检查/格式化 |
| Mypy | ms-python.mypy-type-checker | 类型检查 |
| Python Test Explorer | hrmiller87.python-test-explorer | 测试运行器 |

#### Java 开发
| 插件 | ID | 功能 |
|------|----|------|
| Language Support for Java | redhat.java | Java 语言支持 |
| Debugger for Java | vscjava.vscode-java-debug | Java 调试器 |
| Maven for Java | vscjava.vscode-maven | Maven 支持 |
| Spring Boot Tools | vmware.vscode-spring-boot | Spring Boot 支持 |
| Gradle for Java | vscjava.vscode-gradle | Gradle 支持 |

#### Web 前端
| 插件 | ID | 功能 |
|------|----|------|
| Volar | vue.volar | Vue 3 支持 |
| ESLint | dbaeumer.vscode-eslint | JS/TS 代码检查 |
| CSS Peek | pranaygp.vscode-css-peek | CSS 跳转定义 |
| HTML CSS Support | ecmel.vscode-html-css | CSS 支持 |
| Live Server | ritwickdey.liveserver | 实时预览 |
| IntelliSense for CSS | zxh404.vscode-postcss | CSS 变量提示 |
| Tailwind CSS | tailwindcss.intelliSense | Tailwind 支持 |

#### Docker/K8s
| 插件 | ID | 功能 |
|------|----|------|
| Docker | ms-azuretools.vscode-docker | Docker 支持 |
| Kubernetes | ms-kubernetes-tools.vscode-kubernetes-tools | K8s 支持 |
| YAML | redhat.vscode-yaml | YAML 支持 |

#### 主题/图标
| 插件 | ID | 功能 |
|------|----|------|
| One Dark Pro | binaryifgroup.vscode-extension-pack | 主题 |
| vscode-icons | vscode-icons-team.vscode-icons | 文件图标 |
| Material Icon Theme | pkief.material-icon-theme | 图标主题 |
| Dracula Theme | dracula.theme | 主题 |

### 推荐的 settings.json 插件配置
\`\`\`json
{
    // ESLint 配置
    "eslint.enable": true,
    "eslint.validate": ["javascript", "javascriptreact", "typescript", "typescriptreact"],
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": "explicit"
    },

    // Prettier 配置
    "prettier.singleQuote": true,
    "prettier.semi": true,
    "prettier.tabWidth": 4,
    "prettier.printWidth": 100,
    "prettier.trailingComma": "all",
    "[javascript]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "[typescript]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "[html]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "[css]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "[json]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "[python]": {
        "editor.defaultFormatter": "charliermarsh.ruff",
        "editor.formatOnSave": true
    },

    // Python 配置
    "python.defaultInterpreterPath": "${workspaceFolder}/venv/bin/python",
    "python.analysis.typeCheckingMode": "basic",
    "python.analysis.autoImportCompletions": true,
    "python.analysis.diagnosticMode": "workspace",

    // Pylance 配置
    "python.analysis.extraPaths": ["${workspaceFolder}/src"],
    "python.analysis.include": ["${workspaceFolder}"],
    "python.analysis.exclude": ["**/__pycache__", "**/.git", "**/node_modules"],

    // Java 配置
    "java.configuration.runtimes": [
        {
            "name": "JavaSE-17",
            "path": "/usr/lib/jvm/java-17-openjdk",
            "default": true
        }
    ],
    "java.project.sourcePaths": ["src/main/java"],
    "java.project.outputPath": "bin",
    "java.configuration.maven.userSettings": "/home/user/.m2/settings.xml",

    // GitLens 配置
    "gitlens.hovers.currentLine.over": "line",
    "gitlens.codeLens.enabled": true,

    // Docker 配置
    "docker.defaultRegistry": "docker.io",
    "docker.defaultNamespace": "library",

    // 终端配置
    "terminal.integrated.defaultProfile.linux": "bash",
    "terminal.integrated.defaultProfile.osx": "zsh",
    "terminal.integrated.defaultProfile.windows": "PowerShell",

    // Emmet 配置
    "emmet.triggerExpansionOnTab": true,
    "emmet.showSuggestionsAsSnippets": true
}
\`\`\`

## 🐛 调试配置

### launch.json 基础
VS Code 使用 launch.json 定义调试配置：

\`\`\`json
// .vscode/launch.json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Python: 当前文件",
            "type": "debugpy",
            "request": "launch",
            "program": "${file}",
            "console": "integratedTerminal",
            "justMyCode": true,
            "env": {
                "PYTHONPATH": "${workspaceFolder}/src"
            },
            "args": ["--verbose"]
        },
        {
            "name": "Python: Flask",
            "type": "debugpy",
            "request": "launch",
            "module": "flask",
            "args": ["run", "--host=0.0.0.0", "--port=5000"],
            "env": {
                "FLASK_APP": "app.py",
                "FLASK_ENV": "development"
            }
        },
        {
            "name": "Node.js: 当前文件",
            "type": "node",
            "request": "launch",
            "program": "${file}",
            "console": "integratedTerminal"
        },
        {
            "name": "Java: 调试当前文件",
            "type": "java",
            "request": "launch",
            "mainClass": "${fileBasenameNoExtension}",
            "projectName": "${workspaceFolderBasename}"
        },
        {
            "name": "C++: 当前文件",
            "type": "cppdbg",
            "request": "launch",
            "program": "${fileDirname}/${fileBasenameNoExtension}",
            "args": [],
            "stopAtEntry": false,
            "cwd": "${fileDirname}",
            "environment": [],
            "MIMode": "gdb",
            "miDebuggerPath": "/usr/bin/gdb",
            "preLaunchTask": "C/C++: Build active file"
        },
        {
            "name": "Chrome 调试",
            "type": "pwa-chrome",
            "request": "launch",
            "url": "http://localhost:3000",
            "webRoot": "${workspaceFolder}"
        },
        {
            "name": "附加到进程",
            "type": "debugpy",
            "request": "attach",
            "connect": {
                "host": "localhost",
                "port": 5678
            }
        }
    ]
}
\`\`\`

### tasks.json 编译任务
\`\`\`json
// .vscode/tasks.json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "Python: 运行测试",
            "type": "shell",
            "command": "${workspaceFolder}/venv/bin/python",
            "args": ["-m", "pytest", "tests/", "-v"],
            "group": "test",
            "problemMatcher": []
        },
        {
            "label": "npm: dev",
            "type": "npm",
            "script": "dev",
            "problemMatcher": [],
            "group": {
                "kind": "build",
                "isDefault": true
            }
        },
        {
            "label": "g++: 编译当前文件",
            "type": "shell",
            "command": "g++",
            "args": [
                "-g",
                "${file}",
                "-o",
                "${fileDirname}/${fileBasenameNoExtension}"
            ],
            "group": "build",
            "problemMatcher": ["$gcc"]
        },
        {
            "label": "Docker: 启动开发环境",
            "type": "shell",
            "command": "docker compose up -d",
            "group": "build",
            "options": {
                "cwd": "${workspaceFolder}"
            },
            "problemMatcher": []
        }
    ]
}
\`\`\`

## 🌐 Remote Development

### Remote SSH 配置
\`\`\`json
// 安装插件: Remote - SSH
// Cmd/Ctrl+Shift+P → "Remote-SSH: Connect to Host"

// ~/.ssh/config
Host dev-server
    HostName 192.168.1.100
    User devuser
    Port 22
    IdentityFile ~/.ssh/id_ed25519
    ForwardAgent yes

Host production
    HostName prod.example.com
    User deploy
    Port 2222
    IdentityFile ~/.ssh/id_rsa
\`\`\`

### Dev Containers
\`\`\`json
// .devcontainer/devcontainer.json
{
    "name": "Python Development",
    "image": "mcr.microsoft.com/devcontainers/python:1-3.12",
    "postCreateCommand": "pip install -r requirements.txt",
    "forwardPorts": [8080, 3000],
    "customizations": {
        "vscode": {
            "extensions": [
                "ms-python.python",
                "ms-python.vscode-pylance",
                "charliermarsh.ruff",
                "dbaeumer.vscode-eslint"
            ],
            "settings": {
                "python.defaultInterpreterPath": "/usr/local/bin/python",
                "editor.formatOnSave": true
            }
        }
    }
}
\`\`\`

### Dev Container 配合 Docker Compose
\`\`\`json
// .devcontainer/devcontainer.json
{
    "name": "Full Development Stack",
    "dockerComposeFile": "docker-compose.yml",
    "service": "app",
    "workspaceFolder": "/workspace",
    "forwardPorts": [3000, 5432, 6379],
    "customizations": {
        "vscode": {
            "extensions": [
                "ms-azuretools.vscode-docker",
                "ms-python.python"
            ]
        }
    }
}
\`\`\`

## 📁 项目级配置

### 工作区设置
\`\`\`json
// .vscode/settings.json（项目级配置，随项目共享）
{
    "editor.tabSize": 4,
    "editor.formatOnSave": true,
    "files.exclude": {
        "**/__pycache__": true,
        "**/*.pyc": true
    },
    "[python]": {
        "editor.defaultFormatter": "charliermarsh.ruff"
    },
    "python.linting.enabled": true,
    "python.linting.flake8Enabled": true,
    "python.linting.pylintEnabled": false
}
\`\`\`

### 推荐的项目结构
\`\`\`
my-project/
├── .vscode/
│   ├── settings.json      # 项目级设置
│   ├── launch.json        # 调试配置
│   └── tasks.json         # 任务配置
├── src/
├── tests/
├── docs/
├── .editorconfig
├── .eslintrc.json
├── .prettierrc
├── pyproject.toml
├── tsconfig.json
└── README.md
\`\`\`

### .editorconfig 统一团队配置
\`\`\`ini
root = true

[*]
indent_style = space
indent_size = 4
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.md]
trim_trailing_whitespace = false

[Makefile]
indent_style = tab
\`\`\`

## 🚀 性能优化

### 提升启动速度
1. 减少启动时加载的插件数量
2. 使用 profiles 为不同场景配置不同插件集
3. 排除大目录的文件监视（node_modules、.git 等）
4. 使用 SSD 存储

### 内存优化
1. 关闭不需要的文件监视
2. 使用 \`files.watcherExclude\` 排除大目录
3. 减少同时打开的编辑器数量
4. 定期清理扩展缓存

### 大文件优化
\`\`\`json
{
    "files.maxMemoryForLargeFilesMB": 4096,
    "editor.largeFileOptimizations": true,
    "editor.minimap.enabled": false,
    "editor.codeLens": false
}
\`\`\`

## ⚠️ 常见问题排查

### 插件相关
| 问题 | 解决方案 |
|------|----------|
| 插件加载慢 | 检查网络，使用代理或换镜像 |
| 插件冲突 | 使用命令面板 "Developer: Reload Window" |
| 插件无法安装 | 检查 VS Code 版本兼容性 |

### 调试相关
| 问题 | 解决方案 |
|------|----------|
| 断点不生效 | 确认 launch.json 配置正确 |
| 无法附加进程 | 检查端口是否被占用 |
| 调试器崩溃 | 重启 VS Code 或更新调试器 |

### 性能相关
| 问题 | 解决方案 |
|------|----------|
| 启动慢 | 减少扩展，排除大目录监视 |
| 卡顿 | 关闭 minimap、codeLens 等特性 |
| 内存占用高 | 重启 VS Code，检查扩展内存 |

## ✅ 配置检查清单
- [ ] 主题和字体已配置
- [ ] settings.json 已优化
- [ ] 常用快捷键已自定义
- [ ] 必装插件已安装
- [ ] 语言特定配置已完成（Python/Java/Node.js 等）
- [ ] launch.json 调试配置已创建
- [ ] tasks.json 编译任务已配置
- [ ] Remote Development 已配置
- [ ] 项目级配置已设置
- [ ] .editorconfig 已创建（团队协作）

## 🎯 练习任务
1. 配置 One Dark Pro 主题 + JetBrains Mono 字体 + 连字效果
2. 安装并配置 ESLint + Prettier，实现保存自动格式化
3. 为 Python 项目配置完整的 launch.json 调试配置
4. 使用 Remote SSH 连接到远程服务器开发
5. 创建 Dev Container 配置，实现一键开发环境
6. 配置多光标编辑、列选择等高级编辑功能`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [99, 165, 166],
                createdAt: Date.now() - 22 * 86400000,
                updatedAt: Date.now() - 22 * 86400000
            },