// Hash-based Client Router + Frontend Role Access Guards

import { getRole, isAuthenticated, getState, getActivePersona } from './store.js';

export const ROLE_ROUTES = {
  Admin: [
    'dashboard', 'students', 'teachers', 'classes',
    'hifz', 'revision', 'quran-lessons', 'tarbiyah', 'curriculum', 'homework',
    'resources', 'quran', 'attendance', 'staff-attendance', 'timetable',
    'calendar', 'academic-years', 'evaluations', 'exams', 'parents',
    'messages', 'announcements', 'fees', 'payroll', 'reports', 'activity',
    'branches', 'settings', 'profile',
  ],
  Teacher: [
    'dashboard', 'classes', 'students', 'attendance',
    'quran', 'quran-lessons', 'evaluations', 'exams', 'announcements', 'profile',
  ],
  Parent: [
    'dashboard', 'children', 'attendance', 'quran', 'quran-lessons',
    'evaluations', 'announcements', 'fees', 'profile',
  ],
  Student: [
    'dashboard', 'quran', 'quran-lessons', 'attendance', 'evaluations',
    'announcements', 'profile',
  ],
};

export function parseRoute() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
  if (!raw || raw === 'login') return { route: 'login', param: null };
  const parts = raw.split('/').filter(Boolean);
  const route = parts[0] || 'dashboard';
  const param = parts[1] ? decodeURIComponent(parts[1]) : null;
  return { route, param };
}

export function navigate(path) {
  const clean = String(path || 'dashboard').replace(/^#?\/?/, '');
  const target = `#/${clean}`;
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = target;
  }
}

export function resolveAuthorizedRoute() {
  const parsed = parseRoute();
  if (!isAuthenticated()) {
    return { route: 'login', param: null };
  }
  if (parsed.route === 'login') {
    return { route: 'dashboard', param: null };
  }
  if (parsed.route === 'tajweed') {
    return { route: 'quran-lessons', param: null };
  }
  const role = getRole();
  const persona = getActivePersona();
  const state = getState();

  // Allow Parents to view their own child profile and Students to view their own profile
  if (parsed.route === 'students' && parsed.param) {
    if (role === 'Parent') {
      const ownsChild = state.students.some((s) => s.id === parsed.param && s.parentId === persona.parentId);
      if (ownsChild) return parsed;
    }
    if (role === 'Student' && parsed.param === persona.studentId) {
      return parsed;
    }
  }

  const allowed = ROLE_ROUTES[role] || ROLE_ROUTES.Admin;
  if (!allowed.includes(parsed.route)) {
    return { route: 'dashboard', param: null };
  }
  return parsed;
}
