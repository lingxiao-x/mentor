const fs = require('fs');
const content = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const lines = content.split('\n');

console.log('File structure analysis:');
console.log('Total lines:', lines.length);
console.log('File size:', content.length, 'bytes');

// Find major structural elements
const structure = [];
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    // Track Store object opening
    if (i === 0) structure.push({line: 1, type: 'store-open', text: trimmed});
    
    // Track defaultData
    if (trimmed.match(/^defaultData:\s*\(\)\s*=>\s*\(\s*\{/)) {
        structure.push({line: i+1, type: 'defaultData-open', text: 'defaultData: () => ({'});
    }
    
    // Track array starts
    if (trimmed.match(/^(parentCategories|categories|tags|notes|errorLogs):\s*\[/)) {
        const match = trimmed.match(/^(\w+):/);
        structure.push({line: i+1, type: 'array-start', name: match[1]});
    }
    
    // Track array ends (in context of major arrays)
    if (trimmed === '],' || trimmed === ']') {
        // Check if this is closing a major array
        if (i > 100) {
            // Look backwards for the nearest array start
            for (let j = structure.length - 1; j >= 0; j--) {
                if (structure[j].type === 'array-start' && !structure[j].closed) {
                    structure[j].closed = true;
                    structure.push({line: i+1, type: 'array-end', name: structure[j].name});
                    break;
                }
            }
        }
    }
    
    // Track object closing with metadata
    if (trimmed.match(/^meta:\s*\{/)) {
        structure.push({line: i+1, type: 'meta-open'});
    }
    if (trimmed.match(/^\},\s*$/)) {
        // This could close defaultData or other objects
        structure.push({line: i+1, type: 'object-close', text: trimmed.substring(0, 30)});
    }
    
    // Track method definitions
    if (trimmed.match(/^(load|save|reset|export|import|getCategories|getParentCategories|getSubCategories|getTags|getNotes|getPersonalNotes|getTutorialNotes|getNoteById|getErrorLogs|getErrorById|addError|resolveError|addNote|updateNote|deleteNote|getStats|search)\s*\(/)) {
        const match = trimmed.match(/^(\w+)\s*\(/);
        structure.push({line: i+1, type: 'method', name: match[1]});
    }
    
    // Track Store closing
    if (trimmed === '};' && i > 28000) {
        structure.push({line: i+1, type: 'store-close'});
    }
}

console.log('\nStructural elements:');
structure.forEach(s => {
    if (s.type === 'array-start') {
        console.log('  Line ' + s.line + ': ARRAY START: ' + s.name);
    } else if (s.type === 'array-end') {
        console.log('  Line ' + s.line + ': ARRAY END: ' + s.name);
    } else if (s.type === 'method') {
        console.log('  Line ' + s.line + ': METHOD: ' + s.name + '()');
    } else if (s.type === 'object-close') {
        console.log('  Line ' + s.line + ': OBJECT CLOSE');
    } else if (s.type === 'meta-open') {
        console.log('  Line ' + s.line + ': META START');
    }
});

// Now find the two copies of key elements
console.log('\nDuplicate detection:');
const methodCounts = {};
structure.forEach(s => {
    if (s.type === 'method') {
        if (!methodCounts[s.name]) methodCounts[s.name] = [];
        methodCounts[s.name].push(s.line);
    }
});

for (const [name, lines] of Object.entries(methodCounts)) {
    if (lines.length > 1) {
        console.log('  DUPLICATE ' + name + '(): lines ' + lines.join(', '));
    }
}

const arrayCounts = {};
structure.forEach(s => {
    if (s.type === 'array-start') {
        if (!arrayCounts[s.name]) arrayCounts[s.name] = [];
        arrayCounts[s.name].push(s.line);
    }
});

for (const [name, lines] of Object.entries(arrayCounts)) {
    if (lines.length > 1) {
        console.log('  DUPLICATE array ' + name + ': lines ' + lines.join(', '));
    }
}