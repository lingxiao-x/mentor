const fs = require('fs');

// ===== Helper: escape content for template literal =====
function escapeForTemplateLiteral(str) {
    return str
        .replace(/\\/g, '\\\\')
        .replace(/`/g, '\\`')
        .replace(/\$/g, '\\$');
}

// ===== STEP 1: Read and fix batch files =====
function extractAndFixBatch(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');
    
    // Find the tutorial object
    for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();
        
        if (trimmed === '{' && i + 1 < lines.length) {
            const nextTrimmed = lines[i + 1].trim();
            const idMatch = nextTrimmed.match(/^id:\s*(\d+)/);
            if (!idMatch) continue;
            
            let depth = 0;
            let inTemplate = false;
            let startLine = i;
            
            for (let j = i; j < lines.length; j++) {
                const line = lines[j];
                
                for (let c = 0; c < line.length; c++) {
                    const ch = line[c];
                    
                    if (inTemplate) {
                        if (ch === '\\' && c + 1 < line.length) {
                            c++;
                            continue;
                        }
                        if (ch === '`') {
                            inTemplate = false;
                        }
                    } else {
                        if (ch === '`') {
                            inTemplate = true;
                            continue;
                        }
                        if (ch === '{') depth++;
                        if (ch === '}') depth--;
                    }
                }
                
                if (depth <= 0 && j > startLine) {
                    const tutorialText = lines.slice(startLine, j + 1).join('\n');
                    const id = parseInt(idMatch[1]);
                    
                    // Fix the content section: escape backslashes, backticks, dollar signs
                    const contentRegex = /content:\s*`([\s\S]*?)`\s*,\s*difficulty/;
                    const match = tutorialText.match(contentRegex);
                    if (match) {
                        const originalContent = match[1];
                        const escapedContent = escapeForTemplateLiteral(originalContent);
                        const fixedText = tutorialText.replace(contentRegex, 
                            'content: `' + escapedContent + '`,' + match[0].substring(match[0].indexOf('difficulty')));
                        return { id, text: fixedText };
                    }
                    return { id, text: tutorialText };
                }
            }
        }
    }
    return null;
}

const batchFiles = [
    'tutorials_batch1.js', 'tutorials_batch2.js', 'tutorials_batch3.js',
    'tutorials_batch4.js', 'tutorials_batch5.js', 'tutorials_batch6.js',
    'tutorials_batch7.js', 'tutorials_batch8.js', 'tutorials_batch9.js',
    'tutorials_batch10.js',
];

const batchTutorials = {};
for (const file of batchFiles) {
    const result = extractAndFixBatch('/workspace/' + file);
    if (result) {
        batchTutorials[result.id] = result.text;
        console.log('Batch tutorial ' + result.id + ': ' + result.text.split('\n').length + ' lines ✓');
    } else {
        console.log('WARNING: Could not extract from ' + file);
    }
}

// ===== STEP 2: Read store.js and extract data =====
const storeContent = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const storeLines = storeContent.split('\n');

// Extract tutorials using backtick-aware parser
function extractTutorialsFromStore() {
    const tutorials = {};
    
    for (let i = 0; i < storeLines.length; i++) {
        const trimmed = storeLines[i].trim();
        
        if (trimmed === '{' && i + 1 < storeLines.length) {
            const nextTrimmed = storeLines[i + 1].trim();
            const idMatch = nextTrimmed.match(/^id:\s*(\d+)/);
            if (!idMatch) continue;
            
            const id = parseInt(idMatch[1]);
            let depth = 0;
            let inTemplate = false;
            let startLine = i;
            
            for (let j = i; j < storeLines.length; j++) {
                const line = storeLines[j];
                
                for (let c = 0; c < line.length; c++) {
                    const ch = line[c];
                    
                    if (inTemplate) {
                        if (ch === '\\' && c + 1 < line.length) {
                            c++;
                            continue;
                        }
                        if (ch === '`') {
                            inTemplate = false;
                        }
                    } else {
                        if (ch === '`') {
                            inTemplate = true;
                            continue;
                        }
                        if (ch === '{') depth++;
                        if (ch === '}') depth--;
                    }
                }
                
                if (depth <= 0 && j > startLine) {
                    if (!tutorials[id]) {
                        tutorials[id] = storeLines.slice(startLine, j + 1).join('\n');
                    }
                    break;
                }
            }
        }
    }
    
    return tutorials;
}

