// ═══════════════════════════════════════════════════════════════════════════════
// Medicina — University of Tuzla Faculty of Medicine
// Interactive Medical Curriculum Platform
// ═══════════════════════════════════════════════════════════════════════════════

import { CURRICULUM } from './data/curriculum.js';

// ─── State ──────────────────────────────────────────────────────────────────

let currentYear = 1;
let currentView = 'overview'; // 'overview' | 'detail'
let currentSubject = null;

// ─── DOM References ─────────────────────────────────────────────────────────

const $yearTabs = document.getElementById('year-tabs');
const $yearHero = document.getElementById('year-hero');
const $subjectsGrid = document.getElementById('subjects-grid');
const $subjectDetail = document.getElementById('subject-detail');
const $yearOverview = document.getElementById('year-overview');
const $detailHeader = document.getElementById('detail-header');
const $detailBody = document.getElementById('detail-body');
const $detailSidebar = document.getElementById('detail-sidebar');
const $detailYearNum = document.getElementById('detail-year-num');
const $detailBack = document.getElementById('detail-back');
const $brainBack = document.getElementById('brain-back');
const $searchInput = document.getElementById('global-search');
const $searchResults = document.getElementById('search-results');
const $loading = document.getElementById('loading-overlay');
const $footerYear = document.getElementById('footer-year');

// ─── Initialize ─────────────────────────────────────────────────────────────

function init() {
  renderYearTabs();
  renderYear(1);
  setupSearch();
  setupNavigation();

  // Hide loading
  requestAnimationFrame(() => {
    $loading.classList.add('hidden');
    setTimeout(() => $loading.style.display = 'none', 300);
  });

  $footerYear.textContent = new Date().getFullYear();
}

// ─── Year Tabs ──────────────────────────────────────────────────────────────

function renderYearTabs() {
  $yearTabs.innerHTML = '';
  for (let y = 1; y <= 6; y++) {
    const data = CURRICULUM[y];
    const btn = document.createElement('button');
    btn.className = 'year-tab' + (y === currentYear ? ' active' : '');
    btn.textContent = `Year ${y}`;
    btn.title = data.title;
    btn.addEventListener('click', () => switchYear(y));
    $yearTabs.appendChild(btn);
  }
}

