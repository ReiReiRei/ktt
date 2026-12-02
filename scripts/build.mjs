#!/usr/bin/env node
/**
 * Zero-dependency static site generator for Dmitry Lakhvich's personal page & resumes.
 * Reads Markdown files with YAML frontmatter from content/*.md
 * and writes clean, self-contained static HTML to _site/.
 *
 * Usage:
 *   node scripts/build.mjs           # build once into _site/
 *   node scripts/build.mjs --serve   # build and serve locally on http://127.0.0.1:8080
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const CONTENT_DIR = path.join(ROOT, 'content');
const ASSETS_DIR = path.join(ROOT, 'assets');
const PDF_DIR = path.join(ROOT, 'pdf');
const OUT_DIR = path.join(ROOT, '_site');

const PAGES = {
  contact: {
    md: 'content/contact.md',
    out: 'contact.html',
    eyebrow: '03 // Contact',
  },
  about: {
    md: 'content/about.md',
    out: 'index.html',
    eyebrow: '00 // Personal Profile',
    switchers: [
      { eyebrow: '1-Page Summary', title: 'Short Resume →', desc: 'Condensed overview formatted for 1-page PDF print.', href: './short.html' },
      { eyebrow: 'Complete CV', title: 'Full Resume →', desc: 'Detailed experience, architecture, talks, and publications.', href: './resume.html' },
    ],
  },
  short: {
    md: 'content/resume-short.md',
    out: 'short.html',
    pdf: 'pdf/Dmitry_Lakhvich_CV_Short.pdf',
    eyebrow: '01 // 1-Page Executive Summary',
    switchers: [
      { eyebrow: 'Overview', title: '← About Me', desc: 'Current projects, philosophy, and topics to discuss.', href: './index.html' },
      { eyebrow: 'Complete CV', title: 'Full Resume →', desc: 'Detailed experience, open-source work, and publications.', href: './resume.html' },
    ],
  },
  resume: {
    md: 'content/resume.md',
    out: 'resume.html',
    pdf: 'pdf/Dmitry_Lakhvich_CV.pdf',
    eyebrow: '02 // Full Curriculum Vitae',
    printable: true,
    showToc: true,
    switchers: [
      { eyebrow: 'Overview', title: '← About Me', desc: 'Concise personal page and current focus.', href: './index.html' },
      { eyebrow: '1-Page Summary', title: 'Short Resume →', desc: 'Compact 1-page version ready for PDF export.', href: './short.html' },
    ],
  },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function unquoteYaml(val) {
  const s = val.trim();
  if (s === 'true') return true;
  if (s === 'false') return false;
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    const inner = s.slice(1, -1);
    return s.startsWith('"') ? inner.replace(/\\"/g, '"').replace(/\\\\/g, '\\') : inner;
  }
  return s;
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: normalized };
  }

  const yamlLines = match[1].split('\n');
  const meta = {};
  let currentListKey = null;
  let currentObj = null;

  for (const rawLine of yamlLines) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;

    const nestedMatch = rawLine.match(/^ {4}([A-Za-z0-9_-]+):\s*(.*)$/);
    if (nestedMatch && currentListKey && currentObj) {
      currentObj[nestedMatch[1]] = unquoteYaml(nestedMatch[2]);
      continue;
    }

    const listObjMatch = rawLine.match(/^ {2}-\s+([A-Za-z0-9_-]+):\s*(.*)$/);
    if (listObjMatch && currentListKey) {
      currentObj = { [listObjMatch[1]]: unquoteYaml(listObjMatch[2]) };
      meta[currentListKey].push(currentObj);
      continue;
    }

    const listScalarMatch = rawLine.match(/^ {2}-\s+(.*)$/);
    if (listScalarMatch && currentListKey) {
      currentObj = null;
      meta[currentListKey].push(unquoteYaml(listScalarMatch[1]));
      continue;
    }

    const topMatch = rawLine.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (topMatch) {
      const key = topMatch[1];
      const val = topMatch[2].trim();
      if (val === '') {
        meta[key] = [];
        currentListKey = key;
        currentObj = null;
      } else {
        meta[key] = unquoteYaml(val);
        currentListKey = null;
        currentObj = null;
      }
    }
  }

  return { meta, body: match[2] };
}

function slugify(text) {
  const plain = text
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~[\]()]/g, '')
    .trim()
    .toLowerCase();
  const slug = plain
    .replace(/[^\p{L}\p{N}\s-]+/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return slug || 'section';
}

function formatEmphasis(str) {
  let out = str;
  out = out.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  out = out.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
  return out;
}

function renderInline(raw) {
  const codeTokens = [];
  const linkTokens = [];

  // 1. Extract inline code spans first
  let text = raw.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  // 2. Escape remaining HTML
  text = escapeHtml(text);

  // 3. Images ![alt](src)
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => {
    const idx = linkTokens.length;
    linkTokens.push(`<img src="${src}" alt="${alt}" loading="lazy">`);
    return `\u0000LINK${idx}\u0000`;
  });

  // 4. Links [label](url) — protect whole anchor so underscores in URLs are never touched
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    const idx = linkTokens.length;
    const isExternal = /^https?:\/\//i.test(url);
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    const inner = formatEmphasis(label);
    linkTokens.push(`<a href="${url}"${attrs}>${inner}</a>`);
    return `\u0000LINK${idx}\u0000`;
  });

  // 5. Bold, italic, strikethrough
  text = formatEmphasis(text);

  // 6. Restore protected tokens
  text = text.replace(/\u0000LINK(\d+)\u0000/g, (_, i) => linkTokens[Number(i)]);
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codeTokens[Number(i)]);

  return text;
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line) {
  return /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(line.trim());
}

function renderMarkdown(rawBody, { stripLeadingH1 = true } = {}) {
  const cleaned = rawBody.replace(/<!--[\s\S]*?-->/g, '').replace(/\r\n/g, '\n');
  const lines = cleaned.split('\n');
  let startIndex = 0;

  while (startIndex < lines.length && lines[startIndex].trim() === '') {
    startIndex++;
  }
  if (stripLeadingH1 && startIndex < lines.length && /^#\s+/.test(lines[startIndex])) {
    startIndex++;
  }

  const headings = [];
  const usedIds = new Map();
  const html = [];
  let i = startIndex;

  function uniqueId(base) {
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  function parseList(startIdx, baseIndent, ordered) {
    const tag = ordered ? 'ol' : 'ul';
    const items = [];
    let idx = startIdx;

    while (idx < lines.length) {
      const line = lines[idx];
      if (!line.trim()) {
        idx++;
        continue;
      }

      const itemPattern = ordered ? /^(\s*)\d+\.\s+(.*)$/ : /^(\s*)[-*]\s+(.*)$/;
      const m = line.match(itemPattern);
      if (!m) break;

      const indent = m[1].length;
      if (indent < baseIndent) break;

      if (indent > baseIndent) {
        const subOrdered = /^\s*\d+\.\s+/.test(line);
        const sub = parseList(idx, indent, subOrdered);
        if (items.length > 0) {
          items[items.length - 1] += '\n' + sub.html;
        }
        idx = sub.nextIdx;
        continue;
      }

      let itemContent = renderInline(m[2].trim());
      idx++;

      while (idx < lines.length) {
        const nextLine = lines[idx];
        if (!nextLine.trim()) {
          let peek = idx + 1;
          while (peek < lines.length && !lines[peek].trim()) peek++;
          if (peek < lines.length) {
            const nextListMatch = lines[peek].match(/^(\s*)(?:[-*]|\d+\.)\s+/);
            if (nextListMatch && nextListMatch[1].length >= baseIndent) {
              idx = peek;
              continue;
            }
          }
          break;
        }
        const subMatch = nextLine.match(/^(\s*)(?:([-*])|(\d+\.))\s+/);
        if (subMatch && subMatch[1].length > baseIndent) {
          const sub = parseList(idx, subMatch[1].length, Boolean(subMatch[3]));
          itemContent += '\n' + sub.html;
          idx = sub.nextIdx;
        } else {
          break;
        }
      }

      items.push(`<li>${itemContent}</li>`);
    }

    return {
      html: `<${tag}>\n${items.join('\n')}\n</${tag}>`,
      nextIdx: idx,
    };
  }

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    const fenceMatch = trimmed.match(/^```([A-Za-z0-9_-]*)$/);
    if (fenceMatch) {
      const lang = fenceMatch[1];
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : '';
      html.push(`<pre><code${cls}>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    if (/^(?:---|\*\*\*|___)$/.test(trimmed)) {
      html.push('<hr>');
      i++;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const id = uniqueId(slugify(text));
      const rendered = renderInline(text);
      if (level === 2) {
        headings.push({ id, text: text.replace(/[*_`]/g, '') });
      }
      html.push(`<h${level} id="${id}">${rendered}</h${level}>`);
      i++;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      html.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`);
      continue;
    }

    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    const ulMatch = line.match(/^(\s*)[-*]\s+/);
    if (ulMatch) {
      const list = parseList(i, ulMatch[1].length, false);
      html.push(list.html);
      i = list.nextIdx;
      continue;
    }

    const olMatch = line.match(/^(\s*)\d+\.\s+/);
    if (olMatch) {
      const list = parseList(i, olMatch[1].length, true);
      html.push(list.html);
      i = list.nextIdx;
      continue;
    }

    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s+|```|>|\s*[-*]\s+|\s*\d+\.\s+|(?:---|\*\*\*|___)$)/.test(lines[i])
    ) {
      if (lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        break;
      }
      paraLines.push(lines[i].trim());
      i++;
    }
    html.push(`<p>${renderInline(paraLines.join(' '))}</p>`);
  }

  return { html: html.join('\n\n'), headings };
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

export function renderPageHtml(rawFile, { page = 'resume', eyebrow = '', pdfHref = '', rawMdHref = '', showToc = false, switchers = [] } = {}) {
  const template = fs.readFileSync(path.join(SRC_DIR, 'template.html'), 'utf8');
  const { meta, body } = parseFrontmatter(rawFile);
  const { html: bodyHtml, headings } = renderMarkdown(body, { stripLeadingH1: true });

  const avatarPath = meta.avatar ? `./${meta.avatar}` : './assets/avatar.jpg';

  const heroLinks = (meta.links || [])
    .map((link) => {
      const primaryCls = link.primary ? ' pill-link--primary' : '';
      return `<a class="pill-link${primaryCls}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} <span class="pill-link__arrow" aria-hidden="true">↗</span></a>`;
    })
    .join('\n        ');

  const metricCards =
    meta.highlights && meta.highlights.length > 0
      ? meta.highlights
          .map(
            (h) => `<div class="metric-card">
          <div class="metric-card__value">${escapeHtml(h.value)}</div>
          <div class="metric-card__label">${escapeHtml(h.label)}</div>
        </div>`
          )
          .join('\n        ')
      : '';

  const interestTags =
    meta.interests && meta.interests.length > 0
      ? `<div class="interest-tags" aria-label="Zones of interest">
        <span class="interest-legend mono">Areas of interest</span>
        ${meta.interests
          .map(
            (tag) =>
              `<span class="interest-tag mono">${escapeHtml(tag)}</span>`
          )
          .join('\n        ')}
      </div>`
      : '';

  const highlightsSection =
    metricCards || interestTags
      ? `<div class="highlights" aria-label="Highlights">
        ${metricCards}
        ${interestTags}
      </div>`
      : '';

  const tocSection =
    showToc && headings.length > 0
      ? `<nav class="toc" aria-label="Sections">
      <span class="toc__label">Sections</span>
      ${headings.map((h) => `<a class="toc__link" href="#${escapeHtml(h.id)}">${escapeHtml(h.text)}</a>`).join('\n      ')}
    </nav>`
      : '';

  const printButton = pdfHref
    ? `<a class="btn-chip btn-chip--print" href="./${pdfHref}" download title="Download PDF">PDF ↓</a>`
    : page === 'short' || page === 'resume'
      ? `<button class="btn-chip btn-chip--print" id="print-btn" type="button" title="Print or save as PDF">PDF / Print</button>`
      : '';

  const robotsMeta = meta.robots
    ? `<meta name="robots" content="${escapeHtml(meta.robots)}">`
    : '';

  const switcherHtml = switchers
    .map(
      (s) => `<a class="switch-card" href="${s.href}">
        <div class="switch-card__eyebrow">${escapeHtml(s.eyebrow)}</div>
        <div class="switch-card__title">${escapeHtml(s.title)}</div>
        <div class="switch-card__desc">${escapeHtml(s.desc)}</div>
      </a>`
    )
    .join('\n      ');

  const pageSwitcher = switcherHtml
    ? `<section class="page-switcher" aria-label="Related pages">\n      ${switcherHtml}\n    </section>`
    : '';

  const replacements = {
    PAGE: escapeHtml(meta.page || page),
    TITLE: escapeHtml(meta.title || meta.name || 'Dmitry Lakhvich'),
    DESCRIPTION: escapeHtml(meta.description || meta.headline || ''),
    ROBOTS_META: robotsMeta,
    NAME: escapeHtml(meta.name || 'Dmitry Lakhvich'),
    HEADING: escapeHtml(meta.heading || meta.name || 'Dmitry Lakhvich'),
    HANDLE: escapeHtml(meta.handle || '@ktt'),
    ROLE: escapeHtml(meta.role || ''),
    HEADLINE: escapeHtml(meta.headline || ''),
    LOCATION: escapeHtml(meta.location || ''),
    UPDATED: escapeHtml(meta.updated || ''),
    AVATAR_URL: avatarPath,
    PAGE_EYEBROW: escapeHtml(eyebrow),
    NAV_ABOUT_ACTIVE: page === 'about' ? 'is-active' : '',
    NAV_SHORT_ACTIVE: page === 'short' ? 'is-active' : '',
    NAV_RESUME_ACTIVE: page === 'resume' ? 'is-active' : '',
    CONTACT_LINK_STATE: page === 'contact' ? 'class="nav__link is-active" aria-current="page"' : 'class="nav__link"',
    RAW_MD_HREF: rawMdHref || '#',
    PRINT_BUTTON: printButton,
    HERO_LINKS: heroLinks,
    FIGURE: page === 'about' ? `<figure class="portrait-plate">
      <img src="${escapeHtml(avatarPath)}" width="940" height="1254" alt="Portrait of ${escapeHtml(meta.name)}">
      <figcaption><span>Personal profile</span> ${escapeHtml(meta.handle)}</figcaption>
    </figure>` : '',
    HIGHLIGHTS_SECTION: highlightsSection,
    TOC_SECTION: tocSection,
    BODY_HTML: page === 'about' ? bodyHtml.split(/(?=^<h2 )/m).map((part) =>
      part.startsWith('<h2 ') ? `<section class="entry">${part}</section>` : part
    ).join('\n') : bodyHtml,
    PAGE_SWITCHER: pageSwitcher,
  };

  let pageHtml = template;
  for (const [key, value] of Object.entries(replacements)) {
    pageHtml = pageHtml.replaceAll(`{{${key}}}`, value);
  }
  return pageHtml;
}

export function build() {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  fs.copyFileSync(path.join(SRC_DIR, 'styles.css'), path.join(OUT_DIR, 'styles.css'));
  fs.copyFileSync(path.join(SRC_DIR, 'app.js'), path.join(OUT_DIR, 'app.js'));
  copyDirRecursive(ASSETS_DIR, path.join(OUT_DIR, 'assets'));
  copyDirRecursive(CONTENT_DIR, path.join(OUT_DIR, 'content'));
  if (fs.existsSync(PDF_DIR)) {
    copyDirRecursive(PDF_DIR, path.join(OUT_DIR, 'pdf'));
  }
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '');

  const generatedFiles = [];

  for (const [page, cfg] of Object.entries(PAGES)) {
    const rawFile = fs.readFileSync(path.join(ROOT, cfg.md), 'utf8');
    const pageHtml = renderPageHtml(rawFile, {
      page,
      eyebrow: cfg.eyebrow,
      pdfHref: cfg.pdf || '',
      rawMdHref: `./${cfg.md}`,
      showToc: Boolean(cfg.showToc || page === 'resume'),
      switchers: cfg.switchers,
    });
    fs.writeFileSync(path.join(OUT_DIR, cfg.out), pageHtml, 'utf8');
    generatedFiles.push(cfg.out);
  }

  console.log(`Built ${generatedFiles.length} pages into ${path.relative(ROOT, OUT_DIR)}/:`);
  for (const f of generatedFiles) {
    console.log(`  - ${f}`);
  }
}

function serve(port = 8080) {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.md': 'text/markdown; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
  };

  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    let filePath = path.join(OUT_DIR, cleanUrl === '/' ? 'index.html' : cleanUrl);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
    if (!filePath.startsWith(OUT_DIR) || !fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`Serving _site/ at http://127.0.0.1:${port}`);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  build();
  if (process.argv.includes('--serve')) {
    const portIdx = process.argv.indexOf('--port');
    const port = portIdx !== -1 && process.argv[portIdx + 1] ? Number(process.argv[portIdx + 1]) : 8080;
    serve(port);
  }
}
