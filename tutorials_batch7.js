            {
                id: 1611,
                title: 'Java 环境与工具',
                summary: 'Java 开发环境完整指南：JDK 多版本管理、Maven/Gradle 构建工具、IDE 配置、常用开发工具链。',
                content: `# Java 环境与工具

## 🎯 学习目标
- 掌握 JDK 多版本管理（SDKMAN、jenv）
- 学会配置 Maven 和 Gradle 构建工具
- 掌握 IntelliJ IDEA 和 VS Code 的 Java 开发配置
- 理解 Java 项目的标准目录结构
- 学会使用 JShell、jcmd、jmap 等诊断工具
- 了解 Spring Boot 开发环境配置

## 📋 Java 工具生态总览

| 类别 | 工具 | 用途 | 推荐指数 |
|------|------|------|----------|
| JDK | Oracle JDK | 官方实现 | ⭐⭐⭐⭐ |
| JDK | Eclipse Temurin | OpenJDK 发行版 | ⭐⭐⭐⭐⭐ |
| JDK | GraalVM | 高性能 JDK | ⭐⭐⭐⭐ |
| 版本管理 | SDKMAN | 多版本管理 | ⭐⭐⭐⭐⭐ |
| 版本管理 | jenv | 轻量版本管理 | ⭐⭐⭐ |
| 构建工具 | Maven | 传统构建 | ⭐⭐⭐⭐⭐ |
| 构建工具 | Gradle | 现代构建 | ⭐⭐⭐⭐⭐ |
| IDE | IntelliJ IDEA | 专业 Java IDE | ⭐⭐⭐⭐⭐ |
| IDE | VS Code | 轻量编辑器 | ⭐⭐⭐⭐ |
| 调试 | Arthas | 在线诊断 | ⭐⭐⭐⭐⭐ |
| 性能 | JProfiler/VisualVM | 性能分析 | ⭐⭐⭐⭐ |

## ☕ JDK 安装与版本管理

### JDK 发行版选择

| 发行版 | 特点 | 下载地址 |
|--------|------|----------|
| Oracle JDK | 官方，商用需注意许可 | oracle.com/java |
| Eclipse Temurin | 社区维护，推荐 | adoptium.net |
| Amazon Corretto | AWS 维护，免费 | corretto.github.io |
| Azul Zulu | 多平台支持 | azul.com |
| BellSoft Liberica | 含 JavaFX | bell-sw.com |
| GraalVM | 高性能 AOT 编译 | graalvm.org |

### SDKMAN 管理多版本（推荐）

#### 安装 SDKMAN
\`\`\`bash
# 安装 SDKMAN
curl -s "https://get.sdkman.io" | bash

# 配置到 ~/.zshrc
source "$HOME/.sdkman/bin/sdkman-init.sh"

# Windows 用户使用 Git Bash 或 WSL
\`\`\`

#### SDKMAN 常用命令
\`\`\`bash
# 列出可用 JDK 版本
sdk list java

# 安装 JDK 17 (LTS)
sdk install java 17.0.10-tem

# 安装 JDK 21 (LTS)
sdk install java 21.0.2-tem

# 安装 JDK 8
sdk install java 8.0.402-tem

# 查看已安装版本
sdk current java

# 切换版本
sdk use java 17.0.10-tem

# 设置默认版本
sdk default java 17.0.10-tem

# 在当前目录创建 .sdkmanrc
# 内容: java=17.0.10-tem
# 进入目录自动切换

# 卸载版本
sdk uninstall java 8.0.402-tem

# 安装其他工具
sdk install maven
sdk install gradle
sdk install kotlin
sdk install springboot
\`\`\`

### 手动安装 JDK

#### macOS
\`\`\`bash
# 使用 Homebrew
brew install openjdk@17

# 创建符号链接
sudo ln -sfn $(brew --prefix openjdk@17)/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk-17.jdk

# 配置 JAVA_HOME
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export PATH="$JAVA_HOME/bin:$PATH"
\`\`\`

#### Linux
\`\`\`bash
# Ubuntu
sudo apt install -y openjdk-17-jdk openjdk-17-jre

# CentOS
sudo dnf install -y java-17-openjdk java-17-openjdk-devel

# 配置环境变量
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export PATH="$JAVA_HOME/bin:$PATH"

# 设置默认版本
sudo update-alternatives --config java
\`\`\`

#### Windows
\`\`\`
1. 访问 adoptium.net 下载 .msi 安装包
2. 运行安装程序，默认路径安装
3. 配置环境变量：
   JAVA_HOME = C:\Program Files\Eclipse Adoptium\jdk-17.0.10.7-hotspot
   Path 添加 %JAVA_HOME%\bin
\`\`\`

### 验证安装
\`\`\`bash
java -version
# openjdk version "17.0.10" 2024-01-16
# OpenJDK Runtime Environment Temurin-17.0.10+7 (build 17.0.10+7)
# OpenJDK 64-Bit Server VM Temurin-17.0.10+7 (build 17.0.10+7, mixed mode)

javac -version
# javac 17.0.10

# JShell (REPL)
jshell
jshell> int x = 42;
jshell> System.out.println(x);
jshell> /exit
\`\`\`

## 🏗️ Maven 配置

### 安装 Maven
\`\`\`bash
# SDKMAN 方式
sdk install maven

# Homebrew (macOS)
brew install maven

# 手动安装
cd /opt
wget https://dlcdn.apache.org/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.tar.gz
tar -xzf apache-maven-3.9.6-bin.tar.gz
ln -s /opt/apache-maven-3.9.6 /opt/maven

# 配置环境变量
export MAVEN_HOME=/opt/maven
export PATH="$MAVEN_HOME/bin:$PATH"

# 验证
mvn --version
# Apache Maven 3.9.6
\`\`\`

### Maven 核心配置（settings.xml）
\`\`\`xml
<!-- ~/.m2/settings.xml -->
<settings xmlns="http://maven.apache.org/SETTINGS/1.0.0">
  
    <!-- 本地仓库路径 -->
    <localRepository>${user.home}/.m2/repository</localRepository>
    
    <!-- 国内镜像 -->
    <mirrors>
        <mirror>
            <id>aliyun</id>
            <mirrorOf>central</mirrorOf>
            <name>阿里云镜像</name>
            <url>https://maven.aliyun.com/repository/central</url>
        </mirror>
        <mirror>
            <id>huawei</id>
            <mirrorOf>central</mirrorOf>
            <name>华为云镜像</name>
            <url>https://repo.huaweicloud.com/repository/maven/</url>
        </mirror>
    </mirrors>
    
    <!-- 仓库配置 -->
    <profiles>
        <profile>
            <id>default</id>
            <repositories>
                <repository>
                    <id>central</id>
                    <url>https://repo1.maven.org/maven2</url>
                    <releases><enabled>true</enabled></releases>
                    <snapshots><enabled>false</enabled></snapshots>
                </repository>
                <repository>
                    <id>aliyun</id>
                    <url>https://maven.aliyun.com/repository/public</url>
                </repository>
            </repositories>
            <pluginRepositories>
                <pluginRepository>
                    <id>aliyun-plugin</id>
                    <url>https://maven.aliyun.com/repository/public</url>
                </pluginRepository>
            </pluginRepositories>
        </profile>
    </profiles>
    
    <activeProfiles>
        <activeProfile>default</activeProfile>
    </activeProfiles>
    
    <!-- 服务器认证 -->
    <servers>
        <server>
            <id>releases</id>
            <username>deploy</username>
            <password>password</password>
        </server>
    </servers>
</settings>
\`\`\`

### Maven 常用命令
\`\`\`bash
# 生命周期命令
mvn compile          # 编译
mvn test             # 运行测试
mvn package          # 打包（.jar/.war）
mvn install          # 安装到本地仓库
mvn deploy           # 部署到远程仓库
mvn clean            # 清理构建产物

# 常用选项
mvn clean package -DskipTests           # 跳过测试打包
mvn clean package -P prod               # 使用 prod profile
mvn dependency:tree                     # 查看依赖树
mvn dependency:analyze                  # 分析依赖
mvn help:effective-pom                  # 查看 effective pom
mvn versions:display-dependency-updates # 检查依赖更新
mvn spring-boot:run                     # 运行 Spring Boot

# 生成项目
mvn archetype:generate \\
    -DgroupId=com.example \\
    -DartifactId=demo-app \\
    -Dversion=1.0.0 \\
    -Dpackage=com.example.demo
\`\`\`

### pom.xml 示例
\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
        <relativePath/>
    </parent>
    
    <groupId>com.example</groupId>
    <artifactId>demo-app</artifactId>
    <version>1.0.0</version>
    <name>demo-app</name>
    <description>示例 Spring Boot 应用</description>
    
    <properties>
        <java.version>17</java.version>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>
    
    <dependencies>
        <!-- Spring Boot Starters -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        
        <!-- Database -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>com.h2database</groupId>
            <artifactId>h2</artifactId>
            <scope>runtime</scope>
        </dependency>
        
        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        
        <!-- Test -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>
    
    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
\`\`\`

## 🌊 Gradle 配置

### 安装 Gradle
\`\`\`bash
# SDKMAN
sdk install gradle

# Homebrew
brew install gradle

# 手动
cd /opt
wget https://services.gradle.org/distributions/gradle-8.5-bin.zip
unzip gradle-8.5-bin.zip
ln -s /opt/gradle-8.5 /opt/gradle

export GRADLE_HOME=/opt/gradle
export PATH="$GRADLE_HOME/bin:$PATH"

# 验证
gradle --version
\`\`\`

### Gradle Wrapper（推荐每个项目使用）
\`\`\`bash
# 在项目中生成 Gradle Wrapper
gradle wrapper --gradle-version 8.5

# Wrapper 文件
# gradlew      - Unix 启动脚本
# gradlew.bat  - Windows 启动脚本
# gradle/wrapper/gradle-wrapper.jar
# gradle/wrapper/gradle-wrapper.properties

# 使用 Wrapper（无需全局安装 Gradle）
./gradlew build
./gradlew test
./gradlew bootRun  # Spring Boot
\`\`\`

### build.gradle.kts 示例（Kotlin DSL）
\`\`\`kotlin
plugins {
    java
    org.springframework.boot version "3.2.0"
    io.spring.dependency-management version "1.1.4"
}

group = "com.example"
version = "1.0.0"

java {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
}

repositories {
    mavenCentral()
    maven { url = uri("https://maven.aliyun.com/repository/public") }
}

dependencies {
    implementation("org.springframework.boot:spring-boot-starter-web")
    implementation("org.springframework.boot:spring-boot-starter-data-jpa")
    implementation("org.springframework.boot:spring-boot-starter-validation")
    runtimeOnly("com.mysql:mysql-connector-j")
    compileOnly("org.projectlombok:lombok")
    annotationProcessor("org.projectlombok:lombok")
    testImplementation("org.springframework.boot:spring-boot-starter-test")
}

tasks.withType<JavaCompile> {
    options.encoding = "UTF-8"
}

tasks.test {
    useJUnitPlatform()
}
\`\`\`

### Gradle 常用命令
\`\`\`bash
# 构建
./gradlew build

# 清理
./gradlew clean

# 运行
./gradlew bootRun

# 查看依赖
./gradlew dependencies

# 查看依赖树
./gradlew dependencyInsight --dependency spring-boot-starter-web

# 检查过期依赖
./gradlew dependencyUpdate

# 生成项目
./gradlew init --type java-application
\`\`\`

## 💻 IDE 配置

### IntelliJ IDEA（推荐）

#### 安装与激活
1. 访问 jetbrains.com/idea 下载
2. Community 版免费，Professional 版需付费或申请开源/学生许可
3. 学生使用教育邮箱可免费使用 Professional

#### 推荐插件
| 插件 | 功能 |
|------|------|
| Lombok | Lombok 支持 |
| Key Promoter X | 快捷键提示 |
| Rainbow Brackets | 彩虹括号 |
| .ignore | .gitignore 管理 |
| Maven Helper | Maven 依赖管理 |
| SonarLint | 代码质量 |
| HTTP Client | HTTP 请求工具 |
| Database Tools | 数据库浏览 |

#### IDEA 推荐设置
| 设置项 | 推荐值 |
|--------|--------|
| 缩进 | 4 空格 |
| JDK | 17 |
| Maven | 使用项目 Wrapper |
| 自动导入 | 开启 |
| 代码格式化 | 保存时自动 |
| 注释 | 单行 //，块注释 /* */ |
| 编码 | UTF-8 |

#### IDEA 常用快捷键
| 快捷键 | 功能 |
|--------|------|
| Double Shift | 全局搜索 |
| Ctrl+N | 按类名搜索 |
| Ctrl+Shift+N | 按文件名搜索 |
| Ctrl+Alt+Shift+N | 按符号搜索 |
| Ctrl+B | 跳转到定义 |
| Ctrl+Alt+B | 跳转到实现 |
| Ctrl+Alt+M | 提取方法 |
| Ctrl+Alt+V | 提取变量 |
| Ctrl+Alt+L | 格式化代码 |
| Ctrl+/ | 行注释 |
| Ctrl+D | 复制当前行 |
| Ctrl+Shift+Up/Down | 移动语句 |
| Ctrl+Alt+O | 优化导入 |
| Shift+F6 | 重命名 |
| Ctrl+Alt+T | 环绕（try/catch 等） |
| Ctrl+Shift+F8 | 调试模式 |

### VS Code Java 开发配置

#### 必装插件
| 插件 | ID | 功能 |
|------|----|------|
| Language Support for Java | redhat.java | Java 语言支持 |
| Debugger for Java | vscjava.vscode-java-debug | Java 调试器 |
| Maven for Java | vscjava.vscode-maven | Maven 支持 |
| Spring Boot Tools | vmware.vscode-spring-boot | Spring Boot 支持 |
| Gradle for Java | vscjava.vscode-gradle | Gradle 支持 |
| Test Runner for Java | vscjava.vscode-java-test | 测试运行 |
| Project Manager for Java | vscjava.vscode-java-dependency | 依赖管理 |

#### settings.json 配置
\`\`\`json
{
    // Java 配置
    "java.configuration.runtimes": [
        {
            "name": "JavaSE-17",
            "path": "/path/to/jdk-17",
            "default": true
        },
        {
            "name": "JavaSE-21",
            "path": "/path/to/jdk-21"
        }
    ],
    "java.project.sourcePaths": ["src/main/java"],
    "java.project.outputPath": "bin",
    "java.project.referencedLibraries": [
        "lib/**/*.jar"
    ],
    
    // Maven 配置
    "java.configuration.maven.userSettings": "/home/user/.m2/settings.xml",
    "java.configuration.maven.globalSettings": "/path/to/global-settings.xml",
    "java.import.maven.enabled": true,
    
    // 格式化
    "[java]": {
        "editor.defaultFormatter": "redhat.java",
        "editor.tabSize": 4
    },
    
    // 调试
    "java.debug.settings.vmArgs": "-Xmx2g",
    "java.debug.settings.console": "integratedTerminal",
    
    // 测试
    "java.test.config": {
        "workingDirectory": "${workspaceFolder}"
    }
}
\`\`\`

## 📁 Java 项目结构

### Maven 标准目录结构
\`\`\`
my-project/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/app/
│   │   │       ├── Application.java
│   │   │       ├── controller/
│   │   │       ├── service/
│   │   │       ├── repository/
│   │   │       ├── entity/
│   │   │       ├── dto/
│   │   │       ├── config/
│   │   │       └── exception/
│   │   ├── resources/
│   │   │   ├── application.yml
│   │   │   ├── application-dev.yml
│   │   │   ├── application-prod.yml
│   │   │   ├── mapper/
│   │   │   └── static/
│   │   └── assembly/
│   │       └── bin/
│   └── test/
│       ├── java/
│       │   └── com/example/app/
│       │       ├── ApplicationTests.java
│       │       ├── service/
│       │       └── controller/
│       └── resources/
│           └── schema.sql
└── .mvn/
    └── wrapper/
\`\`\`

### Spring Boot 第一个项目
\`\`\`java
// Application.java
package com.example.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
public class Application {
    
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
    
    @GetMapping("/")
    public String hello() {
        return "Hello, Java!";
    }
    
    @GetMapping("/api/info")
    public java.util.Map<String, Object> info() {
        return java.util.Map.of(
            "name", "My App",
            "version", "1.0.0",
            "java", System.getProperty("java.version")
        );
    }
}
\`\`\`

### application.yml 配置
\`\`\`yaml
server:
  port: 8080
  servlet:
    context-path: /

spring:
  application:
    name: my-app
  datasource:
    url: jdbc:mysql://localhost:3306/mydb?useSSL=false&serverTimezone=Asia/Shanghai
    username: root
    password: root123
    driver-class-name: com.mysql.cj.jdbc.Driver
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true

logging:
  level:
    com.example.app: DEBUG
    org.hibernate.SQL: DEBUG
\`\`\`

## 🔧 Java 诊断工具

### JShell（REPL）
\`\`\`bash
jshell
jshell> var list = java.util.List.of(1, 2, 3);
jshell> System.out.println(list);
jshell> /help
jshell> /exit
\`\`\`

### JVM 诊断命令
\`\`\`bash
# 查看 Java 进程
jps -l

# 查看 JVM 参数
jinfo <pid>

# 查看内存使用
jmap -heap <pid>
jmap -histo:live <pid>

# 生成堆转储
jmap -dump:format=b,file=heap_dump.hprof <pid>

# 查看线程信息
jstack <pid>
jstack -l <pid>  # 含锁信息

# 实时监控
jstat -gc <pid> 1000 10  # GC 统计
jstat -gccapacity <pid>  # 内存池容量
\`\`\`

### Arthas（阿里巴巴开源诊断工具）
\`\`\`bash
# 下载
curl -O https://arthas.aliyun.com/arthas-boot.jar

# 运行
java -jar arthas-boot.jar

# 常用命令
arthas> dashboard         # 仪表盘
arthas> thread            # 线程状态
arthas> jvm               # JVM 信息
arthas> logger            # 日志配置
arthas> watch             # 方法调用监控
arthas> trace             # 方法调用链追踪
arthas> stack             # 方法调用栈
arthas> retransform      # 热更新代码
\`\`\`

### VisualVM（性能分析）
1. 运行 jvisualvm 启动
2. 连接本地或远程 JVM
3. 查看 CPU/内存/线程
4. 分析堆转储和性能快照

## ⚠️ 常见问题排查

### 安装问题
| 问题 | 解决方案 |
|------|----------|
| JAVA_HOME 未设置 | 配置环境变量指向 JDK 根目录 |
| 版本冲突 | 使用 SDKMAN 或 jenv 管理 |
| Maven 下载慢 | 配置阿里云/华为云镜像 |
| IDEA 找不到 JDK | Project Structure → SDKs 添加 |

### 构建问题
| 问题 | 解决方案 |
|------|----------|
| 依赖冲突 | mvn dependency:tree 分析 |
| 编译错误 | 确认 JDK 版本匹配 |
| Lombok 不生效 | 安装 Lombok 插件并启用注解处理 |
| 资源文件找不到 | 检查 target/classes 目录 |

### 运行问题
| 问题 | 解决方案 |
|------|----------|
| 端口冲突 | server.port 修改 |
| 数据库连接失败 | 检查数据库服务和配置 |
| 内存溢出 | -Xmx 调整 JVM 参数 |
| 编码问题 | 确认 file.encoding=UTF-8 |

## ✅ 配置检查清单
- [ ] JDK 17 已安装并设为默认
- [ ] JAVA_HOME 环境变量已配置
- [ ] PATH 已包含 JDK bin 目录
- [ ] Maven 已安装并配置阿里云镜像
- [ ] Gradle 已安装或使用 Wrapper
- [ ] IntelliJ IDEA 已配置 JDK 和 Maven
- [ ] VS Code Java 插件已安装
- [ ] 第一个 Spring Boot 项目已运行
- [ ] 掌握 JVM 基本诊断命令

## 🎯 练习任务
1. 使用 SDKMAN 安装 JDK 8/11/17，在不同项目中切换版本
2. 用 Maven 创建 Spring Boot 项目，实现 CRUD REST API
3. 用 Gradle 重构同一个项目，对比两种构建工具的差异
4. 配置 IntelliJ IDEA 的 Lombok 支持，简化实体类代码
5. 使用 Arthas 诊断一个运行中的 Spring Boot 应用
6. 编写 JUnit 5 单元测试，覆盖率达到 80%`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 15,
                tagIds: [168, 180, 165],
                createdAt: Date.now() - 17 * 86400000,
                updatedAt: Date.now() - 17 * 86400000
            },