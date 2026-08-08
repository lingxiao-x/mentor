const fs = require('fs');
const content = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const lines = content.split('\n');

// Find first notes array
let notesStart = -1;
let notesEnd = -1;
let depth = 0;
let inArray = false;

for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    
    if (notesStart === -1 && trimmed.startsWith('notes: [')) {
        notesStart = i;
        inArray = true;
        depth = 0;
        continue;
    }
    
    if (inArray) {
        let inTemplate = false;
        for (let c = 0; c < lines[i].length; c++) {
            const ch = lines[i][c];
            if (inTemplate) {
                if (ch === '\\' && c + 1 < lines[i].length) { c++; continue; }
                if (ch === '`') inTemplate = false;
            } else {
                if (ch === '`') { inTemplate = true; continue; }
                if (ch === '[') depth++;
                if (ch === ']') depth--;
            }
        }
        
        if (depth <= 0 && trimmed === '],') {
            notesEnd = i;
            break;
        }
    }
}

console.log('First notes array: lines ' + (notesStart + 1) + ' to ' + (notesEnd + 1));

// Extract tutorial objects from the first notes array
const tutorials = {};
for (let i = notesStart + 1; i < notesEnd; i++) {
    const trimmed = lines[i].trim();
    
    if (trimmed === '{' && i + 1 < lines.length) {
        const nextTrimmed = lines[i + 1].trim();
        const idMatch = nextTrimmed.match(/^id:\s*(\d+)/);
        if (!idMatch) continue;
        
        const id = parseInt(idMatch[1]);
        let tutDepth = 0;
        let inTemplate = false;
        let startLine = i;
        
        for (let j = i; j < notesEnd; j++) {
            const line = lines[j];
            
            for (let c = 0; c < line.length; c++) {
                const ch = line[c];
                if (inTemplate) {
                    if (ch === '\\' && c + 1 < line.length) { c++; continue; }
                    if (ch === '`') inTemplate = false;
                } else {
                    if (ch === '`') { inTemplate = true; continue; }
                    if (ch === '{') tutDepth++;
                    if (ch === '}') tutDepth--;
                }
            }
            
            if (tutDepth <= 0 && j > startLine) {
                if (!tutorials[id]) {
                    tutorials[id] = lines.slice(startLine, j + 1).join('\n');
                }
                break;
            }
        }
    }
}

console.log('Extracted ' + Object.keys(tutorials).length + ' tutorials from first notes array');

// List IDs
const ids = Object.keys(tutorials).map(Number).sort((a, b) => a - b);
console.log('IDs: ' + ids.join(', '));

// Save to a temp file for verification
fs.writeFileSync('/workspace/original_tutorials.json', JSON.stringify({
    count: tutorials.length,
    ids: ids,
    sampleLengths: Object.fromEntries(ids.map(id => [id, tutorials[id].length]))
}, null, 2));
console.log('Saved summary to original_tutorials.json');