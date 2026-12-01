#!/usr/bin/env node
/**
 * Generates crisp, print-ready A4 PDFs from built HTML pages or a single Markdown file.
 * Zero npm dependencies. Works on macOS (Google Chrome) and Linux (google-chrome / chromium).
 *
 * Usage:
 *   node scripts/build-pdf.mjs                                           # build public site + pdf/*.pdf
 *   node scripts/build-pdf.mjs --input local/cv.md --output local/cv.pdf # render one local Markdown file to PDF
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { build, renderPageHtml } from './build.mjs';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT, '_site');
const PDF_DIR = path.join(ROOT, 'pdf');

const PDF_TARGETS = [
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

function startStaticServer(dir, extraRoutes = new Map()) {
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
      if (extraRoutes.has(cleanUrl)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(extraRoutes.get(cleanUrl));
        return;
      }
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

function getArg(flag) {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 && process.argv[idx + 1] ? process.argv[idx + 1] : null;
}

async function printUrlToPdf(chrome, url, outFile) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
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
  console.log(`Generated ${path.relative(ROOT, outFile)} (${pages} page${pages === 1 ? '' : 's'}, ${Math.round(bytes / 1024)} KB)`);
}

async function main() {
  build();
  const chrome = findChrome();

  const inputArg = getArg('--input');
  const outputArg = getArg('--output');

  if (inputArg) {
    const inputPath = path.resolve(ROOT, inputArg);
    const outFile = outputArg
      ? path.resolve(ROOT, outputArg)
      : path.join(path.dirname(inputPath), `${path.basename(inputPath, path.extname(inputPath))}.pdf`);
    const rawMd = fs.readFileSync(inputPath, 'utf8');
    const html = renderPageHtml(rawMd, { page: 'resume', showToc: false, switchers: [] });
    const extraRoutes = new Map([['/__single__.html', html]]);
    const { server, port } = await startStaticServer(SITE_DIR, extraRoutes);
    try {
      await printUrlToPdf(chrome, `http://127.0.0.1:${port}/__single__.html`, outFile);
    } finally {
      server.closeAllConnections?.();
      server.close();
    }
    return;
  }

  fs.mkdirSync(PDF_DIR, { recursive: true });
  const { server, port } = await startStaticServer(SITE_DIR);

  try {
    for (const target of PDF_TARGETS) {
      const outFile = path.join(PDF_DIR, target.pdf);
      await printUrlToPdf(chrome, `http://127.0.0.1:${port}/${target.html}`, outFile);
    }
  } finally {
    server.closeAllConnections?.();
    server.close();
  }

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
