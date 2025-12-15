import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.join(__dirname, '../dist');
const indexFile = path.join(distDir, 'index.html');

let html = fs.readFileSync(indexFile, 'utf-8');

// Replace external script and style links with inline content
const cssRegex = /<link[^>]*href="([^"]*\.css)"[^>]*>/g;
const jsRegex = /<script[^>]*src="([^"]*\.js)"[^>]*>/g;

html = html.replace(cssRegex, (match, file) => {
  const cssPath = path.join(distDir, file);
  const css = fs.readFileSync(cssPath, 'utf-8');
  return `<style>${css}</style>`;
});

html = html.replace(jsRegex, (match, file) => {
  const jsPath = path.join(distDir, file);
  const js = fs.readFileSync(jsPath, 'utf-8');
  return `<script type="module">${js}</script>`;
});

// Write the combined file
fs.writeFileSync(path.join(distDir, 'index.html'), html);
console.log('Successfully created single index.html file');