// 暮光 Vignette, desktop shell. The app itself is the same web app, in ./app, served from a private app:// address
// (the RAW decoder and the AI models cannot load from file://). Photos stay on this computer.
const { app, BrowserWindow, Menu, protocol, net, shell, session } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const ROOT = path.join(__dirname, 'app'), HOME = 'app://vignette/index.html';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
app.commandLine.appendSwitch('disable-component-update');   // no background requests of its own
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
let win = null;
function menu() {
  const zh = !/^en/i.test(app.getLocale()), t = (a, b) => (zh ? a : b);
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: t('檔案', 'File'), submenu: [{ label: t('重新載入', 'Reload'), role: 'reload', accelerator: 'F5' }, { type: 'separator' }, { label: t('結束', 'Quit'), role: 'quit' }] },
    { label: t('檢視', 'View'), submenu: [{ label: t('全螢幕', 'Full screen'), role: 'togglefullscreen' }, { label: t('開發者工具', 'Developer tools'), role: 'toggleDevTools' }] }
  ]));
}
function open() {
  win = new BrowserWindow({ width: 1440, height: 920, minWidth: 900, minHeight: 600, backgroundColor: '#0b0b0b', show: false, autoHideMenuBar: true, title: '暮光 Vignette', icon: path.join(__dirname, 'app', 'icons', 'app-512.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false } });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.on('page-title-updated', e => e.preventDefault());
  // links leave the app; the app itself never navigates elsewhere
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://vignette/')) e.preventDefault(); });
  win.loadURL(HOME); win.on('closed', () => { win = null; });
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  protocol.handle('app', async req => {
    const u = new URL(req.url), f = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname)));
    if (u.host !== 'vignette' || (f !== ROOT && !f.startsWith(ROOT + path.sep))) return new Response('Not allowed', { status: 403 });
    if (!fs.existsSync(f) || !fs.statSync(f).isFile()) return new Response('Not found', { status: 404 });
    const r = await net.fetch(pathToFileURL(f).toString());
    return new Response(r.body, { status: 200, headers: { 'Content-Type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' } });
  });
  // the app needs the clipboard, full screen and the folders the user picks; nothing else is granted
  session.defaultSession.setSpellCheckerEnabled(false);   // it would fetch dictionaries
  const OK = ['clipboard-sanitized-write', 'fullscreen', 'fileSystem'];
  session.defaultSession.setPermissionRequestHandler((w, p, cb) => cb(OK.includes(p)));
  menu(); open();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) open(); });
});
app.on('window-all-closed', () => app.quit());
