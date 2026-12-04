// Exams & Results Module (Section 11)
// Status indicators strictly: Excellent, Passed, Needs Improvement

import { icon } from '../icons.js';
import {
  getState, saveState, getRole, getActivePersona, getStudent, getClass, nextId, logActivity,
} from '../store.js';
import { esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState } from '../ui.js';

let examFilter = 'All';

export function renderExamsPage(container) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const canAdd = role === 'Admin' || role === 'Teacher';

  let visible = state.exams;
  if (role === 'Teacher') {
    const clsIds = state.classes.filter((c) => c.teacherId === persona.teacherId).map((c) => c.id);
    visible = visible.filter((ex) => clsIds.includes(ex.classId));
  } else if (role === 'Parent') {
    const childIds = state.students.filter((s) => s.parentId === persona.parentId).map((s) => s.id);
    visible = visible.filter((ex) => childIds.includes(ex.studentId));
  } else if (role === 'Student') {
    visible = visible.filter((ex) => ex.studentId === persona.studentId);
  }

  if (examFilter !== 'All') {
    visible = visible.filter((ex) => ex.result === examFilter);
  }

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">QUR'AN ASSESSMENTS</p>
        <h1>Exams &amp; Results</h1>
        <p>Oral and written madrasa examinations with clear outcome indicators.</p>
      </div>
      ${canAdd ? `
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="add-exam-btn">${icon('plus', 15)} Enter Exam Result</button>
        </div>
      ` : ''}
    </div>

    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <strong style="font-size:13.5px;">Exam Results (${visible.length})</strong>
          <select class="select-filter" id="exam-result-filter" aria-label="Filter by result">
            <option value="All" ${examFilter === 'All' ? 'selected' : ''}>All Results</option>
            <option value="Excellent" ${examFilter === 'Excellent' ? 'selected' : ''}>Excellent</option>
            <option value="Passed" ${examFilter === 'Passed' ? 'selected' : ''}>Passed</option>
            <option value="Needs Improvement" ${examFilter === 'Needs Improvement' ? 'selected' : ''}>Needs Improvement</option>
          </select>
        </div>
      </div>

      ${visible.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Exam</th>
                <th>Student</th>
                <th>Class</th>
                <th>Date</th>
                <th>Score</th>
                <th>Result</th>
                ${canAdd ? '<th>Action</th>' : ''}
              </tr>
            </thead>
            <tbody>
              ${visible.map((ex) => {
                const st = getStudent(ex.studentId);
                const cls = getClass(ex.classId);
                return `
                  <tr>
                    <td><strong>${esc(ex.exam)}</strong></td>
                    <td>${esc(st ? st.name : ex.studentId)}</td>
                    <td>${esc(cls ? cls.name : ex.classId)}</td>
                    <td>${esc(ex.date)}</td>
                    <td><strong>${ex.score}%</strong></td>
                    <td>${badge(ex.result)}</td>
                    ${canAdd ? `
                      <td><div class="row-actions">
                        <button type="button" class="btn-icon" data-edit-exam="${esc(ex.id)}" title="Edit result" aria-label="Edit exam result">${icon('edit', 14)}</button>
                        <button type="button" class="btn-icon danger" data-delete-exam="${esc(ex.id)}" title="Delete result" aria-label="Delete exam result">${icon('trash', 14)}</button>
                      </div></td>
                    ` : ''}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({
        iconName: 'exams',
        title: 'No exam results found.',
        description: 'Recorded oral and written Qur\'an exam scores appear here.',
      })}
    </article>
  `;

  container.querySelector('#exam-result-filter')?.addEventListener('change', (e) => {
    examFilter = e.target.value;
    renderExamsPage(container);
  });
  container.querySelector('#add-exam-btn')?.addEventListener('click', () => openExamModal(() => renderExamsPage(container)));
  container.querySelectorAll('[data-edit-exam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const exam = state.exams.find((e) => e.id === btn.getAttribute('data-edit-exam'));
      if (exam) openExamModal(() => renderExamsPage(container), exam);
    });
  });
  container.querySelectorAll('[data-delete-exam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const exam = state.exams.find((e) => e.id === btn.getAttribute('data-delete-exam'));
      if (!exam) return;
      confirmDialog({
        title: 'Delete Exam Result',
        message: `Remove the ${exam.exam} result?`,
        onConfirm() {
          state.exams = state.exams.filter((e) => e.id !== exam.id);
          saveState();
          showToast('Exam result deleted');
          renderExamsPage(container);
        },
      });
    });
  });
}

function openExamModal(onSaved, existing = null) {
  const state = getState();
  const today = new Date().toISOString().slice(0, 10);

  openModal({
    title: existing ? 'Edit Exam Result' : 'Enter Exam Result',
    bodyHtml: `
      <form id="exam-form" class="form-grid" novalidate>
        <div class="form-field full">
          <label class="form-label" for="ex-title">Exam Name *</label>
          <input class="form-control" id="ex-title" value="${esc(existing?.exam || '')}" placeholder="e.g. Juz 30 Oral Assessment" required />
          <span class="form-error" id="ex-title-err"></span>
        </div>
        <div class="form-field">
          <label class="form-label" for="ex-student">Student *</label>
          <select class="form-control" id="ex-student">
            ${state.students.map((s) => `<option value="${esc(s.id)}" ${existing?.studentId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ex-date">Date *</label>
          <input class="form-control" id="ex-date" type="date" value="${esc(existing?.date || today)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="ex-score">Score (0–100) *</label>
          <input class="form-control" id="ex-score" type="number" min="0" max="100" value="${esc(existing?.score ?? 88)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="ex-result">Result</label>
          <select class="form-control" id="ex-result">
            ${['Excellent', 'Passed', 'Needs Improvement'].map((result) => `<option value="${result}" ${existing?.result === result ? 'selected' : ''}>${result}</option>`).join('')}
          </select>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-exam-btn">${existing ? 'Save Changes' : 'Save Result'}</button>
    `,
    onMount(dialog) {
      const scoreInput = dialog.querySelector('#ex-score');
      const resSel = dialog.querySelector('#ex-result');
      scoreInput.addEventListener('input', () => {
        const val = Number(scoreInput.value);
        if (val >= 90) resSel.value = 'Excellent';
        else if (val >= 70) resSel.value = 'Passed';
        else resSel.value = 'Needs Improvement';
      });

      dialog.querySelector('#save-exam-btn').addEventListener('click', () => {
        const titleEl = dialog.querySelector('#ex-title');
        const exam = titleEl.value.trim();
        dialog.querySelector('#ex-title-err').textContent = '';
        titleEl.classList.remove('invalid');
        if (!exam) {
          dialog.querySelector('#ex-title-err').textContent = 'Enter exam name.';
          titleEl.classList.add('invalid');
          titleEl.focus();
          return;
        }
        const studentId = dialog.querySelector('#ex-student').value;
        const st = getStudent(studentId);
        const score = Math.max(0, Math.min(100, Number(scoreInput.value) || 0));
        const result = resSel.value;
        const date = dialog.querySelector('#ex-date').value || today;

        const values = {
          exam,
          studentId,
          classId: st ? st.classId : 'CLS-301',
          date,
          score,
          result,
        };
        if (existing) Object.assign(existing, values);
        else state.exams.unshift({ id: nextId('EXM', state.exams, 10), ...values });
        logActivity('evaluation', 'Exam result entered', `${st ? st.name : studentId} · ${exam} (${result})`);
        saveState();
        closeModal();
        showToast('Exam result saved');
        if (onSaved) onSaved();
      });
    },
  });
}
