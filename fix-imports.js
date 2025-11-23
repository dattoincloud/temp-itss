#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const uiDir = path.join(__dirname, 'src/components/ui');
const versionPattern = /@\d+\.\d+\.\d+/g;

// Get all .tsx files
const files = fs.readdirSync(uiDir).filter(f => f.endsWith('.tsx'));

files.forEach(filename => {
  const filepath = path.join(uiDir, filename);
  let content = fs.readFileSync(filepath, 'utf-8');
  const original = content;
  
  // Remove version suffixes from imports
  content = content.replace(versionPattern, '');
  
  // Remove "use client" directive
  content = content.replace(/^"use client";\s*\n/m, '');
  
  if (content !== original) {
    fs.writeFileSync(filepath, content, 'utf-8');
    console.log(`Fixed: ${filename}`);
  }
});

console.log('All UI files fixed!');
