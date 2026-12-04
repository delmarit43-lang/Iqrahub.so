// IqraHub System Frontend Entry Point (HTML5 + CSS3 + Vanilla JavaScript)

import { setTheme, getTheme, setLang, getLang } from './store.js';
import { resolveAuthorizedRoute } from './router.js';
import { renderLoginView, renderShell } from './shell.js';
import { closeModal, renderErrorBanner } from './ui.js';
import { renderDashboardPage } from './pages/dashboard.js';
import { renderStudentsPage, renderStudentProfilePage } from './pages/students.js';
import { renderTeachersPage } from './pages/teachers.js';
import { renderClassesPage } from './pages/classes.js';
import { renderQuranPage, renderQuranLessonsPage } from './pages/quran.js';
import { renderAttendancePage } from './pages/attendance.js';
import { renderEvaluationsPage } from './pages/evaluations.js';
import { renderExamsPage } from './pages/exams.js';
import { renderParentsPage } from './pages/parents.js';
import { renderAnnouncementsPage } from './pages/announcements.js';
import { renderFeesPage } from './pages/fees.js';
import { renderReportsPage } from './pages/reports.js';
import { renderSettingsPage, renderProfilePage } from './pages/settings.js';
import { renderManagementPage } from './pages/management.js';

function renderCurrentRoute() {
  const appEl = document.getElementById('app');
  if (!appEl) return;

  closeModal();
  const { route, param } = resolveAuthorizedRoute();

  if (route === 'login') {
    renderLoginView(appEl, renderCurrentRoute);
    return;
  }

  const pageMap = {
    dashboard: (el) => renderDashboardPage(el),
    students: (el) => (param ? renderStudentProfilePage(el, param) : renderStudentsPage(el)),
    teachers: (el) => renderTeachersPage(el),
    classes: (el) => renderClassesPage(el),
    hifz: (el) => renderManagementPage(el, 'hifz'),
    revision: (el) => renderManagementPage(el, 'revision'),
    'quran-lessons': (el) => renderQuranLessonsPage(el),
    tarbiyah: (el) => renderManagementPage(el, 'tarbiyah'),
    curriculum: (el) => renderManagementPage(el, 'curriculum'),
    homework: (el) => renderManagementPage(el, 'homework'),
    resources: (el) => renderManagementPage(el, 'resources'),
    quran: (el) => renderQuranPage(el),
    attendance: (el) => renderAttendancePage(el),
    'staff-attendance': (el) => renderManagementPage(el, 'staff-attendance'),
    timetable: (el) => renderManagementPage(el, 'timetable'),
    calendar: (el) => renderManagementPage(el, 'calendar'),
    'academic-years': (el) => renderManagementPage(el, 'academic-years'),
    evaluations: (el) => renderEvaluationsPage(el),
    exams: (el) => renderExamsPage(el),
    parents: (el) => renderParentsPage(el),
    children: (el) => (param ? renderStudentProfilePage(el, param) : renderParentsPage(el)),
    announcements: (el) => renderAnnouncementsPage(el),
    messages: (el) => renderManagementPage(el, 'messages'),
    fees: (el) => renderFeesPage(el),
    payroll: (el) => renderManagementPage(el, 'payroll'),
    reports: (el) => renderReportsPage(el),
    activity: (el) => renderManagementPage(el, 'activity'),
    branches: (el) => renderManagementPage(el, 'branches'),
    settings: (el) => renderSettingsPage(el),
    profile: (el) => renderProfilePage(el),
  };

  const renderPage = pageMap[route] || pageMap.dashboard;
  renderShell(appEl, route, (contentEl) => {
    try {
      renderPage(contentEl);
    } catch (err) {
      contentEl.innerHTML = renderErrorBanner(
        `Unable to load this section cleanly (${err?.message || 'unexpected error'}).`,
        'retry-view-btn',
      );
      contentEl.querySelector('#retry-view-btn')?.addEventListener('click', renderCurrentRoute);
    }
  });
}

// Initialize saved theme and language
setTheme(getTheme());
setLang(getLang());

// Keyboard shortcuts: Ctrl/Cmd+K focuses search, Escape closes open drawer/dropdowns
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  } else if (e.key === 'Escape') {
    const shell = document.getElementById('app-shell');
    const backdrop = document.getElementById('drawer-backdrop');
    if (shell && shell.classList.contains('drawer-open')) {
      shell.classList.remove('drawer-open');
      if (backdrop) backdrop.hidden = true;
    }
    const notifMenu = document.getElementById('notif-menu');
    const profMenu = document.getElementById('profile-menu');
    const searchRes = document.getElementById('global-search-results');
    if (notifMenu) notifMenu.hidden = true;
    if (profMenu) profMenu.hidden = true;
    if (searchRes) searchRes.hidden = true;
  }
});

window.addEventListener('hashchange', renderCurrentRoute);
renderCurrentRoute();
