// Dashboard Views: Admin ("What is happening in my madrasa right now?"), Teacher, Parent, Student

import { icon } from '../icons.js';
import { getState, getRole, getActivePersona, getTeacher, getClass, getStudent } from '../store.js';
import { esc, badge, renderEmptyState } from '../ui.js';
import { navigate } from '../router.js';

export function renderDashboardPage(container) {
  const role = getRole();
  if (role === 'Teacher') return renderTeacherDashboard(container);
  if (role === 'Parent') return renderParentDashboard(container);
  if (role === 'Student') return renderStudentDashboard(container);
  return renderAdminDashboard(container);
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function getAttendanceBreakdown(state, classFilterIds = null) {
  const today = getTodayDate();
  let present = 0;
  let absent = 0;
  let late = 0;
  let excused = 0;

  Object.entries(state.attendance || {}).forEach(([key, records]) => {
    const [date, classId] = key.split('|');
    if (date !== today) return;
    if (classFilterIds && !classFilterIds.includes(classId)) return;
    Object.values(records || {}).forEach((entry) => {
      if (entry.status === 'Present') present += 1;
      else if (entry.status === 'Absent') absent += 1;
      else if (entry.status === 'Late') late += 1;
      else if (entry.status === 'Excused') excused += 1;
    });
  });

  // Ensure meaningful baseline if today's date differs from seed keys
  const total = present + absent + late + excused;
  if (total === 0) {
    Object.entries(state.attendance || {}).forEach(([key, records]) => {
      const [, classId] = key.split('|');
      if (classFilterIds && !classFilterIds.includes(classId)) return;
      Object.values(records || {}).forEach((entry) => {
        if (entry.status === 'Present') present += 1;
        else if (entry.status === 'Absent') absent += 1;
        else if (entry.status === 'Late') late += 1;
        else if (entry.status === 'Excused') excused += 1;
      });
    });
  }

  const grandTotal = present + absent + late + excused;
  const pct = grandTotal ? Math.round(((present + late) / grandTotal) * 100) : 0;
  return { present, absent, late, excused, grandTotal, pct };
}

function buildAttentionList(state, studentsSubset) {
  const list = [];
  studentsSubset.forEach((s) => {
    if (s.status !== 'Active') return;
    if (s.attendanceRate < 80) {
      list.push({
        student: s,
        reason: `Missed attendance (${s.attendanceRate}%)`,
        tone: 'red',
        actionLabel: 'Attendance',
        target: 'attendance',
      });
    } else if (s.revisionStatus === 'Needs Revision') {
      list.push({
        student: s,
        reason: `Revision pending · ${s.currentSurah}`,
        tone: 'amber',
        actionLabel: 'Record Lesson',
        target: 'quran',
      });
    } else if (s.revisionStatus === 'Missed Lesson') {
      list.push({
        student: s,
        reason: `Missed Qur'an lesson · ${s.currentSurah}`,
        tone: 'red',
        actionLabel: 'View Profile',
        target: `students/${s.id}`,
      });
    } else if (s.lastEvaluation === 'Needs Improvement') {
      list.push({
        student: s,
        reason: 'Low evaluation · Follow-up needed',
        tone: 'amber',
        actionLabel: 'Evaluate',
        target: 'evaluations',
      });
    }
  });
  return list.slice(0, 5);
}

function renderAdminDashboard(container) {
  const state = getState();
  const activeStudents = state.students.filter((s) => s.status === 'Active');
  const att = getAttendanceBreakdown(state);

  const progressingWell = activeStudents.filter((s) => s.revisionStatus === 'On Track').length;
  const needingRevision = activeStudents.filter((s) => s.revisionStatus === 'Needs Revision').length;
  const missedLessons = activeStudents.filter((s) => s.revisionStatus === 'Missed Lesson').length;
  const attentionItems = buildAttentionList(state, state.students);

  container.innerHTML = `
    <section class="admin-dashboard-hero" aria-labelledby="admin-dashboard-title">
      <div class="admin-dashboard-hero-copy">
        <p class="admin-dashboard-eyebrow"><span></span>MADRASA OVERVIEW <i></i> TODAY</p>
        <h1 id="admin-dashboard-title">Madrasa Dashboard</h1>
        <p>Live operational overview of classes, attendance, and Qur'an progress.</p>
      </div>
      <div class="admin-dashboard-actions">
        <button type="button" class="btn btn-secondary" data-dash-go="attendance">${icon('attendance', 15)} Take Attendance</button>
        <button type="button" class="btn btn-primary" data-dash-go="quran">${icon('plus', 15)} Record Qur'an Lesson</button>
      </div>
    </section>

    <!-- Compact 4-item Summary Strip (Section 4) -->
    <section class="summary-strip" aria-label="Madrasa Summary">
      <div class="summary-tile">
        <span class="summary-tile-label">Total Students</span>
        <strong class="summary-tile-value">${state.students.length}</strong>
        <span class="summary-tile-note">${activeStudents.length} active enrolled</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Teachers</span>
        <strong class="summary-tile-value">${state.teachers.length}</strong>
        <span class="summary-tile-note">Across ${state.classes.length} Qur'an classes</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Today's Attendance</span>
        <strong class="summary-tile-value">${att.pct}%</strong>
        <span class="summary-tile-note">${att.present} present · ${att.absent} absent</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Qur'an Progress</span>
        <strong class="summary-tile-value">${progressingWell}/${activeStudents.length}</strong>
        <span class="summary-tile-note">${state.quranLessons.length} lessons logged</span>
      </div>
    </section>

    <div class="dashboard-grid">
      <!-- Today's Classes -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Today's Classes</h2>
            <p>${state.classes.length} Qur'an sessions scheduled</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="classes">All Classes</button>
        </div>
        <div class="class-schedule-list">
          ${state.classes.map((cls) => {
            const teacher = getTeacher(cls.teacherId);
            const studentCount = state.students.filter((s) => s.classId === cls.id).length;
            return `
              <div class="class-schedule-row">
                <div>
                  <h4>${esc(cls.name)}</h4>
                  <p>Teacher: ${esc(teacher ? teacher.name : 'Unassigned')} · ${esc(cls.schedule)} · ${studentCount} Students</p>
                </div>
                <div class="class-schedule-meta">
                  ${badge(cls.status)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </article>

      <!-- Attendance Summary -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Attendance Summary</h2>
            <p>${att.grandTotal} records logged today</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="attendance">Mark Attendance</button>
        </div>
        <div class="card-body">
          <div class="attendance-meter" role="img" aria-label="Attendance summary bar">
            ${att.grandTotal ? `
              <div class="meter-seg present" style="width:${(att.present / att.grandTotal) * 100}%"></div>
              <div class="meter-seg late" style="width:${(att.late / att.grandTotal) * 100}%"></div>
              <div class="meter-seg excused" style="width:${(att.excused / att.grandTotal) * 100}%"></div>
              <div class="meter-seg absent" style="width:${(att.absent / att.grandTotal) * 100}%"></div>
            ` : ''}
          </div>
          <div class="attendance-breakdown">
            <div class="att-stat-box">
              <span class="att-stat-left"><span class="att-dot present"></span>Present</span>
              <strong>${att.present}</strong>
            </div>
            <div class="att-stat-box">
              <span class="att-stat-left"><span class="att-dot absent"></span>Absent</span>
              <strong>${att.absent}</strong>
            </div>
            <div class="att-stat-box">
              <span class="att-stat-left"><span class="att-dot late"></span>Late</span>
              <strong>${att.late}</strong>
            </div>
            <div class="att-stat-box">
              <span class="att-stat-left"><span class="att-dot excused"></span>Excused</span>
              <strong>${att.excused}</strong>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div class="dashboard-grid-even">
      <!-- Qur'an Progress -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Qur'an Progress</h2>
            <p>Memorization &amp; revision overview</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="quran">Open Module</button>
        </div>
        <div class="card-body">
          <div class="quran-kpi-rows">
            <div class="quran-mini-stat">
              <span>Progressing Well</span>
              <strong style="color:var(--success-text);">${progressingWell}</strong>
            </div>
            <div class="quran-mini-stat">
              <span>Needing Revision</span>
              <strong style="color:var(--warning-text);">${needingRevision}</strong>
            </div>
            <div class="quran-mini-stat">
              <span>Missed Lessons</span>
              <strong style="color:var(--error-text);">${missedLessons}</strong>
            </div>
          </div>
          <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:var(--text-secondary);">RECENT MEMORIZATION ACTIVITY</p>
          <div class="list-stack" style="border:1px solid var(--border-subtle);border-radius:var(--radius-md);">
            ${state.quranLessons.slice(0, 3).map((lesson) => {
              const student = getStudent(lesson.studentId);
              return `
                <div class="list-row">
                  <div class="list-row-copy">
                    <strong>${esc(student ? student.name : 'Student')} · Surah ${esc(lesson.surah)}</strong>
                    <small>Ayah ${lesson.fromAyah}–${lesson.toAyah} · ${esc(lesson.lessonType)}</small>
                  </div>
                  ${badge(lesson.evaluation)}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </article>

      <!-- Students Needing Attention -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Students Needing Attention</h2>
            <p>Follow-up items requiring teacher or admin action</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="students">All Students</button>
        </div>
        ${attentionItems.length ? `
          <div class="list-stack">
            ${attentionItems.map((item) => `
              <div class="list-row">
                <div class="list-row-copy">
                  <strong>${esc(item.student.name)}</strong>
                  <small>${esc(item.reason)}</small>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-dash-go="${esc(item.target)}">${esc(item.actionLabel)}</button>
              </div>
            `).join('')}
          </div>
        ` : renderEmptyState({
          iconName: 'check',
          title: 'All students are on track',
          description: 'No missed lessons or urgent revision flags at the moment.',
        })}
      </article>
    </div>

    <!-- Recent Activity (compact 5 items) -->
    <article class="card">
      <div class="card-header">
        <div>
          <h2>Recent Activity</h2>
          <p>Latest operational updates across the madrasa</p>
        </div>
      </div>
      <div class="list-stack">
        ${(state.activities || []).slice(0, 5).map((act) => `
          <div class="list-row">
            <div class="list-row-copy">
              <strong>${esc(act.title)}</strong>
              <small>${esc(act.detail)}</small>
            </div>
            <span class="list-row-time">${esc(act.time)}</span>
          </div>
        `).join('')}
      </div>
    </article>
  `;

  bindDashboardLinks(container);
}

function renderTeacherDashboard(container) {
  const state = getState();
  const persona = getActivePersona();
  const myClasses = state.classes.filter((c) => c.teacherId === persona.teacherId);
  const myClassIds = myClasses.map((c) => c.id);
  const myStudents = state.students.filter((s) => myClassIds.includes(s.classId));
  const myLessons = state.quranLessons.filter((l) => l.teacherId === persona.teacherId);
  const myEvals = state.evaluations.filter((ev) => ev.teacherId === persona.teacherId);
  const needRevision = myStudents.filter((s) => s.revisionStatus !== 'On Track');
  const att = getAttendanceBreakdown(state, myClassIds);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">TEACHER WORKSPACE</p>
        <h1>Assalamu Alaikum, ${esc(persona.name)}</h1>
        <p>Your daily classes, students, attendance, and Qur'an lessons at a glance.</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-secondary" data-dash-go="attendance">${icon('attendance', 15)} Mark Attendance</button>
        <button type="button" class="btn btn-primary" data-dash-go="quran">${icon('plus', 15)} Record Qur'an Lesson</button>
      </div>
    </div>

    <section class="summary-strip">
      <div class="summary-tile">
        <span class="summary-tile-label">Today's Classes</span>
        <strong class="summary-tile-value">${myClasses.length}</strong>
        <span class="summary-tile-note">${myClasses[0] ? `First at ${myClasses[0].schedule}` : 'No classes'}</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Today's Students</span>
        <strong class="summary-tile-value">${myStudents.length}</strong>
        <span class="summary-tile-note">Assigned to your halaqahs</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Attendance</span>
        <strong class="summary-tile-value">${att.pct}%</strong>
        <span class="summary-tile-note">${att.present} present today</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Needing Revision</span>
        <strong class="summary-tile-value">${needRevision.length}</strong>
        <span class="summary-tile-note">Students requiring follow-up</span>
      </div>
    </section>

    <div class="dashboard-grid">
      <article class="card">
        <div class="card-header">
          <div>
            <h2>1. Today's Classes</h2>
            <p>Assigned Qur'an circles</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="classes">View All</button>
        </div>
        <div class="class-schedule-list">
          ${myClasses.map((cls) => `
            <div class="class-schedule-row">
              <div>
                <h4>${esc(cls.name)}</h4>
                <p>${esc(cls.quranLevel)} · ${esc(cls.schedule)} · ${esc(cls.room)}</p>
              </div>
              <div class="class-schedule-meta">
                ${badge(cls.status)}
                <button type="button" class="btn btn-secondary btn-sm" data-dash-go="attendance">Roll Call</button>
              </div>
            </div>
          `).join('')}
        </div>
      </article>

      <article class="card">
        <div class="card-header">
          <div>
            <h2>Students Needing Revision</h2>
            <p>Quick access to record lesson</p>
          </div>
        </div>
        ${needRevision.length ? `
          <div class="list-stack">
            ${needRevision.map((s) => `
              <div class="list-row">
                <div class="list-row-copy">
                  <strong>${esc(s.name)}</strong>
                  <small>${esc(s.currentSurah)} · ${esc(s.revisionStatus)}</small>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-dash-go="students/${esc(s.id)}">Profile</button>
              </div>
            `).join('')}
          </div>
        ` : renderEmptyState({ iconName: 'check', title: 'All students on track', description: 'Every assigned student completed recent revision.' })}
      </article>
    </div>

    <div class="dashboard-grid-even">
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Today's Students &amp; Recent Lessons</h2>
            <p>${myLessons.length} lessons logged</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="quran">Qur'an Progress</button>
        </div>
        <div class="list-stack">
          ${myStudents.slice(0, 5).map((s) => `
            <div class="list-row">
              <div class="list-row-copy">
                <strong>${esc(s.name)}</strong>
                <small>${esc(s.currentLesson)}</small>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-dash-go="students/${esc(s.id)}">View</button>
            </div>
          `).join('')}
        </div>
      </article>

      <article class="card">
        <div class="card-header">
          <div>
            <h2>Recent Evaluations</h2>
            <p>Your latest student feedback</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="evaluations">Evaluate</button>
        </div>
        <div class="list-stack">
          ${myEvals.slice(0, 4).map((ev) => {
            const st = getStudent(ev.studentId);
            return `
              <div class="list-row">
                <div class="list-row-copy">
                  <strong>${esc(st ? st.name : 'Student')}</strong>
                  <small>Mem: ${esc(ev.memorization)} · Tajweed: ${esc(ev.tajweed)}</small>
                </div>
                ${badge(ev.memorization)}
              </div>
            `;
          }).join('')}
        </div>
      </article>
    </div>
  `;

  bindDashboardLinks(container);
}

function renderParentDashboard(container) {
  const state = getState();
  const persona = getActivePersona();
  const children = state.students.filter((s) => s.parentId === persona.parentId);
  const childIds = children.map((c) => c.id);
  const childLessons = state.quranLessons.filter((l) => childIds.includes(l.studentId));
  const childEvals = state.evaluations.filter((e) => childIds.includes(e.studentId));
  const parentAnnouncements = state.announcements.filter((a) => a.audience === 'All' || a.audience === 'Parents');

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">PARENT PORTAL</p>
        <h1>Assalamu Alaikum, ${esc(persona.name)}</h1>
        <p>Follow your children's Qur'an progress, attendance, evaluations, and madrasa notices.</p>
      </div>
    </div>

    <div class="dashboard-grid-even">
      ${children.map((child) => {
        const cls = getClass(child.classId);
        const teacher = getTeacher(child.teacherId);
        return `
          <article class="card">
            <div class="card-header">
              <div>
                <h2>${esc(child.name)}</h2>
                <p>${esc(cls ? cls.name : '')} · ${esc(teacher ? teacher.name : '')}</p>
              </div>
              ${badge(child.revisionStatus)}
            </div>
            <div class="card-body">
              <div class="quran-kpi-rows">
                <div class="quran-mini-stat"><span>Current Juz</span><strong>Juz ${child.currentJuz}</strong></div>
                <div class="quran-mini-stat"><span>Memorized</span><strong>${child.memorizedPct}%</strong></div>
                <div class="quran-mini-stat"><span>Attendance</span><strong>${child.attendanceRate}%</strong></div>
              </div>
              <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">Current lesson: <strong style="color:var(--text-primary);">${esc(child.currentLesson)}</strong></p>
            </div>
          </article>
        `;
      }).join('')}
    </div>

    <div class="dashboard-grid-even">
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Recent Qur'an Lessons &amp; Evaluations</h2>
            <p>Teacher updates</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="quran">View Progress</button>
        </div>
        <div class="list-stack">
          ${childLessons.slice(0, 4).map((l) => {
            const c = getStudent(l.studentId);
            const ev = childEvals.find((e) => e.lessonId === l.id);
            return `
              <div class="list-row">
                <div class="list-row-copy">
                  <strong>${esc(c ? c.name : '')} · Surah ${esc(l.surah)} (${l.fromAyah}–${l.toAyah})</strong>
                  <small>${esc(ev ? ev.notes : l.notes)}</small>
                </div>
                ${badge(l.evaluation)}
              </div>
            `;
          }).join('')}
        </div>
      </article>

      <article class="card">
        <div class="card-header">
          <div>
            <h2>Madrasa Announcements</h2>
            <p>For parents and families</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="announcements">All Notices</button>
        </div>
        <div class="list-stack">
          ${parentAnnouncements.slice(0, 3).map((a) => `
            <div class="list-row">
              <div class="list-row-copy">
                <strong>${esc(a.title)}</strong>
                <small>${esc(a.message)}</small>
              </div>
              <span class="list-row-time">${esc(a.date)}</span>
            </div>
          `).join('')}
        </div>
      </article>
    </div>
  `;

  bindDashboardLinks(container);
}

function renderStudentDashboard(container) {
  const state = getState();
  const persona = getActivePersona();
  const student = getStudent(persona.studentId) || state.students[0];
  const cls = getClass(student.classId);
  const teacher = getTeacher(student.teacherId);
  const myLessons = state.quranLessons.filter((l) => l.studentId === student.id);
  const myEvals = state.evaluations.filter((e) => e.studentId === student.id);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">STUDENT WORKSPACE · ${esc(student.id)}</p>
        <h1>Assalamu Alaikum, ${esc(student.name)}</h1>
        <p>${esc(cls ? cls.name : '')} · Teacher: ${esc(teacher ? teacher.name : '')}</p>
      </div>
    </div>

    <section class="summary-strip">
      <div class="summary-tile">
        <span class="summary-tile-label">Current Juz</span>
        <strong class="summary-tile-value">Juz ${student.currentJuz}</strong>
        <span class="summary-tile-note">Surah ${esc(student.currentSurah)}</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Memorized</span>
        <strong class="summary-tile-value">${student.memorizedPct}%</strong>
        <span class="summary-tile-note">${esc(student.revisionStatus)}</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">My Attendance</span>
        <strong class="summary-tile-value">${student.attendanceRate}%</strong>
        <span class="summary-tile-note">Keep up consistency</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Last Evaluation</span>
        <strong class="summary-tile-value" style="font-size:19px;">${esc(student.lastEvaluation)}</strong>
        <span class="summary-tile-note">${esc(cls ? cls.schedule : '')}</span>
      </div>
    </section>

    <div class="dashboard-grid-even">
      <article class="card">
        <div class="card-header">
          <div>
            <h2>My Recent Qur'an Lessons</h2>
            <p>${esc(student.currentLesson)}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-go="quran">Full History</button>
        </div>
        <div class="list-stack">
          ${myLessons.length ? myLessons.map((l) => `
            <div class="list-row">
              <div class="list-row-copy">
                <strong>Surah ${esc(l.surah)} · Ayah ${l.fromAyah}–${l.toAyah}</strong>
                <small>${esc(l.lessonType)} · ${esc(l.notes)}</small>
              </div>
              ${badge(l.evaluation)}
            </div>
          `).join('') : renderEmptyState({ iconName: 'quran', title: 'No Qur\'an lessons recorded yet.', description: 'Lessons logged by your Ustadh appear here.' })}
        </div>
      </article>

      <article class="card">
        <div class="card-header">
          <div>
            <h2>Teacher Feedback</h2>
            <p>Latest evaluations</p>
          </div>
        </div>
        <div class="list-stack">
          ${myEvals.map((ev) => `
            <div class="list-row">
              <div class="list-row-copy">
                <strong>Mem: ${esc(ev.memorization)} · Tajweed: ${esc(ev.tajweed)}</strong>
                <small>${esc(ev.notes)}</small>
              </div>
              <span class="list-row-time">${esc(ev.date)}</span>
            </div>
          `).join('')}
        </div>
      </article>
    </div>
  `;

  bindDashboardLinks(container);
}

function bindDashboardLinks(container) {
  container.querySelectorAll('[data-dash-go]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.getAttribute('data-dash-go')));
  });
}
