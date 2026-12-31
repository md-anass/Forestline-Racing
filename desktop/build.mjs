// Makes desktop/dist/Frostline-<version>.exe. Needs `npm install` here once. Run: npm run build:exe
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.dirname(here), P = (...a) => path.join(here, ...a), R = (...a) => path.join(root, ...a), pkg = JSON.parse(fs.readFileSync(P('package.json'))), out = P('out'), app = path.join(out, 'app'), res = path.join(app, 'resources', 'app'), say = (t) => console.log(`${(performance.now() / 1000).toFixed(1)} s  ${t}`);
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(P('dist'), { recursive: true });
fs.cpSync(P('node_modules', 'electron', 'dist'), app, { recursive: true, filter: (f) => !/[\\/]locales[\\/](?!en-US\.pak)/.test(f) && !f.endsWith('default_app.asar') }); fs.renameSync(path.join(app, 'electron.exe'), path.join(app, 'Frostline.exe')); say('Electron copied');
fs.mkdirSync(path.join(res, 'game', 'licenses'), { recursive: true }); fs.copyFileSync(P('main.js'), path.join(res, 'main.js')); fs.writeFileSync(path.join(res, 'package.json'), JSON.stringify({ name: 'frostline', productName: 'Frostline', version: pkg.version, main: 'main.js' }));
await build({ entryPoints: [R('src/main.js')], bundle: true, minify: true, format: 'iife', outfile: path.join(res, 'game', 'game.js'), logLevel: 'warning' });
for (const f of ['index.html', 'assets.js', 'jolt.js']) fs.copyFileSync(R(f), path.join(res, 'game', f)); for (const [a, b] of [[R('LICENSE-jolt.txt'), 'jolt-physics.txt'], [R('node_modules/three/LICENSE'), 'three.txt'], [R('assets/LICENSE.txt'), 'textures.txt']]) fs.copyFileSync(a, path.join(res, 'game', 'licenses', b));
const ps = (...a) => execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ...a], { stdio: 'inherit' }); ps(P('icon.ps1'), '-Out', path.join(res, 'icon.ico')); say('game built');
const zip = path.join(out, 'game.zip'); execFileSync(path.join(process.env.SystemRoot, 'System32', 'tar.exe'), ['-a', '-c', '-f', zip, '-C', app, ...fs.readdirSync(app)], { stdio: 'inherit' }); say(`packed, ${(fs.statSync(zip).size / 1e6).toFixed(0)} MB`);
const h = createHash('sha256'); for await (const c of fs.createReadStream(zip)) h.update(c); const id = `v${pkg.version}-${h.digest('hex').slice(0, 8)}`;
fs.writeFileSync(path.join(out, 'launcher.cs'), fs.readFileSync(P('launcher.cs'), 'utf8').replace('VERSION', pkg.version).replace('"BUILD"', JSON.stringify(id)));
const exe = P('dist', `Frostline-${pkg.version}.exe`); execFileSync(path.join(process.env.SystemRoot, 'Microsoft.NET', 'Framework64', 'v4.0.30319', 'csc.exe'), ['/nologo', '/target:winexe', '/platform:x64', '/optimize', `/out:${exe}`, `/win32icon:${path.join(res, 'icon.ico')}`, `/resource:${zip},game.zip`, '/r:System.IO.Compression.dll', '/r:System.IO.Compression.FileSystem.dll', path.join(out, 'launcher.cs')], { stdio: 'inherit' });
fs.rmSync(zip); say(`${exe}, ${(fs.statSync(exe).size / 1e6).toFixed(0)} MB, ${id}`);
