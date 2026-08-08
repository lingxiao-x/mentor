const fs = require('fs');

// Read files
const storeContent = fs.readFileSync('/workspace/js/store.js', 'utf-8');
const storeLines = storeContent.split('\n');
const batchContent = fs.readFileSync('/workspace/tutorials_batch6.js', 'utf-8');
const batchLines = batchContent.split('\n');

// Extract correct content from batch file (lines 398-743, 0-indexed: 397-742)
const correctContentLines = [];
for (let i = 397; i <= 742; i++) {
    correctContentLines.push(batchLines[i]);
}

console.log('Extracted ' + correctContentLines.length + ' lines from batch file');

// Verify the corrupted section in store.js
// Line 24129 (1-indexed) = index 24128: corrupted line
// Lines 24130-24893 = misplaced errorLog entries
// Line 24894 = proper closing backtick (KEEP)

console.log('\nCorrupted section in store.js:');
console.log('  Line 24129: ' + storeLines[24128]);
console.log('  Line 24130: ' + storeLines[24129]);
console.log('  ...');
console.log('  Line 24893: ' + storeLines[24892]);
console.log('  Line 24894 (KEEP): ' + storeLines[24893]);

// Build new store.js content
const newStoreLines = [];

// Part 1: Lines 1-24128 (before corruption)
for (let i = 0; i <= 24127; i++) {
    newStoreLines.push(storeLines[i]);
}

// Part 2: Correct content from batch file
for (const line of correctContentLines) {
    newStoreLines.push(line);
}

// Part 3: Lines 24894+ (proper end of tutorial 1610 and everything after)
for (let i = 24893; i < storeLines.length; i++) {
    newStoreLines.push(storeLines[i]);
}

// Fix the double comma issue (line 24901 originally, now shifted)
// After replacement, the line numbers will change
// Let's find and fix the },, pattern
const outputLines = [];
for (let i = 0; i < newStoreLines.length; i++) {
    let line = newStoreLines[i];
    // Fix double comma: },, -> },
    if (line.trim() === '},,' && i > 24800) {
        line = line.replace('},,', '},');
        console.log('\nFixed double comma at line ' + (outputLines.length + 1));
    }
    outputLines.push(line);
}

// Write the fixed file
const output = outputLines.join('\n');
fs.writeFileSync('/workspace/js/store.js', output, 'utf-8');

console.log('\nNew file: ' + outputLines.length + ' lines (was ' + storeLines.length + ' lines)');
console.log('File size: ' + output.length + ' bytes');

// Verify syntax
console.log('\nVerifying syntax...');
const { execSync } = require('child_process');
try {
    execSync('node --check /workspace/js/store.js', { encoding: 'utf-8' });
    console.log('Syntax: VALID ✓');
} catch (e) {
    console.log('Syntax Error:', e.message.split('\n')[0]);
    
    // Try to get more info
    const match = e.message.match(/:(\d+)/);
    if (match) {
        const errLine = parseInt(match[1]);
        console.log('Error near line ' + errLine + ': ' + outputLines[errLine - 1]);
    }
}