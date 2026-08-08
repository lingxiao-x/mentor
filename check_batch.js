const fs = require('fs');
const content = fs.readFileSync('/workspace/tutorials_batch6.js', 'utf-8');
const lines = content.split('\n');

console.log('Checking batch file content for issues...');

// Check for \u followed by non-hex in lines 398-743
let issues = [];
for (let i = 397; i <= 742; i++) {
    const line = lines[i];
    for (let j = 0; j < line.length - 1; j++) {
        if (line[j] === '\\' && line[j+1] === 'u') {
            const rest = line.substring(j+2, j+6);
            if (!/^[0-9a-fA-F]{4}/.test(rest)) {
                issues.push({line: i+1, pos: j, text: line.substring(Math.max(0, j-5), Math.min(line.length, j+15))});
            }
        }
    }
}

console.log('Invalid \\u sequences:', issues.length);
issues.slice(0, 10).forEach(i => console.log('  Line ' + i.line + ': ' + i.text));

// Check template literal integrity
let inTemplate = false;
let inInterpolation = false;
let braceDepth = 0;
let templateIssues = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (let j = 0; j < line.length; j++) {
        const ch = line[j];
        if (ch === '\\') { j++; continue; }
        
        if (!inTemplate && ch === '`') {
            inTemplate = true;
            continue;
        }
        
        if (inTemplate && !inInterpolation) {
            if (ch === '`') {
                inTemplate = false;
                continue;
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
}

console.log('\nTemplate literal final state: inTemplate = ' + inTemplate);
console.log('(false means all templates are properly closed)');

// Check for problematic `${ sequences that might cause runtime errors
let dollarIssues = [];
for (let i = 397; i <= 742; i++) {
    const line = lines[i];
    // Match ${ that is NOT preceded by backslash
    const matches = line.match(/(?<!\\)\$\{/g);
    if (matches) {
        dollarIssues.push({line: i+1, count: matches.length, text: line.trim().substring(0, 80)});
    }
}

console.log('\nLines with unescaped ${ (potential runtime issues):', dollarIssues.length);
dollarIssues.forEach(d => console.log('  Line ' + d.line + ': ' + d.text));

console.log('\nDone.');