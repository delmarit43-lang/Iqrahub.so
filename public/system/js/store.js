// State Store backed by localStorage (PHP/MySQL-ready data service adapter)

import { createInitialData } from './data.js';

const STORAGE_KEY = 'iqrahub-system-state-v1';
const THEME_KEY = 'iqrahub-system-theme';
const ROLE_KEY = 'iqrahub-role';
const AUTH_KEY = 'iqrahub-auth';
const COLLAPSED_KEY = 'iqrahub-sidebar-collapsed';

const listeners = new Set();
let state = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.students) && Array.isArray(parsed.classes)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial seed data
  }
  const seed = createInitialData();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  } catch {
    // Ignore storage quota errors
  }
  return seed;
}

state = loadState();

export function getState() {
  return state;
}

export function saveState(next = state) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
  listeners.forEach((fn) => fn(state));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function resetDemoData() {
  const fresh = createInitialData();
  saveState(fresh);
  return fresh;
}

// Auth & Session (Frontend Demo Simulation Only)
export function isAuthenticated() {
  return localStorage.getItem(AUTH_KEY) === 'true';
}

export function loginSession(role = 'Admin', email = '') {
  localStorage.setItem(AUTH_KEY, 'true');
  localStorage.setItem(ROLE_KEY, role);
  if (email) {
    state.settings.accountEmail = email;
    saveState();
  }
}

export function logoutSession() {
  localStorage.removeItem(AUTH_KEY);
}

export function getRole() {
  const r = localStorage.getItem(ROLE_KEY);
  return ['Admin', 'Teacher', 'Parent', 'Student'].includes(r) ? r : 'Admin';
}

export function setRole(role) {
  if (!['Admin', 'Teacher', 'Parent', 'Student'].includes(role)) return;
  localStorage.setItem(ROLE_KEY, role);
  localStorage.setItem(AUTH_KEY, 'true');
  listeners.forEach((fn) => fn(state));
}

// Theme (White / Light & Dark)
export function getTheme() {
  const t = localStorage.getItem(THEME_KEY) || localStorage.getItem('iqrahub-theme') || state.settings.theme || 'light';
  return t === 'dark' ? 'dark' : 'light';
}

export function setTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  localStorage.setItem(THEME_KEY, normalized);
  localStorage.setItem('iqrahub-theme', normalized);
  state.settings.theme = normalized;
  document.documentElement.setAttribute('data-theme', normalized);
  saveState();
}

export function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

// Language (en / ar)
export function getLang() {
  const l = localStorage.getItem('iqrahub-lang') || state.settings.language || 'en';
  return l === 'ar' ? 'ar' : 'en';
}

export function setLang(lang) {
  const normalized = lang === 'ar' ? 'ar' : 'en';
  localStorage.setItem('iqrahub-lang', normalized);
  state.settings.language = normalized;
  document.documentElement.setAttribute('dir', normalized === 'ar' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', normalized);
  saveState();
}

export function isSidebarCollapsed() {
  return localStorage.getItem(COLLAPSED_KEY) === 'true';
}

export function setSidebarCollapsed(val) {
  localStorage.setItem(COLLAPSED_KEY, val ? 'true' : 'false');
}

// Activity Logger
export function logActivity(type, title, detail) {
  const entry = {
    id: `ACT-${Date.now()}`,
    type,
    title,
    detail,
    time: 'Just now',
  };
  state.activities = [entry, ...(state.activities || [])].slice(0, 8);
  saveState();
}

// Lookups
export function getTeacher(id) {
  return state.teachers.find((t) => t.id === id) || null;
}

export function getClass(id) {
  return state.classes.find((c) => c.id === id) || null;
}

export function getParent(id) {
  return state.parents.find((p) => p.id === id) || null;
}

export function getStudent(id) {
  return state.students.find((s) => s.id === id) || null;
}

// Role Persona Identity for Demo Views
export function getActivePersona() {
  const role = getRole();
  if (role === 'Teacher') {
    const teacher = state.teachers[0];
    return {
      role: 'Teacher',
      name: teacher ? teacher.name : 'Ustadh Ahmed Abdi',
      initials: 'AA',
      teacherId: teacher ? teacher.id : 'TCH-201',
    };
  }
  if (role === 'Parent') {
    const parent = state.parents[0];
    return {
      role: 'Parent',
      name: parent ? parent.name : 'Hodan Ibrahim',
      initials: 'HI',
      parentId: parent ? parent.id : 'PAR-501',
    };
  }
  if (role === 'Student') {
    const student = state.students[0];
    return {
      role: 'Student',
      name: student ? student.name : 'Ayaan Mohamed',
      initials: 'AM',
      studentId: student ? student.id : 'IQH-1001',
    };
  }
  return {
    role: 'Admin',
    name: state.settings.accountName || 'Siddiiq Awil',
    initials: initialsOf(state.settings.accountName || 'Siddiiq Awil'),
  };
}

export function initialsOf(name) {
  return String(name || 'IQ')
    .trim()
    .split(/\s+/)
    .map((p) => p[0] || '')
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'IQ';
}

export function nextId(prefix, list, startNum = 1001) {
  const max = list.reduce((acc, item) => {
    const match = String(item.id || '').match(/(\d+)$/);
    const n = match ? parseInt(match[1], 10) : 0;
    return Math.max(acc, n);
  }, startNum - 1);
  return `${prefix}-${max + 1}`;
}
