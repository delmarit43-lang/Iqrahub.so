// Application Shell: Sidebar, Topbar, Search, Role Switcher, Theme Toggle & Login Portal

import { icon } from './icons.js';
import {
  getState, getRole, setRole, getTheme, toggleTheme,
  getActivePersona, isSidebarCollapsed, setSidebarCollapsed,
  loginSession, logoutSession, saveState,
} from './store.js';
import { esc, showToast } from './ui.js';
import { navigate } from './router.js';

const expandedNavGroups = {};

function syncNavGroupHeights() {
  const compact = document.getElementById('app-shell')?.classList.contains('sidebar-collapsed') && window.innerWidth > 1023;
  document.querySelectorAll('.nav-group').forEach((group) => {
    const items = group.querySelector('.nav-group-items');
    const toggle = group.querySelector('.nav-group-toggle');
    if (!items || !toggle) return;
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    items.style.maxHeight = compact ? 'none' : expanded ? `${items.scrollHeight}px` : '0px';
    items.style.opacity = compact || expanded ? '1' : '0';
    items.style.overflow = compact ? 'visible' : 'hidden';
  });
}

window.addEventListener('resize', syncNavGroupHeights);

export function getNavGroups(role) {
  if (role === 'Teacher') {
    return [
      {
        title: 'Main',
        items: [
          { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
          { route: 'classes', label: 'My Classes', icon: 'classes' },
          { route: 'students', label: 'My Students', icon: 'students' },
        ],
      },
      {
        title: 'Qur\'an Education',
        items: [
          { route: 'attendance', label: 'Attendance', icon: 'attendance' },
          { route: 'quran', label: 'Qur\'an Progress', icon: 'quran' },
          { route: 'evaluations', label: 'Evaluations', icon: 'evaluations' },
          { route: 'exams', label: 'Exams', icon: 'exams' },
        ],
      },
      {
        title: 'Management',
        items: [
          { route: 'announcements', label: 'Announcements', icon: 'announcements' },
        ],
      },
      {
        title: 'System',
        items: [
          { route: 'profile', label: 'Profile', icon: 'user' },
        ],
      },
    ];
  }

  if (role === 'Parent') {
    return [
      {
        title: 'Main',
        items: [
          { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
          { route: 'children', label: 'My Children', icon: 'parents' },
        ],
      },
      {
        title: 'Qur\'an Education',
        items: [
          { route: 'attendance', label: 'Attendance', icon: 'attendance' },
          { route: 'quran', label: 'Qur\'an Progress', icon: 'quran' },
          { route: 'evaluations', label: 'Evaluations', icon: 'evaluations' },
        ],
      },
      {
        title: 'Management',
        items: [
          { route: 'announcements', label: 'Announcements', icon: 'announcements' },
          { route: 'fees', label: 'Fees & Payments', icon: 'fees' },
        ],
      },
    ];
  }

  if (role === 'Student') {
    return [
      {
        title: 'Main',
        items: [
          { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
        ],
      },
      {
        title: 'Qur\'an Education',
        items: [
          { route: 'quran', label: 'My Qur\'an Progress', icon: 'quran' },
          { route: 'attendance', label: 'My Attendance', icon: 'attendance' },
          { route: 'evaluations', label: 'My Evaluations', icon: 'evaluations' },
        ],
      },
      {
        title: 'Management',
        items: [
          { route: 'announcements', label: 'Announcements', icon: 'announcements' },
        ],
      },
      {
        title: 'System',
        items: [
          { route: 'profile', label: 'Profile', icon: 'user' },
        ],
      },
    ];
  }

  // Administrator navigation
  return [
    {
      title: 'Main',
      items: [
        { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      ],
    },
    {
      title: 'People',
      items: [
        { route: 'students', label: 'Students', icon: 'students' },
        { route: 'teachers', label: 'Staff', icon: 'teachers' },
        { route: 'parents', label: 'Parents', icon: 'parents' },
      ],
    },
    {
      title: 'Qur\'an & Learning',
      items: [
        { route: 'hifz', label: 'Hifz', icon: 'quran' },
        { route: 'revision', label: 'Revision', icon: 'evaluations' },
        { route: 'quran-lessons', label: "Qur'an Lessons", icon: 'quran' },
        { route: 'tarbiyah', label: 'Tarbiyah', icon: 'classes' },
        { route: 'classes', label: 'Classes', icon: 'classes' },
        { route: 'curriculum', label: 'Curriculum', icon: 'reports' },
        { route: 'homework', label: 'Homework', icon: 'exams' },
        { route: 'exams', label: 'Exams & Results', icon: 'exams' },
        { route: 'resources', label: 'Resources', icon: 'reports' },
      ],
    },
    {
      title: 'Daily Operations',
      items: [
        { route: 'attendance', label: 'Attendance', icon: 'attendance' },
        { route: 'staff-attendance', label: 'Staff Attendance', icon: 'attendance' },
        { route: 'timetable', label: 'Timetable', icon: 'classes' },
        { route: 'calendar', label: 'Calendar', icon: 'calendar' },
        { route: 'academic-years', label: 'Academic Years', icon: 'reports' },
      ],
    },
    {
      title: 'Finance',
      items: [
        { route: 'fees', label: 'Fees & Payments', icon: 'fees' },
        { route: 'payroll', label: 'Payroll', icon: 'fees' },
      ],
    },
    {
      title: 'Communication',
      items: [
        { route: 'messages', label: 'Messages', icon: 'messages' },
        { route: 'announcements', label: 'Announcements', icon: 'announcements' },
      ],
    },
    {
      title: 'Institution',
      items: [
        { route: 'reports', label: 'Reports', icon: 'reports' },
        { route: 'activity', label: 'Activity', icon: 'evaluations' },
        { route: 'branches', label: 'Branches', icon: 'globe' },
      ],
    },
    {
      title: 'System',
      items: [
        { route: 'settings', label: 'Settings', icon: 'settings' },
      ],
    },
  ];
}

export function renderLoginView(appEl, onDone) {
  const theme = getTheme();
  const currentRole = getRole();
  const logoSrc = theme === 'dark' ? './assets/iqrahub-logo-gradient-dark.png' : './assets/iqrahub-logo-gradient.png';

  appEl.innerHTML = `
    <div class="login-shell">
      <div class="login-topbar-actions">
        <a href="/" class="btn btn-secondary btn-sm">${icon('globe', 14)} <span>Website</span></a>
        <button type="button" class="topbar-icon-btn" id="login-theme-toggle" title="Toggle White / Dark theme" aria-label="Toggle theme">
          ${icon(theme === 'dark' ? 'sun' : 'moon', 17)}
        </button>
      </div>

      <div class="login-card">
        <div class="login-card-top">
          <img src="${logoSrc}" alt="IqraHub" class="login-logo" />
          <h1>Sign in to IqraHub</h1>
          <p>Qur'an Madrasa Management System</p>
        </div>

        <form class="login-form" id="login-form" novalidate>
          <div class="form-field">
            <label class="form-label" for="login-email">Email Address</label>
            <input class="form-control" id="login-email" type="email" value="admin@iqrahub.so" placeholder="admin@iqrahub.so" required />
            <span class="form-error" id="login-email-err"></span>
          </div>

          <div class="form-field">
            <label class="form-label" for="login-password">Password</label>
            <div class="password-wrap">
              <input class="form-control" id="login-password" type="password" value="iqrahub2026" required />
              <button type="button" class="password-toggle" id="login-pass-toggle" aria-label="Toggle password visibility">
                ${icon('eye', 16)}
              </button>
            </div>
            <span class="form-error" id="login-pass-err"></span>
          </div>

          <div class="form-field">
            <label class="form-label" for="login-role">Preview Workspace Role</label>
            <select class="form-control" id="login-role">
              <option value="Admin" ${currentRole === 'Admin' ? 'selected' : ''}>Administrator</option>
              <option value="Teacher" ${currentRole === 'Teacher' ? 'selected' : ''}>Teacher (Ustadh)</option>
              <option value="Parent" ${currentRole === 'Parent' ? 'selected' : ''}>Parent / Guardian</option>
              <option value="Student" ${currentRole === 'Student' ? 'selected' : ''}>Student</option>
            </select>
          </div>

          <div class="login-demo-note">
            Frontend role preview uses sample local data. Real authentication and permissions will connect to your PHP/MySQL backend.
          </div>

          <button type="submit" class="btn btn-primary btn-lg" style="width:100%;">Sign In to Workspace</button>
        </form>
      </div>
    </div>
  `;

  appEl.querySelector('#login-theme-toggle').addEventListener('click', () => {
    toggleTheme();
    renderLoginView(appEl, onDone);
  });

  const passInput = appEl.querySelector('#login-password');
  const passToggle = appEl.querySelector('#login-pass-toggle');
  passToggle.addEventListener('click', () => {
    const isHidden = passInput.type === 'password';
    passInput.type = isHidden ? 'text' : 'password';
    passToggle.innerHTML = icon(isHidden ? 'eyeOff' : 'eye', 16);
  });

  appEl.querySelector('#login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailEl = appEl.querySelector('#login-email');
    const email = emailEl.value.trim();
    const pass = passInput.value;
    const role = appEl.querySelector('#login-role').value;

    appEl.querySelector('#login-email-err').textContent = '';
    appEl.querySelector('#login-pass-err').textContent = '';
    emailEl.classList.remove('invalid');
    passInput.classList.remove('invalid');

    let valid = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      appEl.querySelector('#login-email-err').textContent = 'Enter a valid email address.';
      emailEl.classList.add('invalid');
      valid = false;
    }
    if (!pass || pass.length < 4) {
      appEl.querySelector('#login-pass-err').textContent = 'Password must be at least 4 characters.';
      passInput.classList.add('invalid');
      valid = false;
    }
    if (!valid) return;

    loginSession(role, email);
    navigate('dashboard');
    if (onDone) onDone();
  });
}

export function renderShell(appEl, activeRoute, renderPageFn) {
  const role = getRole();
  const theme = getTheme();
  const collapsed = isSidebarCollapsed();
  const persona = getActivePersona();
  const state = getState();
  const groups = getNavGroups(role);
  const activeGroup = groups.find((group) => group.items.some((item) => item.route === activeRoute));
  if (activeGroup) expandedNavGroups[activeGroup.title] = true;
  const unreadCount = (state.notifications || []).filter((n) => n.unread).length;

  appEl.innerHTML = `
    <div class="app-shell ${collapsed ? 'sidebar-collapsed' : ''}" id="app-shell">
      <button type="button" class="drawer-backdrop" id="drawer-backdrop" hidden aria-label="Close menu"></button>

      <aside class="sidebar" aria-label="Primary Navigation">
        <div class="sidebar-header">
          <button type="button" class="sidebar-brand" data-nav="dashboard" title="IqraHub Dashboard">
            <img src="./assets/iqrahub-logo-gradient-dark.png" alt="IqraHub" class="sidebar-logo-full" />
            <img src="./assets/iqrahub-symbol-gradient.png" alt="IqraHub" class="sidebar-logo-symbol" />
          </button>
          <button type="button" class="sidebar-collapse-btn" id="sidebar-collapse-btn" title="${collapsed ? 'Expand sidebar' : 'Collapse sidebar'}" aria-label="Toggle sidebar">
            ${icon(collapsed ? 'chevronRight' : 'chevronLeft', 15)}
          </button>
          <button type="button" class="sidebar-mobile-close" id="sidebar-mobile-close" aria-label="Close navigation">
            ${icon('close', 16)}
          </button>
        </div>

        <nav class="sidebar-nav">
          ${groups.map((grp, index) => {
            const expanded = expandedNavGroups[grp.title] ?? grp === activeGroup;
            return `
            <section class="nav-group ${expanded ? 'expanded' : ''}">
              <button type="button" class="nav-group-toggle" data-nav-group="${esc(grp.title)}" aria-expanded="${expanded}" aria-controls="nav-group-items-${index}">
                <span class="nav-group-label">${esc(grp.title)}</span>
                ${icon('chevronDown', 13, 'nav-group-chevron')}
              </button>
              <div class="nav-group-items" id="nav-group-items-${index}">
                ${grp.items.map((item) => `
                <button
                  type="button"
                  class="nav-link ${activeRoute === item.route ? 'active' : ''}"
                  data-nav="${esc(item.route)}"
                  title="${esc(item.label)}"
                >
                  ${icon(item.icon, 17)}
                  <span>${esc(item.label)}</span>
                </button>
                `).join('')}
              </div>
            </section>
          `;
          }).join('')}
        </nav>

        <div class="sidebar-footer">
          <button type="button" class="sidebar-user" data-nav="profile" title="${esc(persona.name)} (${esc(role)})">
            <span class="sidebar-user-avatar">${esc(persona.initials)}</span>
            <span class="sidebar-user-info">
              <strong>${esc(persona.name)}</strong>
              <span>${esc(role)}</span>
            </span>
          </button>
          <button type="button" class="sidebar-logout" id="sidebar-logout-btn" title="Logout">
            ${icon('logout', 16)}
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div class="main-wrap">
        <header class="topbar">
          <div class="topbar-left">
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">
              ${icon('menu', 18)}
            </button>
            <div class="topbar-search-wrap" id="global-search-wrap">
              <label class="topbar-search">
                ${icon('search', 15)}
                <input type="search" id="global-search-input" placeholder="Search students, classes, teachers..." autocomplete="off" />
                <kbd>Ctrl K</kbd>
              </label>
              <div class="search-results-dropdown" id="global-search-results" hidden></div>
            </div>
          </div>

          <div class="topbar-right">
            <div class="topbar-role-wrap">
              <button
                type="button"
                class="topbar-role-trigger"
                id="topbar-role-select"
                aria-label="Switch workspace role, currently ${esc(role)}"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-controls="topbar-role-menu"
              >
                <span class="topbar-role-mark" aria-hidden="true">${icon('dashboard', 16)}</span>
                <span class="topbar-role-trigger-copy">
                  <span class="topbar-role-trigger-label">WORKSPACE ROLE</span>
                  <strong>${esc(role)}</strong>
                </span>
                <span class="topbar-role-trigger-chevron" aria-hidden="true">${icon('chevronDown', 14)}</span>
              </button>
              <div class="topbar-role-menu" id="topbar-role-menu" role="menu" aria-label="Choose a workspace role" hidden>
                <div class="topbar-role-menu-heading">
                  <span class="topbar-role-menu-heading-mark" aria-hidden="true">${icon('dashboard', 18)}</span>
                  <span>
                    <strong>Switch workspace</strong>
                    <small>Preview the system as another role</small>
                  </span>
                </div>
                <div class="topbar-role-options">
                  ${[
                    { name: 'Admin', iconName: 'settings', description: 'Manage the whole madrasa' },
                    { name: 'Teacher', iconName: 'teachers', description: 'Classes, attendance and lessons' },
                    { name: 'Parent', iconName: 'parents', description: 'Children and family updates' },
                    { name: 'Student', iconName: 'quran', description: 'Qur’an learning and progress' },
                  ].map((item) => `
                    <button
                      type="button"
                      class="topbar-role-option${role === item.name ? ' is-selected' : ''}"
                      role="menuitemradio"
                      aria-checked="${role === item.name}"
                      aria-label="${esc(item.name)}: ${esc(item.description)}"
                      data-role-choice="${esc(item.name)}"
                      tabindex="-1"
                    >
                      <span class="topbar-role-option-mark" aria-hidden="true">${icon(item.iconName, 17)}</span>
                      <span class="topbar-role-option-copy">
                        <strong>${esc(item.name)}</strong>
                        <small>${esc(item.description)}</small>
                      </span>
                      <span class="topbar-role-option-check" aria-hidden="true">${role === item.name ? icon('check', 15) : ''}</span>
                    </button>
                  `).join('')}
                </div>
                <div class="topbar-role-menu-footer">
                  <span aria-hidden="true"></span>
                  Role changes update this workspace preview.
                </div>
              </div>
            </div>

            <button type="button" class="topbar-icon-btn" id="topbar-theme-btn" title="${theme === 'dark' ? 'Switch to White theme' : 'Switch to Dark theme'}" aria-label="Toggle theme">
              ${icon(theme === 'dark' ? 'sun' : 'moon', 17)}
            </button>

            <div class="topbar-dropdown-wrap">
              <button type="button" class="topbar-icon-btn" id="notif-toggle-btn" aria-label="Notifications" aria-expanded="false">
                ${icon('bell', 17)}
                ${unreadCount > 0 ? '<span class="notif-dot"></span>' : ''}
              </button>
              <div class="dropdown-menu" id="notif-menu" hidden style="min-width:290px;">
                <div class="dropdown-header" style="display:flex;align-items:center;justify-content:space-between;">
                  <strong>Notifications</strong>
                  <button type="button" class="btn btn-ghost btn-sm" id="mark-notif-read" style="height:24px;font-size:11px;">Mark all read</button>
                </div>
                ${(state.notifications || []).map((n) => `
                  <div style="padding:8px 10px;border-radius:6px;font-size:12px;background:${n.unread ? 'var(--blue-soft)' : 'transparent'};margin-bottom:3px;">
                    <div style="color:var(--text-primary);font-weight:${n.unread ? '600' : '400'};">${esc(n.text)}</div>
                    <small style="color:var(--text-secondary);font-size:11px;">${esc(n.time)}</small>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="topbar-dropdown-wrap">
              <button type="button" class="topbar-profile-btn" id="profile-toggle-btn" aria-expanded="false">
                <span class="topbar-avatar">${esc(persona.initials)}</span>
                <span class="topbar-profile-meta">
                  <strong>${esc(persona.name)}</strong>
                  <span>${esc(role)}</span>
                </span>
                ${icon('chevronDown', 14)}
              </button>
              <div class="dropdown-menu" id="profile-menu" hidden>
                <div class="dropdown-header">
                  <strong>${esc(persona.name)}</strong>
                  <small>${esc(role)} View (Demo)</small>
                </div>
                <button type="button" class="dropdown-item" data-nav="profile">${icon('user', 15)} My Profile</button>
                ${role === 'Admin' ? `<button type="button" class="dropdown-item" data-nav="settings">${icon('settings', 15)} System Settings</button>` : ''}
                <a href="/" class="dropdown-item">${icon('globe', 15)} Public Website</a>
                <hr class="dropdown-divider" />
                <button type="button" class="dropdown-item danger" id="menu-logout-btn">${icon('logout', 15)} Logout</button>
              </div>
            </div>
          </div>
        </header>

        <main class="main-content" id="page-content"></main>
      </div>
    </div>
  `;

  const shell = appEl.querySelector('#app-shell');
  const backdrop = appEl.querySelector('#drawer-backdrop');

  const setNavGroupExpanded = (group, expanded) => {
    const items = group.querySelector('.nav-group-items');
    const toggle = group.querySelector('.nav-group-toggle');
    if (!items || !toggle) return;
    group.classList.toggle('expanded', expanded);
    toggle.setAttribute('aria-expanded', String(expanded));
    const title = toggle.getAttribute('data-nav-group');
    expandedNavGroups[title] = expanded;
    syncNavGroupHeights();
  };

  appEl.querySelectorAll('.nav-group').forEach((group) => {
    const toggle = group.querySelector('.nav-group-toggle');
    toggle.addEventListener('click', () => {
      setNavGroupExpanded(group, toggle.getAttribute('aria-expanded') !== 'true');
    });
  });
  syncNavGroupHeights();

  const closeDrawer = () => {
    shell.classList.remove('drawer-open');
    backdrop.hidden = true;
  };

  // Sidebar collapse on desktop
  appEl.querySelector('#sidebar-collapse-btn').addEventListener('click', () => {
    const next = !shell.classList.contains('sidebar-collapsed');
    shell.classList.toggle('sidebar-collapsed', next);
    setSidebarCollapsed(next);
    appEl.querySelector('#sidebar-collapse-btn').innerHTML = icon(next ? 'chevronRight' : 'chevronLeft', 15);
    syncNavGroupHeights();
  });

  // Mobile drawer
  appEl.querySelector('#mobile-menu-btn').addEventListener('click', () => {
    shell.classList.add('drawer-open');
    backdrop.hidden = false;
  });
  appEl.querySelector('#sidebar-mobile-close').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Navigation buttons
  appEl.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      closeDrawer();
      navigate(el.getAttribute('data-nav'));
    });
  });

  // Theme switcher
  appEl.querySelector('#topbar-theme-btn').addEventListener('click', () => {
    toggleTheme();
    const isDark = getTheme() === 'dark';
    const btn = appEl.querySelector('#topbar-theme-btn');
    btn.innerHTML = icon(isDark ? 'sun' : 'moon', 17);
    btn.title = isDark ? 'Switch to White theme' : 'Switch to Dark theme';
  });

  // Logout actions
  const doLogout = () => {
    logoutSession();
    navigate('login');
  };
  appEl.querySelector('#sidebar-logout-btn').addEventListener('click', doLogout);
  appEl.querySelector('#menu-logout-btn').addEventListener('click', doLogout);

  // Dropdown toggles
  const notifBtn = appEl.querySelector('#notif-toggle-btn');
  const notifMenu = appEl.querySelector('#notif-menu');
  const profBtn = appEl.querySelector('#profile-toggle-btn');
  const profMenu = appEl.querySelector('#profile-menu');
  const roleTrigger = appEl.querySelector('#topbar-role-select');
  const roleMenu = appEl.querySelector('#topbar-role-menu');
  const roleWrap = appEl.querySelector('.topbar-role-wrap');
  const roleOptions = Array.from(roleMenu.querySelectorAll('[data-role-choice]'));

  const closeRoleMenu = (restoreFocus = false) => {
    roleMenu.hidden = true;
    roleTrigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) roleTrigger.focus();
  };

  const openRoleMenu = (focusLast = false) => {
    roleMenu.hidden = false;
    roleTrigger.setAttribute('aria-expanded', 'true');
    const option = focusLast ? roleOptions[roleOptions.length - 1] : roleOptions.find((item) => item.getAttribute('aria-checked') === 'true');
    (option || roleOptions[0]).focus();
  };

  roleTrigger.addEventListener('click', () => {
    if (roleMenu.hidden) openRoleMenu();
    else closeRoleMenu();
  });

  roleTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      openRoleMenu(e.key === 'ArrowUp');
    }
  });

  roleWrap.addEventListener('focusout', (e) => {
    if (!roleWrap.contains(e.relatedTarget)) closeRoleMenu();
  });

  roleOptions.forEach((option, index) => {
    option.addEventListener('click', () => {
      const nextRole = option.getAttribute('data-role-choice');
      closeRoleMenu();
      if (nextRole === role) return;
      setRole(nextRole);
      showToast(`Switched preview to ${nextRole} role`);
      navigate('dashboard');
    });

    option.addEventListener('keydown', (e) => {
      let nextIndex = index;
      if (e.key === 'ArrowDown') nextIndex = (index + 1) % roleOptions.length;
      else if (e.key === 'ArrowUp') nextIndex = (index - 1 + roleOptions.length) % roleOptions.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = roleOptions.length - 1;
      else if (e.key === 'Escape') {
        e.preventDefault();
        closeRoleMenu(true);
        return;
      } else {
        return;
      }

      e.preventDefault();
      roleOptions[nextIndex].focus();
    });
  });

  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    profMenu.hidden = true;
    notifMenu.hidden = !notifMenu.hidden;
  });

  profBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifMenu.hidden = true;
    profMenu.hidden = !profMenu.hidden;
  });

  const markReadBtn = appEl.querySelector('#mark-notif-read');
  if (markReadBtn) {
    markReadBtn.addEventListener('click', () => {
      state.notifications.forEach((n) => { n.unread = false; });
      saveState();
      showToast('All notifications marked read');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  }

  // Global search
  const searchInput = appEl.querySelector('#global-search-input');
  const searchResults = appEl.querySelector('#global-search-results');

  const updateSearch = () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      return;
    }

    const hits = [];
    const curRole = getRole();

    if (curRole === 'Admin' || curRole === 'Teacher') {
      state.students.forEach((s) => {
        if (`${s.name} ${s.id} ${s.currentSurah}`.toLowerCase().includes(q)) {
          hits.push({ title: s.name, meta: `Student · ${s.id}`, target: `students/${s.id}` });
        }
      });
      state.classes.forEach((c) => {
        if (`${c.name} ${c.quranLevel}`.toLowerCase().includes(q)) {
          hits.push({ title: c.name, meta: `Class · ${c.schedule}`, target: 'classes' });
        }
      });
    }
    if (curRole === 'Admin') {
      state.teachers.forEach((t) => {
        if (`${t.name} ${t.specialization}`.toLowerCase().includes(q)) {
          hits.push({ title: t.name, meta: `Teacher · ${t.specialization}`, target: 'teachers' });
        }
      });
    }

    if (!hits.length) {
      searchResults.innerHTML = `<div style="padding:10px;font-size:12px;color:var(--text-secondary);">No matching records found.</div>`;
    } else {
      searchResults.innerHTML = hits.slice(0, 6).map((h) => `
        <button type="button" class="search-result-item" data-search-target="${esc(h.target)}">
          <span>
            <strong>${esc(h.title)}</strong>
            <small>${esc(h.meta)}</small>
          </span>
          ${icon('chevronRight', 14)}
        </button>
      `).join('');
    }
    searchResults.hidden = false;

    searchResults.querySelectorAll('[data-search-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        searchResults.hidden = true;
        searchInput.value = '';
        navigate(btn.getAttribute('data-search-target'));
      });
    });
  };

  searchInput.addEventListener('input', updateSearch);
  searchInput.addEventListener('focus', updateSearch);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.topbar-role-wrap')) {
      closeRoleMenu();
    }
    if (!e.target.closest('.topbar-dropdown-wrap')) {
      notifMenu.hidden = true;
      profMenu.hidden = true;
    }
    if (!e.target.closest('#global-search-wrap')) {
      searchResults.hidden = true;
    }
  });

  // Render active page into main container
  const contentEl = appEl.querySelector('#page-content');
  renderPageFn(contentEl);
}
