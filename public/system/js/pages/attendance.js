// Simple Madrasa Attendance Module (Section 9)
// Class -> Date -> Students + Daily / Weekly / Student History / Class Summary

import { icon } from '../icons.js';
import {
  getState, saveState, getRole, getActivePersona, getStudent, getClass, logActivity,
} from '../store.js';
import { esc, badge, showToast, renderEmptyState } from '../ui.js';

let attUi = {
  tab: 'daily', // daily | weekly | history | summary
  classId: 'CLS-301',
  date: new Date().toISOString().slice(0, 10),
  historyStudentId: 'IQH-1001',
};

export function renderAttendancePage(container) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const canEdit = role === 'Admin' || role === 'Teacher';

  // Read-only clean view for Parent / Student
  if (!canEdit) {
    return renderReadOnlyAttendance(container, state, role, persona);
  }

  const availableClasses = role === 'Teacher'
    ? state.classes.filter((c) => c.teacherId === persona.teacherId)
    : state.classes;
  if (!availableClasses.find((c) => c.id === attUi.classId) && availableClasses[0]) {
    attUi.classId = availableClasses[0].id;
  }

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">DAILY OPERATIONS</p>
        <h1>Attendance</h1>
        <p>Select a class and date to mark Present, Absent, Late, or Excused.</p>
      </div>
    </div>

    <div class="tabs" role="tablist">
      <button type="button" class="tab-btn ${attUi.tab === 'daily' ? 'active' : ''}" data-att-tab="daily">Daily Attendance</button>
      <button type="button" class="tab-btn ${attUi.tab === 'weekly' ? 'active' : ''}" data-att-tab="weekly">Weekly Attendance</button>
      <button type="button" class="tab-btn ${attUi.tab === 'history' ? 'active' : ''}" data-att-tab="history">Student History</button>
      <button type="button" class="tab-btn ${attUi.tab === 'summary' ? 'active' : ''}" data-att-tab="summary">Class Summary</button>
    </div>

    <div id="att-tab-body"></div>
  `;

  container.querySelectorAll('[data-att-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      attUi.tab = btn.getAttribute('data-att-tab');
      renderAttendancePage(container);
    });
  });

  const body = container.querySelector('#att-tab-body');
  if (attUi.tab === 'daily') renderDailyTab(body, state, availableClasses, container);
  else if (attUi.tab === 'weekly') renderWeeklyTab(body, state, availableClasses, container);
  else if (attUi.tab === 'history') renderHistoryTab(body, state, container);
  else renderSummaryTab(body, state, availableClasses);
}

function renderDailyTab(body, state, classesList, rootContainer) {
  const key = `${attUi.date}|${attUi.classId}`;
  const classStudents = state.students.filter((s) => s.classId === attUi.classId && s.status === 'Active');
  const existingMap = state.attendance[key] || {};

  // Working copy on render
  const draft = {};
  classStudents.forEach((s) => {
    draft[s.id] = {
      status: existingMap[s.id]?.status || 'Present',
      note: existingMap[s.id]?.note || '',
    };
  });

  const cls = getClass(attUi.classId);

  body.innerHTML = `
    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <select class="select-filter" id="att-class-sel" aria-label="Select class">
            ${classesList.map((c) => `<option value="${esc(c.id)}" ${attUi.classId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
          <input class="select-filter" id="att-date-sel" type="date" value="${esc(attUi.date)}" aria-label="Attendance date" />
          <span style="font-size:12px;color:var(--text-secondary);">${esc(cls ? cls.schedule : '')} · ${classStudents.length} students</span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="att-mark-all">Mark All Present</button>
      </div>

      ${classStudents.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Status</th>
                <th>Optional Note</th>
              </tr>
            </thead>
            <tbody>
              ${classStudents.map((s) => `
                <tr data-att-row="${esc(s.id)}">
                  <td>
                    <div class="entity-cell">
                      <div>
                        <strong>${esc(s.name)}</strong>
                        <span class="table-subtext">${esc(s.id)}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="att-pill-group">
                      ${['Present', 'Absent', 'Late', 'Excused'].map((st) => `
                        <button
                          type="button"
                          class="att-pill ${draft[s.id].status === st ? 'active' : ''}"
                          data-status="${st}"
                          data-student="${esc(s.id)}"
                        >${st}</button>
                      `).join('')}
                    </div>
                  </td>
                  <td>
                    <input class="form-control" style="height:32px;min-width:170px;" data-note-student="${esc(s.id)}" value="${esc(draft[s.id].note)}" placeholder="Optional note..." />
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="card-footer">
          <span class="pagination-info" id="att-live-count"></span>
          <button type="button" class="btn btn-primary" id="save-attendance-btn">${icon('check', 15)} Save Attendance</button>
        </div>
      ` : renderEmptyState({
        iconName: 'attendance',
        title: 'No attendance records for this date.',
        description: 'No active students are enrolled in this class yet.',
      })}
    </article>
  `;

  const updateCount = () => {
    const counts = { Present: 0, Absent: 0, Late: 0, Excused: 0 };
    Object.values(draft).forEach((d) => { counts[d.status] = (counts[d.status] || 0) + 1; });
    const countEl = body.querySelector('#att-live-count');
    if (countEl) {
      countEl.textContent = `Present: ${counts.Present} · Absent: ${counts.Absent} · Late: ${counts.Late} · Excused: ${counts.Excused}`;
    }
  };
  updateCount();

  body.querySelector('#att-class-sel').addEventListener('change', (e) => {
    attUi.classId = e.target.value;
    renderAttendancePage(rootContainer);
  });
  body.querySelector('#att-date-sel').addEventListener('change', (e) => {
    attUi.date = e.target.value;
    renderAttendancePage(rootContainer);
  });

  body.querySelectorAll('.att-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const sid = pill.getAttribute('data-student');
      const status = pill.getAttribute('data-status');
      draft[sid].status = status;
      const row = body.querySelector(`[data-att-row="${sid}"]`);
      row.querySelectorAll('.att-pill').forEach((p) => p.classList.toggle('active', p.getAttribute('data-status') === status));
      updateCount();
    });
  });

  body.querySelectorAll('[data-note-student]').forEach((input) => {
    input.addEventListener('input', () => {
      const sid = input.getAttribute('data-note-student');
      draft[sid].note = input.value;
    });
  });

  body.querySelector('#att-mark-all')?.addEventListener('click', () => {
    classStudents.forEach((s) => { draft[s.id].status = 'Present'; });
    body.querySelectorAll('.att-pill').forEach((p) => p.classList.toggle('active', p.getAttribute('data-status') === 'Present'));
    updateCount();
  });

  body.querySelector('#save-attendance-btn')?.addEventListener('click', () => {
    state.attendance[key] = draft;
    logActivity('attendance', 'Attendance recorded', `${cls ? cls.name : attUi.classId} · ${attUi.date}`);
    saveState();
    showToast(`Attendance saved for ${cls ? cls.name : 'class'}`);
  });
}

