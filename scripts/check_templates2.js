const fs = require('fs');
const code = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const lines = code.split('\n');

let inTemplate = false;
let templateStartLine = -1;
let templateId = '';
const issues = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    const startMatch = line.match(/content:\s*`/);
    if (startMatch) {
        if (inTemplate) {
            issues.push({line: i+1, issue: 'New template at line ' + (i+1) + ' but template from line ' + templateStartLine + ' not closed', id: templateId});
        }
        inTemplate = true;
        templateStartLine = i + 1;
        templateId = '';
        for (let j = Math.max(0, i-10); j < i; j--) {
            const idMatch = lines[j].match(/id:\s*(\d+)/);
            if (idMatch) { templateId = idMatch[1]; break; }
        }
    }
    
    // Template closes with: `,difficulty:  (backtick + comma + difficulty)
    const endMatch = line.match(/`,\s*difficulty:/);
    if (endMatch && endMatch.index > 0) {
        // Make sure this is a closing backtick, not a code block
        const before = line.substring(0, endMatch.index);
        if (before[before.length-1] !== '\\') {
            if (inTemplate) {
                inTemplate = false;
            }
        }
    }
}

if (inTemplate) {
    issues.push({line: lines.length, issue: 'Template from line ' + templateStartLine + ' (id:' + templateId + ') never closed', id: templateId});
}

console.log('Issues found:', issues.length);
for (const issue of issues.slice(0, 30)) {
    console.log('Line ' + issue.line + ': ' + issue.issue);
}
if (issues.length === 0) {
    console.log('No template literal issues found!');
}