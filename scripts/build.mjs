import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { reviewedOn, sections } from '../src/policies.mjs';

const source = new URL('../src/', import.meta.url);
const output = new URL('../dist/', import.meta.url);
const icons = {
  heart: '<path d="M20.8 8.8c0 4-8.8 9.4-8.8 9.4S3.2 12.8 3.2 8.8A4.1 4.1 0 0 1 12 7.1a4.1 4.1 0 0 1 8.8 1.7Z"/>',
  baby: '<circle cx="12" cy="13" r="8"/><path d="M9 5c0-1.6 1.4-2.7 3-2.7 1.2 0 2.1.8 2.1 1.8M8.5 12h.1m6.8 0h.1m-5.5 4c1.3 1.1 2.7 1.1 4 0"/>',
  gift: '<rect x="3" y="9" width="18" height="4" rx="1"/><path d="M5 13v7h14v-7m-7-4v11m0-11H8.5A2.5 2.5 0 1 1 11 6.5L12 9Zm0 0h3.5A2.5 2.5 0 1 0 13 6.5L12 9Z"/>',
  care: '<rect x="3" y="8" width="18" height="13" rx="3"/><path d="M9 8V5h6v3m-3 3v7m-3.5-3.5h7"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  list: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1m-7 6 1.3 1.3L12 8.7m-4 7 1.3 1.3 2.7-2.7m2.5-4h1.7m-1.7 5.7h1.7"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m6 14 6-6 6 6"/>',
  sparkle: '<path d="M12 2.5c1.2 6.5 3 8.3 9.5 9.5-6.5 1.2-8.3 3-9.5 9.5-1.2-6.5-3-8.3-9.5-9.5 6.5-1.2 8.3-3 9.5-9.5Z"/>',
};

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}

function renderLink([label, href]) {
  const newTab = href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a href="${escapeHtml(href)}"${newTab}>${escapeHtml(label)}</a>`;
}

function renderCard(item) {
  return `<article class="policy-card" id="${item.id}"${item.checkable ? ' data-checkable' : ''}>
    <div class="policy-main">
      <p class="policy-badge">${escapeHtml(item.badge)}</p>
      <h3 id="${item.id}-title">${escapeHtml(item.title)}</h3>
      <p class="policy-summary">${escapeHtml(item.summary)}</p>
      <details class="policy-details">
        <summary><span>조건·공식 안내</span>${icon('down')}</summary>
        <div class="policy-detail-body">
          ${item.detail.split('\n').map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('\n          ')}
          <ul class="source-links">${item.links.map(link => `<li>${renderLink(link)}</li>`).join('')}</ul>
        </div>
      </details>
    </div>
    ${item.checkable ? `<div class="policy-footer" data-enhance hidden>
      <label class="check-label">
        <input type="checkbox" data-check="${item.id}" aria-labelledby="${item.id}-title ${item.id}-check-label">
        <span class="check-box">${icon('check')}</span>
        <span id="${item.id}-check-label">확인했어요</span>
      </label>
    </div>` : ''}
  </article>`;
}

function renderSection(section) {
  return `<section class="policy-section theme-${section.id}" id="${section.id}" aria-labelledby="${section.id}-title">
    ${section.deadlines ? `<aside class="deadline-guide" aria-labelledby="${section.id}-deadline-title">
      <p class="deadline-heading" id="${section.id}-deadline-title">${icon('list')}<span>기한 먼저 확인</span></p>
      <ul class="deadline-list">
        ${section.deadlines.map(([id, label, timing]) => `<li><a href="#${escapeHtml(id)}"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(timing)}</span></a></li>`).join('\n        ')}
      </ul>
    </aside>` : ''}
    <header class="section-banner">
      <div class="section-intro">
        <p class="section-label">${escapeHtml(section.label)}</p>
        <h2 id="${section.id}-title">${escapeHtml(section.title)}</h2>
        <p>${escapeHtml(section.intro)}</p>
      </div>
      <div class="section-art" aria-hidden="true">
        <img src="assets/${section.id}.webp" alt="" width="720" height="480" loading="lazy" decoding="async">
      </div>
    </header>
    <div class="policy-grid">${section.items.map(renderCard).join('\n')}</div>
    <p class="section-empty" hidden>이 섹션의 체크리스트를 모두 확인했어요.</p>
  </section>`;
}

const template = await readFile(new URL('index.html', source), 'utf8');
const siteName = '출산지원 노트';
const values = {
  siteName,
  brand: `<a class="brand" href="#top" aria-label="${siteName}, 맨 위로">
      <img class="brand-mark" src="assets/icon.svg" alt="" width="64" height="64">
      <span>${siteName}</span>
    </a>`,
  navigation: sections.map(section => `<a href="#${section.id}">${icon(section.icon)}<span>${escapeHtml(section.short)}</span></a>`).join('\n'),
  sections: sections.map(renderSection).join('\n'),
  checkCount: sections.flatMap(section => section.items).filter(item => item.checkable).length,
  reviewMonth: reviewedOn.slice(0, 7),
  displayMonth: new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric', month: 'long', timeZone: 'Asia/Seoul',
  }).format(new Date(reviewedOn)),
};

await mkdir(output, { recursive: true });
await cp(new URL('assets/', source), new URL('assets/', output), { recursive: true });
await writeFile(new URL('index.html', output), template.replace(/{{([\w:]+)}}/g, (_, key) => (
  key.startsWith('icon:') ? icon(key.slice(5)) : values[key]
)));
console.log(`Built ${sections.length} sections and ${values.checkCount} checklist items in dist/`);