function renderWeeklyTab(body, state, classesList, rootContainer) {
  const classStudents = state.students.filter((s) => s.classId === attUi.classId && s.status === 'Active');
  const days = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed'];

  body.innerHTML = `
    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <select class="select-filter" id="att-wk-class">
            ${classesList.map((c) => `<option value="${esc(c.id)}" ${attUi.classId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
          <span style="font-size:12px;color:var(--text-secondary);">Weekly Madrasa Schedule View</span>
        </div>
      </div>
      ${classStudents.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                ${days.map((d) => `<th>${d}</th>`).join('')}
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              ${classStudents.map((s) => {
                const todayKey = `${attUi.date}|${attUi.classId}`;
                const todayStatus = state.attendance[todayKey]?.[s.id]?.status || 'Present';
                return `
                  <tr>
                    <td><strong>${esc(s.name)}</strong></td>
                    ${days.map((d, idx) => {
                      const st = idx === days.length - 1 ? todayStatus : (s.attendanceRate < 80 && idx === 1 ? 'Absent' : 'Present');
                      return `<td>${badge(st)}</td>`;
                    }).join('')}
                    <td><strong>${s.attendanceRate}%</strong></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({ iconName: 'attendance', title: 'No attendance records for this date.', description: 'Select another class to inspect weekly records.' })}
    </article>
  `;

  body.querySelector('#att-wk-class').addEventListener('change', (e) => {
    attUi.classId = e.target.value;
    renderAttendancePage(rootContainer);
  });
}

function renderHistoryTab(body, state, rootContainer) {
  const st = getStudent(attUi.historyStudentId) || state.students[0];
  const entries = [];
  Object.entries(state.attendance || {}).forEach(([key, map]) => {
    const [date, cid] = key.split('|');
    if (st && map && map[st.id]) {
      const cls = getClass(cid);
      entries.push({ date, className: cls ? cls.name : cid, ...map[st.id] });
    }
  });
  entries.sort((a, b) => b.date.localeCompare(a.date));

  body.innerHTML = `
    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <select class="select-filter" id="att-hist-student">
            ${state.students.map((s) => `<option value="${esc(s.id)}" ${st && st.id === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.id)})</option>`).join('')}
          </select>
          <span style="font-size:12px;color:var(--text-secondary);">Overall attendance: <strong>${st ? st.attendanceRate : 0}%</strong></span>
        </div>
      </div>
      ${entries.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>Date</th><th>Class</th><th>Status</th><th>Note</th></tr>
            </thead>
            <tbody>
              ${entries.map((e) => `
                <tr>
                  <td>${esc(e.date)}</td>
                  <td>${esc(e.className)}</td>
                  <td>${badge(e.status)}</td>
                  <td>${esc(e.note || '-')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({ iconName: 'attendance', title: 'No attendance records for this date.', description: 'Once attendance is saved, student history appears here.' })}
    </article>
  `;

  body.querySelector('#att-hist-student').addEventListener('change', (e) => {
    attUi.historyStudentId = e.target.value;
    renderAttendancePage(rootContainer);
  });
}

function renderSummaryTab(body, state, classesList) {
  body.innerHTML = `
    <article class="card">
      <div class="card-header">
        <div>
          <h2>Class Attendance Summary</h2>
          <p>Breakdown across active Qur'an classes</p>
        </div>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr><th>Class</th><th>Enrolled</th><th>Present</th><th>Absent</th><th>Late</th><th>Excused</th><th>Avg Rate</th></tr>
          </thead>
          <tbody>
            ${classesList.map((c) => {
              const members = state.students.filter((s) => s.classId === c.id && s.status === 'Active');
              const map = state.attendance[`${attUi.date}|${c.id}`] || {};
              let p = 0, a = 0, l = 0, ex = 0;
              members.forEach((m) => {
                const st = map[m.id]?.status || 'Present';
                if (st === 'Present') p += 1;
                else if (st === 'Absent') a += 1;
                else if (st === 'Late') l += 1;
                else ex += 1;
              });
              const avg = members.length ? Math.round(members.reduce((sum, m) => sum + m.attendanceRate, 0) / members.length) : 0;
              return `
                <tr>
                  <td><strong>${esc(c.name)}</strong></td>
                  <td>${members.length}</td>
                  <td>${badge(String(p), 'green')}</td>
                  <td>${badge(String(a), a ? 'red' : 'neutral')}</td>
                  <td>${badge(String(l), l ? 'amber' : 'neutral')}</td>
                  <td>${ex}</td>
                  <td><strong>${avg}%</strong></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function renderReadOnlyAttendance(container, state, role, persona) {
  const students = role === 'Parent'
    ? state.students.filter((s) => s.parentId === persona.parentId)
    : state.students.filter((s) => s.id === persona.studentId);

  const rows = [];
  Object.entries(state.attendance || {}).forEach(([key, map]) => {
    const [date, cid] = key.split('|');
    const cls = getClass(cid);
    students.forEach((s) => {
      if (map && map[s.id]) {
        rows.push({ student: s.name, className: cls ? cls.name : cid, date, ...map[s.id] });
      }
    });
  });

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">ATTENDANCE RECORD</p>
        <h1>${role === 'Student' ? 'My Attendance' : 'Children\'s Attendance'}</h1>
        <p>View recorded daily presence and teacher notes.</p>
      </div>
    </div>
    <article class="card">
      ${rows.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Student</th><th>Class</th><th>Date</th><th>Status</th><th>Note</th></tr></thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td><strong>${esc(r.student)}</strong></td>
                  <td>${esc(r.className)}</td>
                  <td>${esc(r.date)}</td>
                  <td>${badge(r.status)}</td>
                  <td>${esc(r.note || '-')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({ iconName: 'attendance', title: 'No attendance records for this date.', description: 'Attendance logs appear here once marked by a teacher.' })}
    </article>
  `;
}
