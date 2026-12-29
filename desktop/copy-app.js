// copies the web app one folder up into ./app, which the desktop shell serves
const fs = require('fs'), path = require('path'), from = path.join(__dirname, '..'), to = path.join(__dirname, 'app');
fs.rmSync(to, { recursive: true, force: true }); fs.mkdirSync(to);
for (const n of ['index.html', 'favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'manifest.webmanifest', 'lib', 'samples', 'README.txt']) fs.cpSync(path.join(from, n), path.join(to, n), { recursive: true });
fs.rmSync(path.join(to, 'lib', 'offline'), { recursive: true, force: true });   // only for a page opened as a file
fs.mkdirSync(path.join(to, 'icons')); for (const n of ['app-192.png', 'app-512.png', 'app-maskable-512.png']) fs.copyFileSync(path.join(from, 'icons', n), path.join(to, 'icons', n));
