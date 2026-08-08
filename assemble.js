const fs = require('fs');
const path = require('path');

const storePath = '/workspace/js/store.js';
let raw = fs.readFileSync(storePath, 'utf-8');

// Key positions
const pos1801 = raw.indexOf('                                                                id: 1801,');
const posMeta = raw.indexOf('        meta: {');

if (pos1801 === -1 || posMeta === -1) {
    console.error('Cannot find key positions');
    process.exit(1);
}

const before = raw.substring(0, pos1801);
const metaSection = raw.substring(posMeta);

// Build complete tutorial entries
const tutorials = [];

// We'll read each tutorial's expanded content from files
const tutorialFiles = [
    'expanded_1801', 'expanded_1802', 'expanded_1803',
    'expanded_1804', 'expanded_1805',
    'expanded_1901', 'expanded_1902', 'expanded_1903',
    'expanded_1904', 'expanded_1905'
];

const parts = [];
for (const file of tutorialFiles) {
    const content = fs.readFileSync(`/workspace/${file}.txt`, 'utf-8');
    parts.push(content);
}

const allTutorials = parts.join('\n            ,\n') + '\n        ],\n';

const result = before + allTutorials + '\n' + metaSection;

fs.writeFileSync(storePath, result, 'utf-8');

// Calculate and output lengths
console.log('\n=== 教程内容长度对比 ===');
const ids = [1801, 1802, 1803, 1804, 1805, 1901, 1902, 1903, 1904, 1905];
for (let i = 0; i < ids.length; i++) {
    const match = result.match(new RegExp(`id: ${ids[i]}.*?(?=difficulty:|$)`, 's'));
    if (match) {
        const contentMatch = match[0].match(/content:\s*`([\s\S]*?)`/);
        if (contentMatch) {
            console.log(`教程 ${ids[i]}: ${contentMatch[1].length} 字符`);
        }
    }
}

console.log('\n文件更新完成');
console.log(`总大小: ${result.length} 字符`);