const allStoreTutorials = extractTutorialsFromStore();
console.log('Total tutorials in store.js: ' + Object.keys(allStoreTutorials).length);

// Filter: keep only non-1601-1614 tutorials, skip errorLog entries
const replaceIds = new Set([1601, 1602, 1603, 1604, 1605, 1610, 1611, 1612, 1613, 1614]);
const originalTutorials = {};

for (const [id, content] of Object.entries(allStoreTutorials)) {
    const numId = parseInt(id);
    if (!replaceIds.has(numId) && !(numId >= 2000 && numId < 3000)) {
        originalTutorials[numId] = content;
    }
}
console.log('Original tutorials to keep: ' + Object.keys(originalTutorials).length);

// ===== STEP 3: Extract header and methods =====
// parentCategories
let pcStart = -1, pcEnd = -1, pcDepth = 0;
for (let i = 0; i < storeLines.length; i++) {
    if (storeLines[i].trim().startsWith('parentCategories: [')) {
        pcStart = i;
        pcDepth = 0;
        for (let j = i; j < storeLines.length; j++) {
            for (const ch of storeLines[j]) {
                if (ch === '[') pcDepth++;
                if (ch === ']') pcDepth--;
            }
            if (pcDepth <= 0 && j > i) { pcEnd = j; break; }
        }
        break;
    }
}
const parentCategoryLines = storeLines.slice(pcStart, pcEnd + 1);

// categories
let catStart = -1, catEnd = -1, catDepth = 0;
for (let i = 0; i < storeLines.length; i++) {
    if (storeLines[i].trim().startsWith('categories: [')) {
        catStart = i;
        catDepth = 0;
        for (let j = i; j < storeLines.length; j++) {
            for (const ch of storeLines[j]) {
                if (ch === '[') catDepth++;
                if (ch === ']') catDepth--;
            }
            if (catDepth <= 0 && j > i) { catEnd = j; break; }
        }
        break;
    }
}
const categoryLines = storeLines.slice(catStart, catEnd + 1);

// tags (first occurrence)
let tagStart = -1, tagEnd = -1, tagDepth = 0, tagCount = 0;
for (let i = 0; i < storeLines.length; i++) {
    if (storeLines[i].trim().startsWith('tags: [')) {
        tagCount++;
        if (tagCount === 1) {
            tagStart = i;
            tagDepth = 0;
            for (let j = i; j < storeLines.length; j++) {
                for (const ch of storeLines[j]) {
                    if (ch === '[') tagDepth++;
                    if (ch === ']') tagDepth--;
                }
                if (tagDepth <= 0 && j > i) { tagEnd = j; break; }
            }
            break;
        }
    }
}
const tagLines = storeLines.slice(tagStart, tagEnd + 1);

// Methods: from load() to the end
let methodStart = -1;
for (let i = 0; i < storeLines.length; i++) {
    if (storeLines[i].trim().startsWith('load()')) {
        methodStart = i;
        break;
    }
}
const methodLines = storeLines.slice(methodStart);

console.log('Header: ' + (pcEnd - pcStart + catEnd - catStart + tagEnd - tagStart + 3) + ' lines total');
console.log('Methods: ' + methodLines.length + ' lines');

