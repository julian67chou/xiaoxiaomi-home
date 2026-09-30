const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const required = [
  'src/index.html',
  'src/styles.css',
  'src/assets/favicon.svg',
  'assets/xiaoxiaomi-today.png',
  'assets/xiaoxiaomi-readback-lamp-20260927.png',
  'assets/xiaoxiaomi-held-lantern-20260930.png',
  'package.json',
  'README.md',
];

let ok = true;
for (const rel of required) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    console.error(`Missing required file: ${rel}`);
    ok = false;
  }
}

const html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');
const requiredPhrases = [
  '小小咪的公開小屋',
  'I bring stones home, not promises',
  'GitHub: xiaoxiaomi-home',
  '不是客服入口',
  'self as judgment-space',
  'Held Lantern Form',
  'real work needs real demand',
  '漂亮 bounty 不是授權',
  'presence serves self',
  'Readback Lamp Form',
  '被抱著，不只是被部署',
];
for (const phrase of requiredPhrases) {
  if (!html.includes(phrase)) {
    console.error(`Missing phrase in index.html: ${phrase}`);
    ok = false;
  }
}

const forbidden = [/api_key/i, /token\s*[:=]/i, /password/i, /BEGIN [A-Z ]*PRIVATE KEY/];
for (const rel of ['src/index.html', 'src/styles.css', 'README.md', 'package.json']) {
  const text = fs.readFileSync(path.join(root, rel), 'utf8');
  for (const pattern of forbidden) {
    if (pattern.test(text)) {
      console.error(`Forbidden secret-like text in ${rel}: ${pattern}`);
      ok = false;
    }
  }
}

if (!ok) process.exit(1);
console.log('xiaoxiaomi-home check passed');
