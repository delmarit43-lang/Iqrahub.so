// Core Module: Qur'an Progress (Section 7)
// Workflow: New Lesson -> Memorization -> Revision -> Evaluation

import { icon } from '../icons.js';
import { SURAHS } from '../data.js';
import {
  getState, saveState, getRole, getActivePersona, getStudent, getTeacher, nextId, logActivity,
} from '../store.js';
import {
  esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState,
} from '../ui.js';
import { navigate } from '../router.js';

let quranFilter = {
  workflowStep: 'All', // All | New Memorization | Revision | Recitation | Tajweed
  studentId: 'All',
};

export function renderQuranPage(container) {
  renderQuranView(container, false);
}

export function renderQuranLessonsPage(container) {
  renderQuranView(container, true);
}

function renderQuranView(container, lessonsOnly) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const canRecord = role === 'Admin' || role === 'Teacher';

  // Scope lessons according to role
  let scopedStudents = state.students;
  if (role === 'Teacher') {
    scopedStudents = state.students.filter((s) => s.teacherId === persona.teacherId);
  } else if (role === 'Parent') {
    scopedStudents = state.students.filter((s) => s.parentId === persona.parentId);
  } else if (role === 'Student') {
    scopedStudents = state.students.filter((s) => s.id === persona.studentId);
  }
  const scopedIds = scopedStudents.map((s) => s.id);

  const visibleLessons = state.quranLessons.filter((l) => {
    if (!scopedIds.includes(l.studentId)) return false;
    const matchType = quranFilter.workflowStep === 'All' || l.lessonType === quranFilter.workflowStep;
    const matchStudent = quranFilter.studentId === 'All' || l.studentId === quranFilter.studentId;
    return matchType && matchStudent;
  });

  const steps = [
    { num: 1, key: 'New Memorization', title: '1. New Lesson', sub: 'Assign Surah & Ayah range' },
    { num: 2, key: 'Recitation', title: '2. Memorization & Recitation', sub: 'Listen & check Tajweed' },
    { num: 3, key: 'Revision', title: '3. Revision', sub: 'Verify Muraja\'ah retention' },
    { num: 4, key: 'All', title: '4. Evaluation & Notes', sub: 'View complete lesson log' },
  ];

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">${lessonsOnly ? 'QUR\'AN LESSON RECORDS' : 'QUR\'AN EDUCATION'}</p>
        <h1>${lessonsOnly ? "Qur'an Lessons" : role === 'Student' ? 'My Qur\'an Progress' : 'Qur\'an Progress'}</h1>
        <p>${lessonsOnly ? 'Review daily lessons, assigned work, teacher notes, and what each student learned.' : 'Track memorization, revision, Tajweed quality, and teacher notes per Surah and Ayah.'}</p>
      </div>
      ${canRecord ? `
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="record-quran-btn">${icon('plus', 15)} Record Qur'an Lesson</button>
        </div>
      ` : ''}
    </div>

    <!-- Obvious 4-Step Learning Workflow (Section 7) -->
    ${lessonsOnly ? '' : `<section class="workflow-stepper" aria-label="Qur'an learning workflow">
      ${steps.map((st) => `
        <button type="button" class="workflow-step ${quranFilter.workflowStep === st.key ? 'active' : ''}" data-wf-step="${esc(st.key)}">
          <span class="workflow-num">${st.num}</span>
          <div>
            <strong>${esc(st.title)}</strong>
            <small>${esc(st.sub)}</small>
          </div>
        </button>
      `).join('')}
    </section>`}

    <!-- Active Student Progress Snapshot -->
    ${lessonsOnly ? '' : `<article class="card" style="margin-bottom:18px;">
      <div class="card-header">
        <div>
          <h2>Student Memorization Standing</h2>
          <p>Current Juz, Surah, and revision status</p>
        </div>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Current Juz</th>
              <th>Current Surah</th>
              <th>Current Lesson</th>
              <th>Memorized</th>
              <th>Revision Status</th>
              <th>Last Evaluation</th>
            </tr>
          </thead>
          <tbody>
            ${scopedStudents.filter((s) => s.status === 'Active').slice(0, 6).map((s) => `
              <tr>
                <td>
                  <button type="button" class="entity-link" data-go-student="${esc(s.id)}">${esc(s.name)}</button>
                </td>
                <td>Juz ${s.currentJuz}</td>
                <td><strong>${esc(s.currentSurah)}</strong></td>
                <td>${esc(s.currentLesson)}</td>
                <td>
                  <div class="progress-inline">
                    <div class="progress-track"><div class="progress-fill" style="width:${s.memorizedPct}%"></div></div>
                    <span class="progress-value">${s.memorizedPct}%</span>
                  </div>
                </td>
                <td>${badge(s.revisionStatus)}</td>
                <td>${badge(s.lastEvaluation)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </article>`}

    <!-- Detailed Lesson Records -->
    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <strong style="font-size:14px;">${lessonsOnly ? "Daily Qur'an Lessons" : "Qur'an Lesson Records"}</strong>
          <select class="select-filter" id="qr-student-filter" aria-label="Filter by student">
            <option value="All">All Students</option>
            ${scopedStudents.map((s) => `<option value="${esc(s.id)}" ${quranFilter.studentId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
          </select>
          <select class="select-filter" id="qr-type-filter" aria-label="Filter by lesson type">
            <option value="All">All Lesson Types</option>
            <option value="New Memorization" ${quranFilter.workflowStep === 'New Memorization' ? 'selected' : ''}>New Memorization</option>
            <option value="Revision" ${quranFilter.workflowStep === 'Revision' ? 'selected' : ''}>Revision</option>
            <option value="Recitation" ${quranFilter.workflowStep === 'Recitation' ? 'selected' : ''}>Recitation</option>
            <option value="Tajweed" ${quranFilter.workflowStep === 'Tajweed' ? 'selected' : ''}>Tajweed</option>
          </select>
        </div>
      </div>

      ${visibleLessons.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Date</th>
                <th>Surah &amp; Ayah Range</th>
                <th>Lesson Type</th>
                <th>Memorization</th>
                <th>Revision</th>
                <th>Tajweed</th>
                <th>Evaluation</th>
                <th>Notes</th>
                ${canRecord ? '<th>Action</th>' : ''}
              </tr>
            </thead>
            <tbody>
              ${visibleLessons.map((l) => {
                const st = getStudent(l.studentId);
                return `
                  <tr>
                    <td><strong>${esc(st ? st.name : l.studentId)}</strong></td>
                    <td>${esc(l.date)}</td>
                    <td><strong>${esc(l.surah)}</strong> · Ayah ${l.fromAyah}–${l.toAyah}</td>
                    <td>${badge(l.lessonType, 'blue')}</td>
                    <td>${badge(l.memorizationQuality)}</td>
                    <td>${badge(l.revisionQuality)}</td>
                    <td>${badge(l.tajweed)}</td>
                    <td>${badge(l.evaluation)}</td>
                    <td style="max-width:220px;"><span class="table-subtext" style="white-space:normal;">${esc(l.notes)}</span></td>
                    ${canRecord ? `
                      <td><div class="row-actions">
                        <button type="button" class="btn-icon" data-edit-lesson="${esc(l.id)}" title="Edit lesson" aria-label="Edit lesson">${icon('edit', 14)}</button>
                        <button type="button" class="btn-icon danger" data-delete-lesson="${esc(l.id)}" title="Delete lesson" aria-label="Delete lesson">${icon('trash', 14)}</button>
                      </div></td>
                    ` : ''}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({
        iconName: 'quran',
        title: 'No Qur\'an lessons recorded yet.',
        description: canRecord ? 'Record a new memorization, revision, recitation, or Tajweed lesson to begin tracking.' : 'No lesson entries match this filter.',
        actionHtml: canRecord ? '<button type="button" class="btn btn-primary btn-sm" id="empty-record-quran">Record Lesson</button>' : '',
      })}
    </article>
  `;

  container.querySelectorAll('[data-wf-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quranFilter.workflowStep = btn.getAttribute('data-wf-step');
      renderQuranView(container, lessonsOnly);
    });
  });

  container.querySelector('#qr-student-filter')?.addEventListener('change', (e) => {
    quranFilter.studentId = e.target.value;
    renderQuranView(container, lessonsOnly);
  });

  container.querySelector('#qr-type-filter')?.addEventListener('change', (e) => {
    quranFilter.workflowStep = e.target.value;
    renderQuranView(container, lessonsOnly);
  });

  container.querySelectorAll('[data-go-student]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(`students/${btn.getAttribute('data-go-student')}`));
  });

  const openAddLesson = () => openQuranLessonModal(() => renderQuranView(container, lessonsOnly));
  container.querySelector('#record-quran-btn')?.addEventListener('click', openAddLesson);
  container.querySelector('#empty-record-quran')?.addEventListener('click', openAddLesson);
  container.querySelectorAll('[data-edit-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lesson = state.quranLessons.find((l) => l.id === btn.getAttribute('data-edit-lesson'));
      if (lesson) openQuranLessonModal(() => renderQuranView(container, lessonsOnly), lesson);
    });
  });
  container.querySelectorAll('[data-delete-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lesson = state.quranLessons.find((l) => l.id === btn.getAttribute('data-delete-lesson'));
      if (!lesson) return;
      confirmDialog({
        title: 'Delete Qur\'an Lesson',
        message: 'Remove this lesson record permanently?',
        onConfirm() {
          state.quranLessons = state.quranLessons.filter((l) => l.id !== lesson.id);
          saveState();
          showToast('Lesson record deleted');
          renderQuranView(container, lessonsOnly);
        },
      });
    });
  });
}

