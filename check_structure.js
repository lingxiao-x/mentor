const fs = require('fs');
const content = fs.readFileSync('js/store.js', 'utf-8');
const lines = content.split('\n');

// Check each tutorial for proper template literal structure
const tutorialIds = [1601, 1602, 1603, 1604, 1605, 1610, 1611, 1612, 1613, 1614];

// Find each tutorial's position
const tutorials = [];
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const id of tutorialIds) {
        if (line.trim().startsWith('id: ' + id + ',')) {
            tutorials.push({id, line: i+1});
            break;
        }
    }
}

console.log('Tutorial positions:');
tutorials.forEach(t => console.log(`  ${t.id} at line ${t.line}`));

// For each tutorial, check if the content template literal is properly closed
// by finding the content: ` line and the closing ` line

console.log('\nChecking template literal integrity...');

for (const tut of tutorials) {
    const startIdx = tut.line - 1;
    // Find the content: ` line
    let contentStart = -1;
    for (let i = startIdx; i < Math.min(startIdx + 20, lines.length); i++) {
        if (lines[i].includes('content: `')) {
            contentStart = i;
            break;
        }
    }
    
    if (contentStart === -1) {
        console.log(`  Tutorial ${tut.id}: ERROR - content: \` not found within first 20 lines`);
        continue;
    }
    
    // Now track the template literal from contentStart
    let inTemplate = true;
    let inInterpolation = false;
    let braceDepth = 0;
    let closedAt = -1;
    
    for (let i = contentStart + 1; i < lines.length; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length; j++) {
            const ch = line[j];
            if (ch === '\\') { j++; continue; }
            
            if (inTemplate && !inInterpolation) {
                if (ch === '`') {
                    inTemplate = false;
                    closedAt = i + 1;
                    break;
                }
                if (ch === '$' && line[j+1] === '{') {
                    inInterpolation = true;
                    braceDepth = 1;
                    j++;
                    continue;
                }
            } else if (inTemplate && inInterpolation) {
                if (ch === '{') braceDepth++;
                if (ch === '}') {
                    braceDepth--;
                    if (braceDepth === 0) inInterpolation = false;
                }
            }
        }
        if (!inTemplate) break;
    }
    
    if (closedAt === -1) {
        console.log(`  Tutorial ${tut.id}: ERROR - template literal never closes`);
    } else {
        // Check if the closing is followed by proper structure
        const closeLine = lines[closedAt - 1];
        const nextLine = lines[closedAt] || '';
        const isValid = closeLine.includes('`,') || closeLine.includes('`') && 
                        (nextLine.includes('difficulty') || nextLine.includes('status') || 
                         nextLine.includes('categoryId') || nextLine.trim() === '},');
        
        console.log(`  Tutorial ${tut.id}: content starts ${contentStart+1}, closes at ${closedAt}` + 
                    (isValid ? ' ✓' : ' ⚠️ suspicious closing'));
    }
}

// Check for tutorials between 1610 and 1611
console.log('\nChecking for structural gaps...');
const tut1610 = tutorials.find(t => t.id === 1610);
const tut1611 = tutorials.find(t => t.id === 1611);
if (tut1610 && tut1611) {
    const gap = tut1611.line - tut1610.line;
    console.log(`  Tutorial 1610 to 1611 gap: ${gap} lines (${Math.round(gap/7)} entries)`);
}

// Check what's between 1610 end and 1611 start
const tut1614 = tutorials.find(t => t.id === 1614);
if (tut1614) {
    console.log(`  Tutorial 1614 ends at line ~${tut1614.line + 50}`);
}

// Find where errorLogs array starts relative to tutorials
console.log('\nLooking for errorLogs array...');
let inNotes = false;
let notesDepth = 0;
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed.startsWith('errorLogs:')) {
        console.log(`  errorLogs starts at line ${i+1}`);
        break;
    }
}

// Find the second copy of methods
console.log('\nLooking for method definitions...');
for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.match(/^export\(\)\s*\{/)) {
        console.log(`  export() at line ${i+1}`);
    }
    if (line.match(/^\},\s*$/)) {
        // Check if this closes the defaultData
        if (i > 24000 && i < 24500) {
            console.log(`  Possible defaultData closing at line ${i+1}: ${line}`);
        }
    }
}

console.log('\nDone.');