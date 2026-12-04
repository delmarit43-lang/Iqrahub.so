// Evaluations Workflow Module (Section 10): Student -> Qur'an Lesson -> Evaluation

import { icon } from '../icons.js';
import {
  getState, saveState, getRole, getActivePersona, getStudent, getTeacher, nextId, logActivity,
} from '../store.js';
import { esc, badge, openModal, closeModal, showToast, renderEmptyState } from '../ui.js';

let evalFilter = 'All';

export function renderEvaluationsPage(container) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const canCreate = role === 'Admin' || role === 'Teacher';

  let visible = state.evaluations;
  if (role === 'Teacher') {
    const myStudentIds = state.students.filter((s) => s.teacherId === persona.teacherId).map((s) => s.id);
    visible = visible.filter((e) => myStudentIds.includes(e.studentId));
  } else if (role === 'Parent') {
    const childIds = state.students.filter((s) => s.parentId === persona.parentId).map((s) => s.id);
    visible = visible.filter((e) => childIds.includes(e.studentId));
  } else if (role === 'Student') {
    visible = visible.filter((e) => e.studentId === persona.studentId);
  }

  if (evalFilter !== 'All') {
    visible = visible.filter((e) => e.memorization === evalFilter || e.tajweed === evalFilter);
  }

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">QUR'AN EDUCATION</p>
        <h1>${role === 'Student' ? 'My Evaluations' : 'Evaluations'}</h1>
        <p>Assess memorization, revision, Tajweed, and recitation with clear teacher notes.</p>
      </div>
      ${canCreate ? `
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="new-eval-btn">${icon('plus', 15)} Add Evaluation</button>
        </div>
      ` : ''}
    </div>

    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <strong style="font-size:13.5px;">Evaluation Records (${visible.length})</strong>
          <select class="select-filter" id="eval-filter" aria-label="Filter evaluations">
            <option value="All" ${evalFilter === 'All' ? 'selected' : ''}>All Ratings</option>
            <option value="Excellent" ${evalFilter === 'Excellent' ? 'selected' : ''}>Excellent</option>
            <option value="Good" ${evalFilter === 'Good' ? 'selected' : ''}>Good</option>
            <option value="Needs Improvement" ${evalFilter === 'Needs Improvement' ? 'selected' : ''}>Needs Improvement</option>
          </select>
        </div>
      </div>

      ${visible.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Qur'an Lesson</th>
                <th>Memorization</th>
                <th>Revision</th>
                <th>Tajweed</th>
                <th>Recitation</th>
                <th>Teacher Notes</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              ${visible.map((ev) => {
                const st = getStudent(ev.studentId);
                const lesson = state.quranLessons.find((l) => l.id === ev.lessonId);
                return `
                  <tr>
                    <td><strong>${esc(st ? st.name : ev.studentId)}</strong></td>
                    <td>${lesson ? `${esc(lesson.surah)} (${lesson.fromAyah}–${lesson.toAyah})` : 'General Circle'}</td>
                    <td>${badge(ev.memorization)}</td>
                    <td>${badge(ev.revision)}</td>
                    <td>${badge(ev.tajweed)}</td>
                    <td>${badge(ev.recitation)}</td>
                    <td style="max-width:230px;"><span class="table-subtext" style="white-space:normal;">${esc(ev.notes)}</span></td>
                    <td>${esc(ev.date)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({
        iconName: 'evaluations',
        title: 'No evaluations found.',
        description: 'Recorded memorization, revision, and Tajweed assessments will appear here.',
      })}
    </article>
  `;

  container.querySelector('#eval-filter')?.addEventListener('change', (e) => {
    evalFilter = e.target.value;
    renderEvaluationsPage(container);
  });

  container.querySelector('#new-eval-btn')?.addEventListener('click', () => openEvaluationModal(() => renderEvaluationsPage(container)));
}

function radioRatingField(idPrefix, label) {
  const options = ['Excellent', 'Good', 'Needs Improvement'];
  return `
    <div class="eval-rating-card">
      <label class="eval-title">${esc(label)}</label>
      <div class="eval-options">
        ${options.map((opt, idx) => `
          <label class="eval-chip">
            <input type="radio" name="${esc(idPrefix)}" value="${esc(opt)}" ${idx === 0 ? 'checked' : ''} />
            <span>${esc(opt)}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `;
}

export function openEvaluationModal(onSaved = null) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const students = role === 'Teacher'
    ? state.students.filter((s) => s.teacherId === persona.teacherId)
    : state.students;

  const firstStudentId = students[0]?.id || '';

  openModal({
    title: 'New Qur\'an Evaluation',
    size: 'modal-lg',
    bodyHtml: `
      <form id="eval-form" novalidate>
        <div class="form-grid" style="margin-bottom:14px;">
          <div class="form-field">
            <label class="form-label" for="ev-student">1. Select Student</label>
            <select class="form-control" id="ev-student">
              ${students.map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (${esc(s.id)})</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="ev-lesson">2. Select Qur'an Lesson</label>
            <select class="form-control" id="ev-lesson"></select>
          </div>
        </div>

        <p class="form-label" style="margin:0 0 8px;">3. Evaluation Ratings</p>
        <div class="eval-rating-grid" style="margin-bottom:14px;">
          ${radioRatingField('ev-memorization', 'Memorization')}
          ${radioRatingField('ev-revision', 'Revision')}
          ${radioRatingField('ev-tajweed', 'Tajweed')}
          ${radioRatingField('ev-recitation', 'Recitation')}
        </div>

        <div class="form-field">
          <label class="form-label" for="ev-notes">Teacher Notes</label>
          <textarea class="form-control" id="ev-notes" placeholder="Encouragement, specific ayahs to review, Tajweed guidance..."></textarea>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-eval-btn">Save Evaluation</button>
    `,
    onMount(dialog) {
      const studentSel = dialog.querySelector('#ev-student');
      const lessonSel = dialog.querySelector('#ev-lesson');

      const syncLessons = (sid) => {
        const list = state.quranLessons.filter((l) => l.studentId === sid);
        lessonSel.innerHTML = list.length
          ? list.map((l) => `<option value="${esc(l.id)}">${esc(l.surah)} (${l.fromAyah}–${l.toAyah}) · ${esc(l.date)}</option>`).join('')
          : '<option value="">Current Halaqah Lesson</option>';
      };
      syncLessons(firstStudentId);
      studentSel.addEventListener('change', (e) => syncLessons(e.target.value));

      dialog.querySelector('#save-eval-btn').addEventListener('click', () => {
        const studentId = studentSel.value;
        const lessonId = lessonSel.value;
        const memorization = dialog.querySelector('input[name="ev-memorization"]:checked').value;
        const revision = dialog.querySelector('input[name="ev-revision"]:checked').value;
        const tajweed = dialog.querySelector('input[name="ev-tajweed"]:checked').value;
        const recitation = dialog.querySelector('input[name="ev-recitation"]:checked').value;
        const notes = dialog.querySelector('#ev-notes').value.trim() || 'Steady effort in today\'s circle.';

        const st = getStudent(studentId);
        const teacherId = role === 'Teacher' ? persona.teacherId : (st ? st.teacherId : 'TCH-201');
        const today = new Date().toISOString().slice(0, 10);

        state.evaluations.unshift({
          id: nextId('EVL', state.evaluations, 10),
          studentId,
          lessonId,
          teacherId,
          date: today,
          memorization,
          revision,
          tajweed,
          recitation,
          notes,
        });

        if (st) {
          st.lastEvaluation = memorization;
          st.revisionStatus = revision === 'Needs Improvement' ? 'Needs Revision' : 'On Track';
        }

        const tName = getTeacher(teacherId)?.name || 'Teacher';
        logActivity('evaluation', 'Evaluation submitted', `${st ? st.name : studentId} · ${memorization} by ${tName}`);
        saveState();
        closeModal();
        showToast('Evaluation saved');
        if (onSaved) onSaved();
      });
    },
  });
}
