// Madrasa Reports Module (Section 15)
// Strictly 5 useful reports: Student, Attendance, Qur'an Progress, Teacher, Fees

import { icon } from '../icons.js';
import { getState, getClass, getTeacher, getStudent } from '../store.js';
import { esc, badge, formatMoney, downloadCsv, showToast } from '../ui.js';

let reportUi = {
  type: 'student', // student | attendance | quran | teacher | fees
  classId: 'All',
  studentId: 'All',
  fromDate: '',
  toDate: new Date().toISOString().slice(0, 10),
};

export function renderReportsPage(container) {
  const state = getState();
  const reportDefs = [
    { id: 'student', title: 'Student Report', sub: 'Enrollment & status' },
    { id: 'attendance', title: 'Attendance Report', sub: 'Student, class & dates' },
    { id: 'quran', title: 'Qur\'an Progress Report', sub: 'Juz, revision & eval' },
    { id: 'teacher', title: 'Teacher Report', sub: 'Activity & roster' },
    { id: 'fees', title: 'Fees Report', sub: 'Collected & balances' },
  ];

  const reportPayload = buildReportTable(state);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">INSTITUTIONAL REPORTS</p>
        <h1>Reports</h1>
        <p>Focused operational reports across enrollment, attendance, Qur'an learning, teachers, and fees.</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-secondary" id="rep-print">${icon('printer', 15)} Print</button>
        <button type="button" class="btn btn-primary" id="rep-csv">${icon('download', 15)} Export CSV</button>
      </div>
    </div>

    <section class="reports-selector" role="tablist">
      ${reportDefs.map((r) => `
        <button type="button" class="report-type-btn ${reportUi.type === r.id ? 'active' : ''}" data-rep-type="${r.id}">
          <strong>${esc(r.title)}</strong>
          <small>${esc(r.sub)}</small>
        </button>
      `).join('')}
    </section>

    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <strong style="font-size:14px;">${esc(reportPayload.title)}</strong>
          ${reportUi.type === 'attendance' || reportUi.type === 'student' || reportUi.type === 'quran' ? `
            <select class="select-filter" id="rep-class" aria-label="Filter report by class">
              <option value="All">All Classes</option>
              ${state.classes.map((c) => `<option value="${esc(c.id)}" ${reportUi.classId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
            </select>
          ` : ''}
          ${reportUi.type === 'attendance' ? `
            <select class="select-filter" id="rep-student" aria-label="Filter report by student">
              <option value="All">All Students</option>
              ${state.students.map((s) => `<option value="${esc(s.id)}" ${reportUi.studentId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
            <input type="date" class="select-filter" id="rep-from" value="${esc(reportUi.fromDate)}" aria-label="From date" />
            <input type="date" class="select-filter" id="rep-to" value="${esc(reportUi.toDate)}" aria-label="To date" />
          ` : ''}
        </div>
        <span style="font-size:12px;color:var(--text-secondary);">${reportPayload.rows.length} rows</span>
      </div>

      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>${reportPayload.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${reportPayload.rowsHtml}
          </tbody>
        </table>
      </div>
    </article>
  `;

  container.querySelectorAll('[data-rep-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      reportUi.type = btn.getAttribute('data-rep-type');
      renderReportsPage(container);
    });
  });

  container.querySelector('#rep-class')?.addEventListener('change', (e) => { reportUi.classId = e.target.value; renderReportsPage(container); });
  container.querySelector('#rep-student')?.addEventListener('change', (e) => { reportUi.studentId = e.target.value; renderReportsPage(container); });
  container.querySelector('#rep-from')?.addEventListener('change', (e) => { reportUi.fromDate = e.target.value; renderReportsPage(container); });
  container.querySelector('#rep-to')?.addEventListener('change', (e) => { reportUi.toDate = e.target.value; renderReportsPage(container); });

  container.querySelector('#rep-print').addEventListener('click', () => window.print());
  container.querySelector('#rep-csv').addEventListener('click', () => {
    downloadCsv(`iqrahub-${reportUi.type}-report.csv`, reportPayload.headers, reportPayload.rows);
    showToast('Report exported as CSV');
  });
}

function buildReportTable(state) {
  const currency = state.settings.currency || 'USD';

  if (reportUi.type === 'attendance') {
    const entries = [];
    Object.entries(state.attendance || {}).forEach(([key, map]) => {
      const [date, cid] = key.split('|');
      if (reportUi.classId !== 'All' && cid !== reportUi.classId) return;
      if (reportUi.fromDate && date < reportUi.fromDate) return;
      if (reportUi.toDate && date > reportUi.toDate) return;
      Object.entries(map || {}).forEach(([sid, val]) => {
        if (reportUi.studentId !== 'All' && sid !== reportUi.studentId) return;
        const st = getStudent(sid);
        const cls = getClass(cid);
        entries.push({
          date,
          student: st ? st.name : sid,
          className: cls ? cls.name : cid,
          status: val.status,
          note: val.note || '-',
        });
      });
    });

    const headers = ['Date', 'Student', 'Class', 'Status', 'Notes'];
    const rows = entries.map((e) => [e.date, e.student, e.className, e.status, e.note]);
    const rowsHtml = entries.length
      ? entries.map((e) => `<tr><td>${esc(e.date)}</td><td><strong>${esc(e.student)}</strong></td><td>${esc(e.className)}</td><td>${badge(e.status)}</td><td>${esc(e.note)}</td></tr>`).join('')
      : '<tr><td colspan="5" style="text-align:center;color:var(--text-secondary);">No attendance records match the selected filters.</td></tr>';
    return { title: 'Attendance Report', headers, rows, rowsHtml };
  }

  if (reportUi.type === 'quran') {
    const list = reportUi.classId === 'All' ? state.students : state.students.filter((s) => s.classId === reportUi.classId);
    const headers = ['Student', 'Current Juz', 'Memorization Progress', 'Revision', 'Evaluation'];
    const rows = list.map((s) => [s.name, `Juz ${s.currentJuz} (${s.currentSurah})`, `${s.memorizedPct}%`, s.revisionStatus, s.lastEvaluation]);
    const rowsHtml = list.map((s) => `
      <tr>
        <td><strong>${esc(s.name)}</strong></td>
        <td>Juz ${s.currentJuz} · ${esc(s.currentSurah)}</td>
        <td>${s.memorizedPct}%</td>
        <td>${badge(s.revisionStatus)}</td>
        <td>${badge(s.lastEvaluation)}</td>
      </tr>
    `).join('');
    return { title: 'Qur\'an Progress Report', headers, rows, rowsHtml };
  }

  if (reportUi.type === 'teacher') {
    const headers = ['Teacher', 'Specialization', 'Classes', 'Assigned Students', 'Lessons Logged', 'Status'];
    const rows = state.teachers.map((t) => {
      const clsCount = state.classes.filter((c) => c.teacherId === t.id).length;
      const stCount = state.students.filter((s) => s.teacherId === t.id).length;
      const lessonCount = state.quranLessons.filter((l) => l.teacherId === t.id).length;
      return [t.name, t.specialization, clsCount, stCount, lessonCount, t.status];
    });
    const rowsHtml = rows.map((r) => `
      <tr>
        <td><strong>${esc(r[0])}</strong></td>
        <td>${esc(r[1])}</td>
        <td>${r[2]}</td>
        <td>${r[3]}</td>
        <td>${r[4]}</td>
        <td>${badge(r[5])}</td>
      </tr>
    `).join('');
    return { title: 'Teacher Activity Report', headers, rows, rowsHtml };
  }

  if (reportUi.type === 'fees') {
    const headers = ['Student', 'Fee', 'Amount', 'Collected', 'Outstanding', 'Method', 'Status'];
    const rows = state.fees.map((f) => {
      const st = getStudent(f.studentId);
      const bal = Math.max(0, Number(f.amount) - Number(f.paid));
      return [st ? st.name : f.studentId, f.fee, formatMoney(f.amount, currency), formatMoney(f.paid, currency), formatMoney(bal, currency), f.paymentMethod, f.status];
    });
    const rowsHtml = rows.map((r) => `
      <tr>
        <td><strong>${esc(r[0])}</strong></td>
        <td>${esc(r[1])}</td>
        <td>${esc(r[2])}</td>
        <td>${esc(r[3])}</td>
        <td><strong>${esc(r[4])}</strong></td>
        <td>${esc(r[5])}</td>
        <td>${badge(r[6])}</td>
      </tr>
    `).join('');
    return { title: 'Fees & Collections Report', headers, rows, rowsHtml };
  }

  // Default: Student Report
  const list = reportUi.classId === 'All' ? state.students : state.students.filter((s) => s.classId === reportUi.classId);
  const headers = ['Student ID', 'Full Name', 'Class', 'Teacher', 'Enrollment Date', 'Status'];
  const rows = list.map((s) => {
    const cls = getClass(s.classId);
    const t = getTeacher(s.teacherId);
    return [s.id, s.name, cls ? cls.name : '-', t ? t.name : '-', s.enrollmentDate, s.status];
  });
  const rowsHtml = rows.map((r) => `
    <tr>
      <td><strong>${esc(r[0])}</strong></td>
      <td>${esc(r[1])}</td>
      <td>${esc(r[2])}</td>
      <td>${esc(r[3])}</td>
      <td>${esc(r[4])}</td>
      <td>${badge(r[5])}</td>
    </tr>
  `).join('');
  return { title: 'Student Enrollment Report', headers, rows, rowsHtml };
}
