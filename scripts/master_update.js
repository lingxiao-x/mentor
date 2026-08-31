const fs = require('fs');

const storePath = '/workspace/js/store.js';
let raw = fs.readFileSync(storePath, 'utf-8');

// Strategy: Find boundaries and do surgical replacements
// Boundaries:
// - Tutorial 1801 starts at: id: 1801,
// - Tutorial 1805 ends at truncated point, then meta: 

// Find key positions
const pos1801 = raw.indexOf('id: 1801,');
const pos1805 = raw.indexOf('id: 1805,');
const posMeta = raw.match(/\n\s{8}meta:\s*\{/).index;

console.log(`1801 at: ${pos1801}`);
console.log(`1805 at: ${pos1805}`);
console.log(`meta at: ${posMeta}`);

// Keep part 1: everything before 1801
const before = raw.substring(0, pos1801);

// Keep part 2: meta section onwards
const metaSection = raw.substring(posMeta);

// Now build the new tutorial content
// We'll read expanded content from files and assemble

const tutorials = [
    // Will be populated from files
];

// Read expanded content for each tutorial
const t1801Content = fs.readFileSync('/workspace/expanded_1801.txt', 'utf-8');
const t1802Content = fs.readFileSync('/workspace/expanded_1802.txt', 'utf-8');
const t1803Content = fs.readFileSync('/workspace/expanded_1803.txt', 'utf-8');
const t1804Content = fs.readFileSync('/workspace/expanded_1804.txt', 'utf-8');
const t1805Content = fs.readFileSync('/workspace/expanded_1805.txt', 'utf-8');
const t1901Content = fs.readFileSync('/workspace/expanded_1901.txt', 'utf-8');
const t1902Content = fs.readFileSync('/workspace/expanded_1902.txt', 'utf-8');
const t1903Content = fs.readFileSync('/workspace/expanded_1903.txt', 'utf-8');
const t1904Content = fs.readFileSync('/workspace/expanded_1904.txt', 'utf-8');
const t1905Content = fs.readFileSync('/workspace/expanded_1905.txt', 'utf-8');

const allTutorials = 
    t1801Content + '\n            ,\n' +
    t1802Content + '\n            ,\n' +
    t1803Content + '\n            ,\n' +
    t1804Content + '\n            ,\n' +
    t1805Content + '\n            ,\n' +
    t1901Content + '\n            ,\n' +
    t1902Content + '\n            ,\n' +
    t1903Content + '\n            ,\n' +
    t1904Content + '\n            ,\n' +
    t1905Content + '\n        ],\n';

const result = before + allTutorials + '\n' + metaSection;

fs.writeFileSync(storePath, result, 'utf-8');
console.log('store.js updated successfully!');
console.log(`Before: ${before.length} chars`);
console.log(`Tutorials: ${allTutorials.length} chars`);
console.log(`Meta: ${metaSection.length} chars`);
console.log(`Total: ${result.length} chars`);