// ===== STEP 4: Create errorLogs =====
const errorLogEntries = [
    { id: 2001, title: 'Python 缩进错误', errorMessage: 'IndentationError: expected an indented block', solution: '使用 4 个空格缩进，不要混用 Tab 和空格。IDE 设置自动缩进。', severity: 'HIGH', noteId: 1001 },
    { id: 2002, title: 'Python 可变默认参数陷阱', errorMessage: '函数默认参数使用可变对象导致的共享问题', solution: '使用 None 作为默认值，在函数体内创建新对象。', severity: 'HIGH', noteId: 1001 },
    { id: 2003, title: 'Python GIL 锁问题', errorMessage: '多线程性能不佳，CPU 密集型程序卡顿', solution: '使用 multiprocessing 或 asyncio 替代多线程。', severity: 'MEDIUM', noteId: 1001 },
    { id: 2101, title: 'Git 合并冲突', errorMessage: 'CONFLICT (content): Merge conflict in ...', solution: '手动编辑冲突文件，解决冲突后 git add 和 git commit。', severity: 'HIGH', noteId: 1002 },
    { id: 2102, title: 'Git rebase 中断', errorMessage: 'Rebase 在合并过程中暂停', solution: '解决冲突后执行 git rebase --continue。', severity: 'MEDIUM', noteId: 1002 },
    { id: 2103, title: 'Git 分支管理混乱', errorMessage: '分支过多，难以追踪', solution: '使用 Git Flow 或 GitHub Flow 规范，定期清理已合并分支。', severity: 'LOW', noteId: 1002 },
    { id: 2104, title: 'VS Code 插件冲突', errorMessage: '多个插件功能重复或冲突', solution: '禁用不需要的插件，使用 Extension Pack 管理。', severity: 'LOW', noteId: 1004 },
    { id: 2105, title: 'VS Code 终端字体乱码', errorMessage: '终端中文字符显示为乱码', solution: '安装 Nerd Font 或 Powerline 字体，更新终端配置。', severity: 'LOW', noteId: 1004 },
    { id: 2106, title: 'VS Code 调试器无法连接', errorMessage: '调试时出现连接超时错误', solution: '检查 launch.json 配置，确认端口正确，重启调试会话。', severity: 'MEDIUM', noteId: 1004 },
    { id: 2107, title: 'Docker 容器无法启动', errorMessage: 'Error response from daemon: driver failed', solution: '检查端口冲突、镜像是否完整、资源限制设置。', severity: 'HIGH', noteId: 1005 },
    { id: 2108, title: 'Docker 镜像拉取失败', errorMessage: 'pull access denied or repository not found', solution: '检查镜像名称、登录权限、网络连接。', severity: 'HIGH', noteId: 1005 },
    { id: 2201, title: 'pip 安装速度慢', errorMessage: 'pip install 下载速度过慢', solution: '配置国内镜像源：pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple', severity: 'LOW', noteId: 1001 },
    { id: 2202, title: 'Node.js 版本不兼容', errorMessage: 'SyntaxError: Unsupported syntax', solution: '使用 nvm 切换到兼容版本，检查 package.json 的 engines 字段。', severity: 'MEDIUM', noteId: 1003 },
    { id: 2203, title: 'npm install 失败', errorMessage: 'npm ERR! code ERESOLVE', solution: '删除 node_modules 和 package-lock.json 后重新安装，或使用 --legacy-peer-deps。', severity: 'MEDIUM', noteId: 1003 },
    { id: 2204, title: 'Java 内存溢出', errorMessage: 'OutOfMemoryError: Java heap space', solution: '增加 JVM 内存：-Xms512m -Xmx2048m，分析内存泄漏。', severity: 'HIGH', noteId: 1006 },
    { id: 2205, title: 'MySQL 连接超时', errorMessage: ' Communications link failure', solution: '检查网络连接、MySQL 服务状态、端口是否开放。', severity: 'HIGH', noteId: 1007 },
];

function formatErrorLog(entry) {
    return `            {
                id: ${entry.id},
                title: '${entry.title}',
                errorMessage: '${entry.errorMessage}',
                solution: '${entry.solution}',
                severity: '${entry.severity}',
                noteId: ${entry.noteId},
                createdAt: Date.now() - ${Math.floor(Math.random() * 30)} * 86400000,
                updatedAt: Date.now() - ${Math.floor(Math.random() * 10)} * 86400000
            }`;
}

