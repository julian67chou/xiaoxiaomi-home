const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');
const rootAssets = path.join(root, 'assets');
const srcAssets = path.join(src, 'assets');

function copyFile(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function copyDir(from, to) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(source, target);
    else if (entry.isFile()) copyFile(source, target);
  }
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
copyFile(path.join(src, 'index.html'), path.join(dist, 'index.html'));
copyFile(path.join(src, 'styles.css'), path.join(dist, 'styles.css'));
copyDir(srcAssets, path.join(dist, 'assets'));
copyDir(rootAssets, path.join(dist, 'assets'));

console.log(`Built ${dist}`);
