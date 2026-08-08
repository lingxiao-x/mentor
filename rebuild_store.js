const fs = require('fs');

// ===== STEP 1: Read batch files and extract tutorials =====
// Use backtick-aware extraction for batch files
function extractTutorialFromBatch(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');
    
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
                    return {
                        id: parseInt(idMatch[1]),
                        text: lines.slice(startLine, j + 1).join('\n')
                    };
                }
            }
        }
    }
    
    return null;
}

const batchFiles = [
    'tutorials_batch1.js',
    'tutorials_batch2.js',
    'tutorials_batch3.js',
    'tutorials_batch4.js',
    'tutorials_batch5.js',
    'tutorials_batch6.js',
    'tutorials_batch7.js',
    'tutorials_batch8.js',
    'tutorials_batch9.js',
    'tutorials_batch10.js',
];

const batchTutorials = {};
for (const file of batchFiles) {
    const result = extractTutorialFromBatch('/workspace/' + file);
    if (result) {
        batchTutorials[result.id] = result.text;
        console.log('Batch tutorial ' + result.id + ': ' + result.text.split('\n').length + ' lines ✓');
    } else {
        console.log('WARNING: Could not extract from ' + file);
    }
}

// ===== STEP 2: Read store.js and extract original tutorials =====
const storeContent = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const storeLines = storeContent.split('\n');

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
                    // Only keep first occurrence of each ID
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

// ===== STEP 3: Separate original vs replacement tutorials =====
const replaceIds = new Set([1601, 1602, 1603, 1604, 1605, 1610, 1611, 1612, 1613, 1614]);
const originalTutorials = {};

for (const [id, content] of Object.entries(allStoreTutorials)) {
    const numId = parseInt(id);
    if (!replaceIds.has(numId)) {
        if (numId >= 2000 && numId < 3000) continue;
        originalTutorials[numId] = content;
    }
}
console.log('Original tutorials to keep: ' + Object.keys(originalTutorials).length);

// ===== STEP 4: Extract non-tutorial data =====
// parentCategories (first occurrence)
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
            if (pcDepth <= 0 && j > i) {
                pcEnd = j;
                break;
            }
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
            if (catDepth <= 0 && j > i) {
                catEnd = j;
                break;
            }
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
                if (tagDepth <= 0 && j > i) {
                    tagEnd = j;
                    break;
                }
            }
            break;
        }
    }
}
const tagLines = storeLines.slice(tagStart, tagEnd + 1);

// errorLogs (the proper one - only occurrence)
let errorLogsStart = -1, errorLogsEnd = -1;
for (let i = 0; i < storeLines.length; i++) {
    if (storeLines[i].trim().startsWith('errorLogs: [')) {
        errorLogsStart = i;
        let d = 0;
        for (let j = i; j < storeLines.length; j++) {
            for (const ch of storeLines[j]) {
                if (ch === '[') d++;
                if (ch === ']') d--;
            }
            if (d <= 0 && j > i) {
                errorLogsEnd = j;
                break;
            }
        }
        break;
    }
}
const errorLogLines = storeLines.slice(errorLogsStart, errorLogsEnd + 1);

// After errorLogs, find everything until the end
// This includes: meta: {...}, }), and all methods
const afterErrorLogs = storeLines.slice(errorLogsEnd + 1);

console.log('Extraction:');
console.log('  parentCategories: ' + (pcStart+1) + '-' + (pcEnd+1));
console.log('  categories: ' + (catStart+1) + '-' + (catEnd+1));
console.log('  tags: ' + (tagStart+1) + '-' + (tagEnd+1));
console.log('  errorLogs: ' + (errorLogsStart+1) + '-' + (errorLogsEnd+1));
console.log('  afterErrorLogs: ' + (errorLogsEnd + 2) + '-' + storeLines.length + ' (' + afterErrorLogs.length + ' lines)');

// ===== STEP 5: Build new store.js =====
const output = [];

output.push('const Store = {');
output.push('    DB_KEY: \'mentor_data\',');
output.push('    VERSION: \'1.8\',');
output.push('');
output.push('    defaultData: () => ({');
output.push('        version: Store.VERSION,');

// parentCategories
output.push(parentCategoryLines.join('\n'));
output.push('');

// categories
output.push(categoryLines.join('\n'));
output.push('');

// tags
output.push(tagLines.join('\n'));
output.push('');

// notes
output.push('        notes: [');

// Add original tutorials sorted by ID
const origIds = Object.keys(originalTutorials).map(Number).sort((a, b) => a - b);
for (const id of origIds) {
    const tut = originalTutorials[id];
    const tutLines = tut.split('\n');
    output.push('            ' + tutLines.join('\n            '));
    output.push('            ,');
}

// Add batch tutorials in order
const orderedIds = [1601, 1602, 1603, 1604, 1605, 1610, 1611, 1612, 1613, 1614];
for (const id of orderedIds) {
    if (batchTutorials[id]) {
        const tutLines = batchTutorials[id].split('\n');
        output.push('            ' + tutLines.join('\n            '));
        output.push('            ,');
    }
}

output.push('        ],');
output.push('');

// errorLogs + meta + }), + methods (all from afterErrorLogs)
output.push(afterErrorLogs.join('\n'));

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
            console.log('Error near line ' + errLine + ': ' + outLines[errLine - 1].substring(0, 150));
            if (errLine > 1) console.log('  Prev: ' + outLines[errLine - 2].substring(0, 150));
            if (errLine < outLines.length) console.log('  Next: ' + outLines[errLine].substring(0, 150));
        }
    }
    process.exit(1);
}

// ===== STEP 7: Verify all tutorials present =====
console.log('\nVerifying tutorials...');
const verifyIds = [1601, 1602, 1603, 1604, 1605, 1610, 1611, 1612, 1613, 1614];
for (const id of verifyIds) {
    const regex = new RegExp('id:\\s*' + id + '[,\\s]', 'g');
    const matches = outputStr.match(regex);
    if (matches && matches.length > 0) {
        console.log('  Tutorial ' + id + ': FOUND ✓');
    } else {
        console.log('  Tutorial ' + id + ': MISSING ✗');
    }
}

// ===== STEP 8: Content length comparison =====
console.log('\n===== Content Length Comparison =====');
for (const id of verifyIds) {
    let storeContent = '';
    let batchContent = '';
    
    // Find tutorial in store.js output
    const regex = new RegExp('id:\\s*' + id + '[\\s\\S]*?content:\\s*`([\\s\\S]*?)`\\s*,\\s*difficulty', 'g');
    const storeMatch = regex.exec(outputStr);
    if (storeMatch) {
        storeContent = storeMatch[1];
    }
    
    // Find tutorial in batch file
    if (batchTutorials[id]) {
        const batchRegex = /content:\s*`([\s\S]*?)`\s*,\s*difficulty/;
        const batchMatch = batchRegex.exec(batchTutorials[id]);
        if (batchMatch) {
            batchContent = batchMatch[1];
        }
    }
    
    console.log('Tutorial ' + id + ':');
    console.log('  Final store.js: ' + storeContent.length + ' chars (' + storeContent.split('\n').length + ' lines)');
    console.log('  Batch file:      ' + batchContent.length + ' chars (' + batchContent.split('\n').length + ' lines)');
}

console.log('\nDone!');