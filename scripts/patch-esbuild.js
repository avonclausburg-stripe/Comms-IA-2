import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const target = resolve(__dirname, '..', 'node_modules', 'esbuild', 'lib', 'main.js');

try {
  writeFileSync(target, 'module.exports = require("esbuild-wasm");\n');
  console.log('✓ Patched esbuild to use esbuild-wasm');
} catch (e) {
  console.warn('⚠ Could not patch esbuild:', e.message);
}
