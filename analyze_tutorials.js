const fs = require('fs');

// Read the current store.js
const storeContent = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const storeLines = storeContent.split('\n');

// Strategy: find all tutorial objects by looking for lines that match
// a specific indentation pattern followed by { id: NNN,
// Tutorials in the notes array have consistent indentation

// Let me find all tutorial starts by looking for the pattern
// where a line like "            {" is followed by "                id: NNN,"
const tutorialStarts = [];
for (let i = 0; i < storeLines.length; i++) {
    const line = storeLines[i];
    const trimmed = line.trim();
    
    // Tutorial object start: indented { followed by id:
    // Pattern: line with 12 spaces + { then next line has 16 spaces + id: NNN,
    if (trimmed === '{' && i + 1 < storeLines.length) {
        const nextTrimmed = storeLines[i + 1].trim();
        const idMatch = nextTrimmed.match(/^id:\s*(\d+)/);
        if (idMatch) {
            tutorialStarts.push({ line: i, id: parseInt(idMatch[1]) });
        }
    }
}

console.log('Found ' + tutorialStarts.length + ' tutorial objects:');
for (const t of tutorialStarts) {
    console.log('  Line ' + (t.line + 1) + ': id=' + t.id);
}

// Now I need to extract each tutorial object from start to the matching closing }
// But I need to be careful about:
// 1. Template literals with backticks that may contain braces
// 2. The tutorial content spans many lines
// 3. The closing brace is at the same indentation as the opening brace

// Let me use a different approach: extract tutorials by looking for the
// specific pattern of a tutorial object

// A tutorial object starts with:
//            {
//                id: NNN,
//                title: '...',
//                ...
//            },
// or (if it's the last one):
//            {
//                id: NNN,
//                ...
//            }

// The key insight: tutorials are separated by }, or },\n            {
// Let me find the end of each tutorial by:
// - Starting from the tutorial's opening brace
// - Tracking brace depth BUT ignoring braces inside template literals
// - A template literal starts with ` and ends with ` (unless escaped)

function extractTutorial(startLineIdx) {
    const lines = storeLines;
    let i = startLineIdx;
    let depth = 0;
    let inTemplate = false;
    
    while (i < lines.length) {
        const line = lines[i];
        
        for (let c = 0; c < line.length; c++) {
            const ch = line[c];
            
            if (inTemplate) {
                if (ch === '\\' && c + 1 < line.length) {
                    c++; // skip escaped char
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
                if (ch === '}') {
                    depth--;
                }
            }
        }
        
        if (depth <= 0 && i > startLineIdx) {
            // Found the end
            return lines.slice(startLineIdx, i + 1).join('\n');
        }
        
        i++;
    }
    
    return null;
}

// Extract all tutorial objects
const allTutorials = {};
for (const start of tutorialStarts) {
    const tut = extractTutorial(start.line);
    if (tut) {
        allTutorials[start.id] = tut;
        console.log('Extracted tutorial ' + start.id + ': ' + tut.split('\n').length + ' lines');
    } else {
        console.log('FAILED to extract tutorial ' + start.id);
    }
}

// Also find the second notes array (for tutorials 1611-1614 that might be there)
// And check for tutorials not in the first notes array

console.log('\nTotal unique tutorials found:', Object.keys(allTutorials).length);
console.log('IDs:', Object.keys(allTutorials).map(Number).sort((a,b) => a-b));

// Check which of 1601-1614 are missing
const neededIds = [1601, 1602, 1603, 1604, 1605, 1610, 1611, 1612, 1613, 1614];
for (const id of neededIds) {
    if (!allTutorials[id]) {
        console.log('MISSING: tutorial ' + id);
    }
}

// Now let's also extract the non-tutorial parts
// We need: parentCategories, categories, tags, errorLogs, methods

// Let me find where each section starts and ends
const sectionMarkers = [];
for (let i = 0; i < storeLines.length; i++) {
    const trimmed = storeLines[i].trim();
    
    // Detect top-level sections in defaultData
    if (trimmed.match(/^(parentCategories|categories|tags|notes|errorLogs):\s*\[/)) {
        sectionMarkers.push({ line: i, type: 'array', name: trimmed.match(/^(\w+):/)[1] });
    }
    if (trimmed.match(/^meta:\s*\{/)) {
        sectionMarkers.push({ line: i, type: 'object', name: 'meta' });
    }
    if (trimmed.match(/^\},\s*$/)) {
        // Closing of defaultData
        sectionMarkers.push({ line: i, type: 'close', name: 'defaultData' });
    }
    if (trimmed.match(/^(load|save|reset|export|import|getCategories|getParentCategories|getSubCategories|getTags|getNotes|getPersonalNotes|getTutorialNotes|getNoteById|getErrorLogs|getErrorById|deleteNote|getStats)\s*\(/)) {
        sectionMarkers.push({ line: i, type: 'method', name: trimmed.match(/^(\w+)/)[1] });
    }
    if (trimmed === '};') {
        sectionMarkers.push({ line: i, type: 'close', name: 'Store' });
    }
}

console.log('\nSection markers:');
sectionMarkers.forEach(m => {
    console.log('  Line ' + (m.line + 1) + ': ' + m.type + ' ' + m.name);
});