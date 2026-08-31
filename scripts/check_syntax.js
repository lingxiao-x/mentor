const fs = require('fs');
const content = fs.readFileSync('js/store.js', 'utf-8');

// Find template literals that span line 24368 area
let lineNum = 1;
let inTemplate = false;
let inInterpolation = false;
let braceDepth = 0;
let openTemplateLine = -1;

console.log('Template literals near line 24368:');

for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    if (ch === '\n') { lineNum++; continue; }
    if (ch === '\\') { i++; continue; }
    
    if (!inTemplate && ch === '`') {
        inTemplate = true;
        openTemplateLine = lineNum;
        continue;
    }
    
    if (inTemplate && !inInterpolation) {
        if (ch === '`') {
            inTemplate = false;
            if (lineNum >= 24200 && lineNum <= 24500) {
                console.log('Template closed at line ' + lineNum + ' (opened at ' + openTemplateLine + ')');
            }
            continue;
        }
        if (ch === '$' && content[i+1] === '{') {
            inInterpolation = true;
            braceDepth = 1;
            i++;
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

// Now find ALL unescaped backticks that close template literals prematurely
// An unescaped backtick inside a template would close it
// We need to find backticks that are:
// 1. Not preceded by backslash
// 2. Inside a template literal
// 3. Not part of the original opening/closing

console.log('\nSearching for problematic backticks...');

// Strategy: look at the tutorial content sections for backticks
// that are keyboard shortcuts (like Cmd+`) which are unescaped

let lines = content.split('\n');
// Re-check from the beginning
inTemplate = false;
inInterpolation = false;
braceDepth = 0;

const problems = [];

for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '\\') { i++; continue; }
        
        if (!inTemplate && ch === '`') {
            inTemplate = true;
            continue;
        }
        
        if (inTemplate && !inInterpolation) {
            if (ch === '`') {
                // This closes the template
                inTemplate = false;
                continue;
            }
            if (ch === '$' && line[i+1] === '{') {
                inInterpolation = true;
                braceDepth = 1;
                i++;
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
    
    // After processing each line, if we're in a template, check for
    // backticks that appear to be keyboard shortcuts
    if (inTemplate && li >= 21000 && li <= 23000) {
        // Check for lines that look like keyboard shortcut tables
        if (line.includes('+`') || line.includes('+`')) {
            // These should be escaped as \`
            const hasEscaped = line.includes('+\\`');
            const hasUnescaped = line.includes('+`') && !hasEscaped;
            if (hasUnescaped) {
                console.log('Line ' + (li+1) + ': unescaped backtick in keyboard shortcut: ' + line.trim().substring(0, 80));
            }
        }
    }
}

// Now let's do a more comprehensive check
console.log('\nAll unescaped backticks in template literals (searching for +` pattern):');

// Reset and scan all lines
inTemplate = false;
inInterpolation = false;
braceDepth = 0;

for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '\\') { i++; continue; }
        
        if (!inTemplate && ch === '`') {
            inTemplate = true;
            continue;
        }
        
        if (inTemplate && !inInterpolation) {
            if (ch === '`') {
                inTemplate = false;
                continue;
            }
            if (ch === '$' && line[i+1] === '{') {
                inInterpolation = true;
                braceDepth = 1;
                i++;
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
    
    // After line, if we're in template, check for patterns that look like unescaped backticks
    if (inTemplate) {
        // Look for | ... ` | pattern (markdown table rows with backtick shortcuts)
        const tableMatch = line.match(/\|\s*.*[^\\]`.*\|/);
        if (tableMatch) {
            // Make sure it's not already escaped
            const escapedCheck = line.match(/\\`/g);
            const rawBacktick = line.match(/(?<!\\)`/g);
            if (rawBacktick && rawBacktick.length > (escapedCheck ? escapedCheck.length : 0)) {
                console.log('Line ' + (li+1) + ': POSSIBLE UNESCAPED BACKTICK: ' + line.trim().substring(0, 100));
            }
        }
    }
}

console.log('\nDone.');