function switchYear(year) {
  currentYear = year;
  showView('overview');
  renderYear(year);
  renderYearTabs();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Year Overview ──────────────────────────────────────────────────────────

function renderYear(year) {
  const data = CURRICULUM[year];
  if (!data) return;

  // Hero
  $yearHero.innerHTML = `
    <div class="year-number">${year}</div>
    <h2>${data.title}</h2>
    <div class="year-subtitle">${data.subtitle}</div>
    <div class="year-desc">${data.description}</div>
    <div class="year-credits">${data.credits} ECTS Credits • ${data.subjects.length} Subjects</div>
  `;

  // Subject cards
  $subjectsGrid.innerHTML = '';
  data.subjects.forEach(subject => {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.style.setProperty('--card-color', subject.color || 'var(--accent)');

    const sem = subject.semester === 1 ? 'Semester 1' : 'Semester 2';
    const totalHours = subject.hours.lecture + subject.hours.practice + (subject.hours.lab || 0);

    card.innerHTML = `
      <div class="card-header">
        <span class="card-semester">${sem}</span>
        <span class="card-credits">${subject.credits} ECTS</span>
      </div>
      <div class="card-name">${subject.name}</div>
      <div class="card-name-latin">${subject.nameLatin}</div>
      <div class="card-desc">${subject.description}</div>
      <div class="card-footer">
        <span>📖 ${totalHours}h total</span>
        <span>📝 ${subject.topics.length} topics</span>
        <span>📋 ${subject.examFormat.split('+')[0].trim()}</span>
      </div>
    `;

    card.addEventListener('click', () => openSubject(subject));
    $subjectsGrid.appendChild(card);
  });
}

// ─── Subject Detail ─────────────────────────────────────────────────────────

function openSubject(subject) {
  currentSubject = subject;
  showView('detail');

  $detailYearNum.textContent = currentYear;
  const data = CURRICULUM[currentYear];

  // Header
  $detailHeader.style.setProperty('--detail-color', subject.color || 'var(--accent)');
  const totalHours = subject.hours.lecture + subject.hours.practice + (subject.hours.lab || 0);

  $detailHeader.innerHTML = `
    <h2>${subject.name}</h2>
    <div class="detail-latin">${subject.nameLatin}</div>
    <div class="detail-desc">${subject.description}</div>
    <div class="detail-meta">
      <div class="meta-chip"><strong>${subject.credits}</strong> ECTS</div>
      <div class="meta-chip"><strong>${totalHours}</strong> hours total</div>
      <div class="meta-chip">Semester <strong>${subject.semester}</strong></div>
      <div class="meta-chip">Year <strong>${currentYear}</strong></div>
    </div>
  `;

  // Main body — topics + outcomes
  $detailBody.innerHTML = `
    <div class="detail-main">
      <div class="detail-section">
        <h3><span class="section-icon">📚</span> Topics Covered (${subject.topics.length})</h3>
        <ul class="topic-list">
          ${subject.topics.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-section">
        <h3><span class="section-icon">🎯</span> Learning Outcomes</h3>
        <ul class="outcomes-list">
          ${subject.learningOutcomes.map(o => `<li>${o}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;

  // Sidebar — hours, textbooks, exam
  $detailSidebar.innerHTML = `
    <div class="sidebar-card">
      <h4>⏱ Weekly Hours Breakdown</h4>
      <div class="hours-grid">
        <div class="hours-item">
          <span class="h-num">${subject.hours.lecture}</span>
          <span class="h-label">Lecture</span>
        </div>
        <div class="hours-item">
          <span class="h-num">${subject.hours.practice}</span>
          <span class="h-label">Practice</span>
        </div>
        <div class="hours-item">
          <span class="h-num">${subject.hours.lab || 0}</span>
          <span class="h-label">Lab</span>
        </div>
      </div>
    </div>
    <div class="sidebar-card">
      <h4>📝 Examination</h4>
      <div class="exam-badge">${subject.examFormat}</div>
    </div>
    <div class="sidebar-card">
      <h4>📚 Key Textbooks</h4>
      <ul class="textbook-list">
        ${subject.keyTextbooks.map(tb => `<li>${tb}</li>`).join('')}
      </ul>
    </div>
    ${subject.professor ? `
    <div class="sidebar-card">
      <h4>👨‍🏫 Professor</h4>
      <p>${subject.professor}</p>
    </div>
    ` : ''}
  `;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── View Management ────────────────────────────────────────────────────────

function showView(view) {
  currentView = view;
  $yearOverview.classList.toggle('active', view === 'overview');
  $subjectDetail.classList.toggle('active', view === 'detail');
  document.getElementById('brain-viewer').classList.remove('active');
}

// ─── Navigation ─────────────────────────────────────────────────────────────

function setupNavigation() {
  $detailBack.addEventListener('click', () => showView('overview'));
  $brainBack.addEventListener('click', () => showView('overview'));
}

// ─── Search ─────────────────────────────────────────────────────────────────

function setupSearch() {
  $searchInput.addEventListener('input', onSearch);
  $searchInput.addEventListener('focus', onSearch);

  // Close search on click outside
  document.addEventListener('click', (e) => {
    if (!$searchInput.contains(e.target) && !$searchResults.contains(e.target)) {
      $searchResults.classList.remove('visible');
    }
  });
}

function onSearch() {
  const query = $searchInput.value.trim().toLowerCase();
  if (query.length < 2) {
    $searchResults.classList.remove('visible');
    return;
  }

  const results = [];
  for (let y = 1; y <= 6; y++) {
    const data = CURRICULUM[y];
    for (const subject of data.subjects) {
      const searchText = [
        subject.name,
        subject.nameLatin,
        subject.description,
        ...subject.topics,
        ...subject.keyTextbooks
      ].join(' ').toLowerCase();

      if (searchText.includes(query)) {
        results.push({ subject, year: y });
      }
    }
  }

  if (results.length === 0) {
    $searchResults.innerHTML = '<div class="search-result-item"><div class="sr-name" style="color:var(--text-muted)">No results found</div></div>';
  } else {
    $searchResults.innerHTML = results.slice(0, 10).map(r => `
      <div class="search-result-item" data-year="${r.year}" data-subject-id="${r.subject.id}">
        <div class="sr-name">${highlightMatch(r.subject.name, query)}</div>
        <div class="sr-year">Year ${r.year} • ${r.subject.credits} ECTS • ${r.subject.nameLatin}</div>
      </div>
    `).join('');

    // Attach click handlers
    $searchResults.querySelectorAll('.search-result-item[data-subject-id]').forEach(el => {
      el.addEventListener('click', () => {
        const year = parseInt(el.dataset.year);
        const subjectId = el.dataset.subjectId;
        const subject = CURRICULUM[year].subjects.find(s => s.id === subjectId);
        if (subject) {
          currentYear = year;
          renderYearTabs();
          openSubject(subject);
          $searchResults.classList.remove('visible');
          $searchInput.value = '';
        }
      });
    });
  }

  $searchResults.classList.add('visible');
}

function highlightMatch(text, query) {
  const idx = text.toLowerCase().indexOf(query);
  if (idx === -1) return text;
  return text.slice(0, idx) + '<mark style="background:var(--accent-dim);color:var(--text-primary);padding:0 2px;border-radius:2px;">' + text.slice(idx, idx + query.length) + '</mark>' + text.slice(idx + query.length);
}

// ─── Keyboard Shortcuts ─────────────────────────────────────────────────────

document.addEventListener('keydown', (e) => {
  // Number keys 1-6 to switch years
  if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
    switchYear(parseInt(e.key));
  }

  // Escape to go back
  if (e.key === 'Escape') {
    if (currentView === 'detail') {
      showView('overview');
    } else {
      $searchResults.classList.remove('visible');
      $searchInput.blur();
    }
  }

  // / to focus search
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    $searchInput.focus();
  }
});

// ─── Boot ───────────────────────────────────────────────────────────────────

init();
