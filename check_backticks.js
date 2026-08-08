const fs = require('fs');
const code = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const lines = code.split('\n');

let inTemplate = false;
let templateStartLine = -1;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    
    const templateStart = line.match(/content:\s*`/);
    if (templateStart) {
        if (inTemplate) {
            console.log('WARNING: Template at line ' + templateStartLine + ' not closed, new at ' + (i+1));
        }
        inTemplate = true;
        templateStartLine = i + 1;
    }
    
    const templateEnd = line.match(/\\`,\s*difficulty:/);
    if (templateEnd && inTemplate) {
        inTemplate = false;
    }
    
    if (inTemplate) {
        const pos = line.indexOf('`');
        if (pos >= 0) {
            const before = line.substring(0, pos);
            if (!before.endsWith('\\')) {
                const trimmed = line.trim();
                if (!trimmed.startsWith('\\`\\`\\`') && !trimmed.startsWith('\\'+'\\'+'\\`') && !line.includes('\\`\\`\\`')) {
                    if (!line.includes('difficulty:')) {
                        // Check if this is a code block marker
                        const codeBlock = line.match(/^\s*\\`\\`\\`/);
                        if (!codeBlock) {
                            console.log('Line ' + (i+1) + ': ' + line.substring(0, 100));
                        }
                    }
                }
            }
        }
    }
}
console.log('Scan complete');