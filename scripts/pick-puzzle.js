#!/usr/bin/env node

/**
 * pick-puzzle.js
 * 
 * Generates a random puzzle index (0-19) and writes it to .env.production
 * This script is called during the build process to inject a random puzzle
 * for each deployment.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const envProductionPath = path.join(projectRoot, '.env.production');

// Generate random puzzle index between 0 and 19
const randomIndex = Math.floor(Math.random() * 20);

// Create the environment variable content
const envContent = `VITE_PUZZLE_INDEX=${randomIndex}\n`;

// Write to .env.production
try {
  fs.writeFileSync(envProductionPath, envContent, 'utf8');
  console.log(`✓ Generated .env.production with VITE_PUZZLE_INDEX=${randomIndex}`);
} catch (error) {
  console.error('✗ Error writing .env.production:', error.message);
  process.exit(1);
}
