const fs = require('fs');
const code = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const lines = code.split('\n');

let inTemplate = false;
let templateStartLine = -1;
let templateId = '';
const issues = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Check for template literal start: content: `
    const startMatch = line.match(/content:\s*`/);
    if (startMatch) {
        if (inTemplate) {
            issues.push({line: i+1, issue: 'New template starts at line ' + (i+1) + ' but template from line ' + templateStartLine + ' not closed', id: templateId});
        }
        inTemplate = true;
        templateStartLine = i + 1;
        // Try to find the id
        for (let j = Math.max(0, i-10); j < i; j--) {
            const idMatch = lines[j].match(/id:\s*(\d+)/);
            if (idMatch) {
                templateId = idMatch[1];
                break;
            }
        }
    }
    
    // Check for template literal end: `,difficulty:
    const endMatch = line.match(/\\`,\s*difficulty:/);
    if (endMatch) {
        if (!inTemplate) {
            issues.push({line: i+1, issue: 'Template closes at line ' + (i+1) + ' but no template is open', id: ''});
        } else {
            inTemplate = false;
        }
    }
    
    // Check for unescaped backtick that might close template prematurely
    if (inTemplate) {
        // Find backticks not preceded by backslash
        for (let j = 0; j < line.length; j++) {
            if (line[j] === '`' && (j === 0 || line[j-1] !== '\\')) {
                // This is an unescaped backtick
                // Check if it's part of a closing pattern
                const after = line.substring(j);
                if (!after.startsWith('`,difficulty:') && !after.startsWith('`\n') && !after.startsWith('`;')) {
                    // Check if it's a code block start/end
                    const trimmed = line.trim();
                    // code blocks are \\`\\`\\` which shows as ```` in raw
                    if (!trimmed.match(/^\\`\\`\\`/) && !trimmed.match(/^\\`\\`\\`[a-z]/)) {
                        // This might be a problem
                        if (j > 5 && line[j-1] !== ' ' && line[j-1] !== '\t') {
                            // Could be legitimate issue
                            const context = line.substring(Math.max(0,j-10), j+20);
                            if (!context.match(/\\\\`/)) {
                                issues.push({
                                    line: i+1, 
                                    issue: 'Possible unescaped backtick inside template at pos ' + j + ': ' + context.trim().substring(0, 40),
                                    id: templateId
                                });
                            }
                        }
                    }
                }
            }
        }
    }
}

if (inTemplate) {
    issues.push({line: lines.length, issue: 'Template from line ' + templateStartLine + ' (id:' + templateId + ') never closed', id: templateId});
}

console.log('Issues found:', issues.length);
for (const issue of issues) {
    console.log('Line ' + issue.line + ': ' + issue.issue);
}
if (issues.length === 0) {
    console.log('No template literal issues found!');
}