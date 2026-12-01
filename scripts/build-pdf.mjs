#!/usr/bin/env node
/**
 * Generates crisp, print-ready A4 PDFs from the built HTML pages using headless Chrome.
 * Zero npm dependencies. Works on macOS (Google Chrome) and Linux (google-chrome / chromium).
 *
 * Usage:
 *   node scripts/build-pdf.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT, '_site');
const PDF_DIR = path.join(ROOT, 'pdf');

const PDF_TARGETS = [
  { html: 'powerx.html', pdf: 'Dmitry_Lakhvich_CV_PowerX.pdf' },
  { html: 'short.html', pdf: 'Dmitry_Lakhvich_CV_Short.pdf' },
  { html: 'resume.html', pdf: 'Dmitry_Lakhvich_CV.pdf' },
];

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }

  for (const cmd of ['google-chrome', 'chromium', 'chromium-browser']) {
    try {
      const found = execFileSync('which', [cmd], { encoding: 'utf8' }).trim();
      if (found) return found;
    } catch {
      // keep searching
    }
  }

  throw new Error('Could not locate Chrome/Chromium binary. Set CHROME_BIN to your Chrome executable.');
}

function startStaticServer(dir) {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.md': 'text/markdown; charset=utf-8',
    '.pdf': 'application/pdf',
  };

  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let filePath = path.join(dir, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!filePath.startsWith(dir) || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });
}

function countPdfPages(filePath) {
  const buf = fs.readFileSync(filePath);
  const matches = buf.toString('latin1').match(/\/Type\s*\/Page\b/g);
  return matches ? matches.length : 0;
}

async function main() {
  // Always ensure fresh HTML build first
  execFileSync(process.execPath, [path.join(__dirname, 'build.mjs')], { stdio: 'inherit' });

  const chrome = findChrome();
  fs.mkdirSync(PDF_DIR, { recursive: true });

  const { server, port } = await startStaticServer(SITE_DIR);

  try {
    for (const target of PDF_TARGETS) {
      const outFile = path.join(PDF_DIR, target.pdf);
      const url = `http://127.0.0.1:${port}/${target.html}`;
      await execFileAsync(chrome, [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--no-pdf-header-footer',
        '--virtual-time-budget=3000',
        `--print-to-pdf=${outFile}`,
        url,
      ]);
      const bytes = fs.statSync(outFile).size;
      const pages = countPdfPages(outFile);
      console.log(`Generated pdf/${target.pdf} (${pages} page${pages === 1 ? '' : 's'}, ${Math.round(bytes / 1024)} KB)`);
    }
  } finally {
    server.closeAllConnections?.();
    server.close();
  }

  // Re-copy pdf/ into _site/pdf/ so local _site/ also serves fresh PDFs
  const sitePdfDir = path.join(SITE_DIR, 'pdf');
  fs.mkdirSync(sitePdfDir, { recursive: true });
  for (const target of PDF_TARGETS) {
    fs.copyFileSync(path.join(PDF_DIR, target.pdf), path.join(sitePdfDir, target.pdf));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