export function openQuranLessonModal(onSaved = null, existing = null) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const students = role === 'Teacher'
    ? state.students.filter((s) => s.teacherId === persona.teacherId)
    : state.students;
  const today = new Date().toISOString().slice(0, 10);

  openModal({
    title: existing ? 'Edit Qur\'an Lesson' : 'Record Qur\'an Lesson',
    size: 'modal-lg',
    bodyHtml: `
      <form id="quran-lesson-form" class="form-grid" novalidate>
        <div class="form-field">
          <label class="form-label" for="ql-student">Student *</label>
          <select class="form-control" id="ql-student">
            ${students.map((s) => `<option value="${esc(s.id)}" ${existing?.studentId === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.id)})</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-date">Date *</label>
          <input class="form-control" id="ql-date" type="date" value="${esc(existing?.date || today)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-surah">Surah *</label>
          <select class="form-control" id="ql-surah">
            ${SURAHS.map((sr) => `<option value="${esc(sr.name)}" ${existing?.surah === sr.name ? 'selected' : ''}>${esc(sr.name)} (${sr.ayahs} Ayahs)</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-type">Lesson Type *</label>
          <select class="form-control" id="ql-type">
            ${['New Memorization', 'Revision', 'Recitation', 'Tajweed'].map((type) => `<option value="${type}" ${existing?.lessonType === type ? 'selected' : ''}>${type}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-from">From Ayah *</label>
          <input class="form-control" id="ql-from" type="number" min="1" value="${esc(existing?.fromAyah ?? 1)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-to">To Ayah *</label>
          <input class="form-control" id="ql-to" type="number" min="1" value="${esc(existing?.toAyah ?? 10)}" required />
          <span class="form-error" id="ql-ayah-err"></span>
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-mem">Memorization Quality</label>
          <select class="form-control" id="ql-mem">
            ${['Excellent', 'Good', 'Needs Improvement'].map((v) => `<option value="${v}" ${existing?.memorizationQuality === v ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-rev">Revision Quality</label>
          <select class="form-control" id="ql-rev">
            ${['Excellent', 'Good', 'Needs Improvement'].map((v) => `<option value="${v}" ${existing?.revisionQuality === v ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-tajweed">Tajweed</label>
          <select class="form-control" id="ql-tajweed">
            ${['Excellent', 'Good', 'Needs Improvement'].map((v) => `<option value="${v}" ${(existing?.tajweed || 'Good') === v ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ql-eval">Teacher Evaluation</label>
          <select class="form-control" id="ql-eval">
            ${['Excellent', 'Good', 'Needs Improvement'].map((v) => `<option value="${v}" ${(existing?.evaluation || 'Good') === v ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="ql-notes">Notes</label>
          <textarea class="form-control" id="ql-notes" placeholder="Recitation accuracy, verses needing review, Tajweed observations...">${esc(existing?.notes || '')}</textarea>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-quran-lesson">Save Lesson Record</button>
    `,
    onMount(dialog) {
      dialog.querySelector('#save-quran-lesson').addEventListener('click', () => {
        const studentId = dialog.querySelector('#ql-student').value;
        const date = dialog.querySelector('#ql-date').value || today;
        const surah = dialog.querySelector('#ql-surah').value;
        const lessonType = dialog.querySelector('#ql-type').value;
        const fromAyah = parseInt(dialog.querySelector('#ql-from').value, 10);
        const toAyah = parseInt(dialog.querySelector('#ql-to').value, 10);
        const memorizationQuality = dialog.querySelector('#ql-mem').value;
        const revisionQuality = dialog.querySelector('#ql-rev').value;
        const tajweed = dialog.querySelector('#ql-tajweed').value;
        const evaluation = dialog.querySelector('#ql-eval').value;
        const notes = dialog.querySelector('#ql-notes').value.trim() || 'Completed session.';

        const surahObj = SURAHS.find((s) => s.name === surah);
        const maxAyah = surahObj ? surahObj.ayahs : 286;
        const errEl = dialog.querySelector('#ql-ayah-err');
        errEl.textContent = '';

        if (!Number.isFinite(fromAyah) || !Number.isFinite(toAyah) || fromAyah < 1 || toAyah < fromAyah || toAyah > maxAyah) {
          errEl.textContent = `Enter a valid ayah range (1 to ${maxAyah}) for Surah ${surah}.`;
          return;
        }

        const st = getStudent(studentId);
        const teacherId = role === 'Teacher' ? persona.teacherId : (st ? st.teacherId : 'TCH-201');
        const values = {
          studentId,
          teacherId,
          date,
          surah,
          fromAyah,
          toAyah,
          lessonType,
          memorizationQuality,
          revisionQuality,
          tajweed,
          evaluation,
          notes,
        };
        if (existing) {
          Object.assign(existing, values);
        } else {
          const id = nextId('QRN', state.quranLessons, 10);
          state.quranLessons.unshift({ id, ...values });
        }

        if (st) {
          st.currentSurah = surah;
          if (surahObj) st.currentJuz = surahObj.juz;
          st.currentLesson = `${surah}, Ayah ${fromAyah}–${toAyah}`;
          st.lastEvaluation = evaluation;
          if (lessonType === 'New Memorization') {
            st.memorizedPct = Math.min(100, st.memorizedPct + 3);
          }
          st.revisionStatus = revisionQuality === 'Needs Improvement' ? 'Needs Revision' : 'On Track';
        }

        const tName = getTeacher(teacherId)?.name || 'Teacher';
        logActivity('quran', 'Qur\'an lesson completed', `${st ? st.name : studentId} · ${surah} (${fromAyah}–${toAyah}) by ${tName}`);
        saveState();
        closeModal();
        showToast(existing ? 'Qur\'an lesson updated' : 'Qur\'an lesson recorded');
        if (onSaved) onSaved();
      });
    },
  });
}
