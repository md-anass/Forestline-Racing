// The Windows version: the game's own files in a window of its own. Nothing is loaded from the internet.
const { app, BrowserWindow, Menu, protocol, session } = require('electron');
const fs = require('node:fs'), path = require('node:path');

const GAME = path.join(__dirname, 'game'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.txt': 'text/plain', '.svg': 'image/svg+xml' };
app.commandLine.appendSwitch('force_high_performance_gpu'); // laptops with two graphics chips: take the fast one
// a fixed address of its own, so that saved games are found again after every update
protocol.registerSchemesAsPrivileged([{ scheme: 'game', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

let win = null;
if (!app.requestSingleInstanceLock()) app.quit(); else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    protocol.handle('game', async (q) => {
      const p = decodeURIComponent(new URL(q.url).pathname), f = path.normalize(path.join(GAME, p === '/' ? 'index.html' : p)); if (!f.startsWith(GAME + path.sep)) return new Response('', { status: 403 });
      try { return new Response(await fs.promises.readFile(f), { headers: { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' } }); } catch { return new Response('', { status: 404 }); }
    });
    session.defaultSession.setPermissionRequestHandler((w, what, ok) => ok(what === 'pointerLock' || what === 'fullscreen'));
    Menu.setApplicationMenu(null);
    win = new BrowserWindow({ width: 1280, height: 720, minWidth: 800, minHeight: 500, backgroundColor: '#10151b', title: 'Frostline', icon: path.join(__dirname, 'icon.ico'), show: false, webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: true } });
    win.once('ready-to-show', () => { win.maximize(); win.show(); });
    win.webContents.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && (k.key === 'F11' || (k.key === 'Enter' && k.alt))) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', (e, u) => { if (!String(u || e.url).startsWith('game://')) e.preventDefault(); });
    setInterval(() => session.defaultSession.flushStorageData(), 5000); // write saved games to the disk at once, so that not even a crash loses them
    win.loadURL('game://frostline/');
  });
  app.on('window-all-closed', () => app.quit());
}
