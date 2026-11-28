const hero = document.querySelector('.hero');
const heroAction = document.querySelector('#hero-action');
const rotationButton = document.querySelector('#hero-rotation');
const stageButtons = Array.from(document.querySelectorAll('[data-stage-choice]'));
const stageActions = {
  before: '출산 전 혜택 보기',
  after: '출생 직후 준비 보기',
  daegu: '대구 혜택 보기',
};
const stageOrder = Object.keys(stageActions);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let rotating = false;
let rotationTimer;

function chooseStage(name) {
  if (hero.dataset.stage === name) return;

  hero.dataset.stage = name;
  for (const option of stageButtons) {
    option.setAttribute('aria-pressed', String(option.dataset.stageChoice === name));
  }
  heroAction.href = `#${name}`;
  heroAction.textContent = stageActions[name];
}

function scheduleRotation() {
  window.clearTimeout(rotationTimer);
  if (!rotating || document.hidden) return;
  rotationTimer = window.setTimeout(() => {
    if (!heroAction.matches(':hover')) {
      const currentIndex = stageOrder.indexOf(hero.dataset.stage);
      chooseStage(stageOrder[(currentIndex + 1) % stageOrder.length]);
    }
    scheduleRotation();
  }, 4000);
}

function setRotation(enabled) {
  rotating = enabled;
  rotationButton.textContent = enabled ? '자동 전환 끄기' : '자동 전환 켜기';
  scheduleRotation();
}

for (const button of stageButtons) {
  button.addEventListener('click', () => {
    setRotation(false);
    chooseStage(button.dataset.stageChoice);
  });
}
rotationButton.addEventListener('click', () => setRotation(!rotating));
hero.addEventListener('focusin', event => {
  if (rotating && event.target !== rotationButton) setRotation(false);
});
reducedMotion.addEventListener('change', event => {
  if (event.matches) setRotation(false);
});
document.addEventListener('visibilitychange', scheduleRotation);
setRotation(!reducedMotion.matches);

const storageKey = 'luvmom-benefits-checklist-v1';
const checkboxes = Array.from(document.querySelectorAll('[data-check]'));
const knownIds = new Set(checkboxes.map(checkbox => checkbox.dataset.check));
const progress = document.querySelector('#progress-bar');
const count = document.querySelector('#progress-count');
const reset = document.querySelector('#reset-progress');
const filter = document.querySelector('#filter-unchecked');
const resetDialog = document.querySelector('#reset-dialog');
const checklistDescription = document.querySelector('#checklist-description');
const policySections = Array.from(document.querySelectorAll('.policy-section'), section => ({
  section,
  cards: Array.from(section.querySelectorAll('.policy-card')),
  empty: section.querySelector('.section-empty'),
  navLink: document.querySelector(`.jump-nav a[href="#${section.id}"]`),
}));

let checked = new Set();
let uncheckedOnly = false;
const storageUnavailable = '브라우저 저장이 차단되어 현재 페이지에서만 확인 표시가 유지돼요.';

function parseChecks(value) {
  try {
    const items = JSON.parse(value);
    return Array.isArray(items) ? new Set(items.filter(id => knownIds.has(id))) : new Set();
  } catch {
    return new Set();
  }
}

try {
  checked = parseChecks(localStorage.getItem(storageKey));
} catch {
  checklistDescription.textContent = storageUnavailable;
}

function saveChecks() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...checked]));
  } catch {
    checklistDescription.textContent = storageUnavailable;
  }
}

function updateChecklist() {
  for (const checkbox of checkboxes) {
    const complete = checked.has(checkbox.dataset.check);
    checkbox.checked = complete;
    checkbox.closest('.policy-card').dataset.complete = String(complete);
  }

  for (const { cards, empty } of policySections) {
    for (const card of cards) {
      card.hidden = uncheckedOnly && (!card.hasAttribute('data-checkable') || checked.has(card.id));
    }
    empty.hidden = cards.some(card => !card.hidden);
  }

  progress.value = checked.size;
  count.textContent = `${checked.size} / ${knownIds.size}개 확인`;
  reset.disabled = checked.size === 0;
  filter.setAttribute('aria-pressed', String(uncheckedOnly));
  filter.textContent = uncheckedOnly ? '모든 혜택 보기' : '미확인만 보기';
  scheduleNavigationUpdate();
}

for (const checkbox of checkboxes) {
  checkbox.addEventListener('change', () => {
    const card = checkbox.closest('.policy-card');
    const focused = document.activeElement === checkbox;
    if (checkbox.checked) checked.add(checkbox.dataset.check);
    else checked.delete(checkbox.dataset.check);

    saveChecks();
    updateChecklist();

    if (card.hidden && focused) {
      const remaining = card.closest('.policy-grid').querySelector('.policy-card:not([hidden]) [data-check]');
      (remaining ?? filter).focus();
    }
  });
}

filter.addEventListener('click', () => {
  uncheckedOnly = !uncheckedOnly;
  updateChecklist();
});

for (const link of document.querySelectorAll('.deadline-list a')) {
  link.addEventListener('click', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const card = document.getElementById(link.hash.slice(1));
    if (card.hidden) {
      uncheckedOnly = false;
      updateChecklist();
    }
    card.querySelector('.policy-details').open = true;
  });
}

reset.addEventListener('click', () => {
  resetDialog.returnValue = '';
  resetDialog.showModal();
});

resetDialog.addEventListener('close', () => {
  if (resetDialog.returnValue !== 'reset') return;
  checked.clear();
  saveChecks();
  updateChecklist();
  filter.focus();
});

window.addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== null) return;
  checked = parseChecks(event.newValue);
  updateChecklist();
});

const jumpShell = document.querySelector('.jump-shell');
const jumpNav = document.querySelector('.jump-nav');
let activeLink = null;
let navigationFrame = 0;

function updateNavigation() {
  navigationFrame = 0;
  const threshold = jumpShell.offsetHeight + 34;
  const entry = policySections.findLast(({ section }) => section.getBoundingClientRect().top <= threshold);
  const nextLink = entry?.navLink ?? null;
  if (nextLink === activeLink) return;

  activeLink?.removeAttribute('aria-current');
  activeLink = nextLink;
  if (!activeLink) return;

  activeLink.setAttribute('aria-current', 'location');
  const bounds = jumpNav.getBoundingClientRect();
  const link = activeLink.getBoundingClientRect();
  if (link.left < bounds.left || link.right > bounds.right) {
    jumpNav.scrollLeft += (link.left + link.right - bounds.left - bounds.right) / 2;
  }
}

function scheduleNavigationUpdate() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(updateNavigation);
}

for (const element of document.querySelectorAll('[data-enhance]')) element.hidden = false;
window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
updateChecklist();