const errorLogFormatted = errorLogEntries.map(formatErrorLog).join(',\n');

// ===== STEP 5: Build final store.js =====
const output = [];

output.push('const Store = {');
output.push('    DB_KEY: \'mentor_data\',');
output.push('    VERSION: \'1.8\',');
output.push('');
output.push('    defaultData: () => ({');
output.push('        version: Store.VERSION,');

output.push(parentCategoryLines.join('\n'));
output.push('');
output.push(categoryLines.join('\n'));
output.push('');
output.push(tagLines.join('\n'));
output.push('');

output.push('        notes: [');

// Add original tutorials
const origIds = Object.keys(originalTutorials).map(Number).sort((a, b) => a - b);
for (const id of origIds) {
    const tut = originalTutorials[id];
    output.push('            ' + tut.split('\n').join('\n            '));
    output.push('            ,');
}

// Add batch tutorials
const orderedIds = [1601, 1602, 1603, 1604, 1605, 1610, 1611, 1612, 1613, 1614];
for (const id of orderedIds) {
    if (batchTutorials[id]) {
        output.push('            ' + batchTutorials[id].split('\n').join('\n            '));
        output.push('            ,');
    }
}

output.push('        ],');
output.push('');

// errorLogs
output.push('        errorLogs: [');
output.push(errorLogFormatted);
output.push('        ],');
output.push('');

// meta + }),
output.push('        meta: {');
output.push('            createdAt: Date.now(),');
output.push('            updatedAt: Date.now()');
output.push('        }');
output.push('    }),');
output.push('');

// Methods
output.push(methodLines.join('\n'));

// Write
const outputStr = output.join('\n');
fs.writeFileSync('/workspace/js/store.js', outputStr, 'utf-8');
console.log('\nNew store.js written: ' + outputStr.length + ' bytes');

// ===== STEP 6: Verify syntax =====
console.log('Verifying syntax...');
const { execSync } = require('child_process');
try {
    execSync('node --check /workspace/js/store.js', { encoding: 'utf-8' });
    console.log('Syntax: VALID ✓');
} catch (e) {
    console.log('Syntax Error:', e.message.split('\n')[0]);
    const match = e.message.match(/:(\d+)/);
    if (match) {
        const errLine = parseInt(match[1]);
        const outLines = outputStr.split('\n');
        if (errLine > 0 && errLine <= outLines.length) {
            console.log('Error near line ' + errLine + ':');
            for (let d = -2; d <= 2; d++) {
                const l = errLine + d;
                if (l > 0 && l <= outLines.length) {
                    console.log('  ' + l + ': ' + outLines[l - 1].substring(0, 150));
                }
            }
        }
    }
    process.exit(1);
}

// ===== STEP 7: Content length comparison =====
console.log('\n===== Content Length Comparison =====');
for (const id of orderedIds) {
    let storeContent = '';
    let batchContent = '';
    
    const regex = new RegExp('id:\\\\s*' + id + '[\\\\s\\\\S]*?content:\\\\s*`([\\\\s\\\\S]*?)`\\\\s*,\\\\s*difficulty', 'g');
    const storeMatch = regex.exec(outputStr);
    if (storeMatch) storeContent = storeMatch[1];
    
    if (batchTutorials[id]) {
        const batchRegex = /content:\s*`([\s\S]*?)`\s*,\s*difficulty/;
        const batchMatch = batchRegex.exec(batchTutorials[id]);
        if (batchMatch) batchContent = batchMatch[1];
    }
    
    console.log('Tutorial ' + id + ':');
    console.log('  Final:  ' + storeContent.length + ' chars (' + storeContent.split('\n').length + ' lines)');
    console.log('  Batch:  ' + batchContent.length + ' chars (' + batchContent.split('\n').length + ' lines)');
}

console.log('\nDone!');