// Qur'an Classes Module (Section 12)

import { icon } from '../icons.js';
import { QURAN_LEVELS } from '../data.js';
import {
  getState, saveState, getRole, getActivePersona, getTeacher, nextId, logActivity,
} from '../store.js';
import { esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState } from '../ui.js';
import { navigate } from '../router.js';

export function renderClassesPage(container) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();

  const classes = role === 'Teacher'
    ? state.classes.filter((c) => c.teacherId === persona.teacherId)
    : state.classes;

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">QUR'AN HALAQAHS</p>
        <h1>${role === 'Teacher' ? 'My Classes' : 'Classes'}</h1>
        <p>Qur'an memorization, revision, and Tajweed learning circles.</p>
      </div>
      ${role === 'Admin' ? `
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="add-class-btn">${icon('plus', 15)} Add Class</button>
        </div>
      ` : ''}
    </div>

    ${classes.length ? `
      <section class="classes-grid">
        ${classes.map((cls) => {
          const teacher = getTeacher(cls.teacherId);
          const count = state.students.filter((s) => s.classId === cls.id).length;
          return `
            <article class="card">
              <div class="class-card-body">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <h3 style="margin:0;font-size:16px;font-weight:700;">${esc(cls.name)}</h3>
                    <p style="margin:2px 0 0;font-size:12px;color:var(--text-secondary);">${esc(cls.quranLevel)}</p>
                  </div>
                  ${badge(cls.status)}
                </div>

                <div class="class-meta-grid">
                  <div><span>Teacher</span><strong>${esc(teacher ? teacher.name : 'Unassigned')}</strong></div>
                  <div><span>Students</span><strong>${count} enrolled</strong></div>
                  <div><span>Schedule</span><strong>${esc(cls.schedule)} · ${esc(cls.days || 'Sat–Wed')}</strong></div>
                  <div><span>Room</span><strong>${esc(cls.room || 'Halaqah')}</strong></div>
                </div>

                <div style="display:flex;gap:8px;padding-top:6px;">
                  <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-class-roster="${esc(cls.id)}">View Roster</button>
                  <button type="button" class="btn btn-primary btn-sm" data-class-att="${esc(cls.id)}">Attendance</button>
                  ${role === 'Admin' ? `
                    <button type="button" class="btn-icon" data-edit-class="${esc(cls.id)}" title="Edit class" aria-label="Edit class">${icon('edit', 14)}</button>
                    <button type="button" class="btn-icon danger" data-delete-class="${esc(cls.id)}" title="Delete class" aria-label="Delete class">${icon('trash', 14)}</button>
                  ` : ''}
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </section>
    ` : renderEmptyState({
      iconName: 'classes',
      title: 'No classes configured yet.',
      description: 'Create a Qur\'an class to organize teachers, students, and daily schedules.',
    })}
  `;

  container.querySelector('#add-class-btn')?.addEventListener('click', () => openClassModal(null, () => renderClassesPage(container)));
  container.querySelectorAll('[data-class-att]').forEach((btn) => {
    btn.addEventListener('click', () => navigate('attendance'));
  });
  container.querySelectorAll('[data-class-roster]').forEach((btn) => {
    btn.addEventListener('click', () => openClassRosterModal(btn.getAttribute('data-class-roster')));
  });
  container.querySelectorAll('[data-edit-class]').forEach((btn) => {
    btn.addEventListener('click', () => openClassModal(state.classes.find((c) => c.id === btn.getAttribute('data-edit-class')), () => renderClassesPage(container)));
  });
  container.querySelectorAll('[data-delete-class]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cls = state.classes.find((c) => c.id === btn.getAttribute('data-delete-class'));
      if (!cls) return;
      confirmDialog({
        title: 'Delete Class',
        message: `Delete ${cls.name}? Existing student assignments will remain but the class reference should be updated.`,
        onConfirm() {
          state.classes = state.classes.filter((c) => c.id !== cls.id);
          logActivity('student', 'Class deleted', `${cls.name} removed`);
          saveState();
          showToast('Class deleted');
          renderClassesPage(container);
        },
      });
    });
  });
}

function openClassRosterModal(classId) {
  const state = getState();
  const cls = state.classes.find((c) => c.id === classId);
  if (!cls) return;
  const students = state.students.filter((s) => s.classId === cls.id);
  const teacher = getTeacher(cls.teacherId);

  openModal({
    title: `${cls.name} · Class Roster`,
    size: 'modal-lg',
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:13px;color:var(--text-secondary);">
        Teacher: <strong style="color:var(--text-primary);">${esc(teacher ? teacher.name : 'Unassigned')}</strong> ·
        Level: <strong style="color:var(--text-primary);">${esc(cls.quranLevel)}</strong> ·
        Schedule: <strong style="color:var(--text-primary);">${esc(cls.schedule)}</strong>
      </p>
      ${students.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Student</th><th>Current Surah</th><th>Memorized</th><th>Revision</th><th>Action</th></tr></thead>
            <tbody>
              ${students.map((s) => `
                <tr>
                  <td><strong>${esc(s.name)}</strong> <span class="table-subtext">${esc(s.id)}</span></td>
                  <td>${esc(s.currentSurah)}</td>
                  <td>${s.memorizedPct}%</td>
                  <td>${badge(s.revisionStatus)}</td>
                  <td><button type="button" class="btn btn-secondary btn-sm" data-open-st="${esc(s.id)}">Profile</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({ iconName: 'students', title: 'No students in this class.', description: 'Assign students to this class from the Students page.' })}
    `,
    footerHtml: `<button type="button" class="btn btn-primary" data-close-modal>Close</button>`,
    onMount(dialog) {
      dialog.querySelectorAll('[data-open-st]').forEach((btn) => {
        btn.addEventListener('click', () => {
          closeModal();
          navigate(`students/${btn.getAttribute('data-open-st')}`);
        });
      });
    },
  });
}

function openClassModal(existing = null, onSaved = null) {
  const state = getState();
  const isEdit = Boolean(existing);
  openModal({
    title: isEdit ? `Edit Class · ${existing.id}` : 'Add New Class',
    bodyHtml: `
      <form id="class-form" class="form-grid" novalidate>
        <div class="form-field full">
          <label class="form-label" for="cf-name">Class Name *</label>
          <input class="form-control" id="cf-name" value="${esc(existing?.name || '')}" placeholder="e.g. Hifdh Level 3" required />
          <span class="form-error" id="cf-name-err"></span>
        </div>
        <div class="form-field">
          <label class="form-label" for="cf-teacher">Teacher</label>
          <select class="form-control" id="cf-teacher">
            ${state.teachers.map((t) => `<option value="${esc(t.id)}" ${existing?.teacherId === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="cf-level">Qur'an Level</label>
          <select class="form-control" id="cf-level">
            ${QURAN_LEVELS.map((lv) => `<option value="${esc(lv)}" ${existing?.quranLevel === lv ? 'selected' : ''}>${esc(lv)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="cf-schedule">Schedule Time</label>
          <input class="form-control" id="cf-schedule" value="${esc(existing?.schedule || '8:00 AM')}" />
        </div>
        <div class="form-field">
          <label class="form-label" for="cf-status">Status</label>
          <select class="form-control" id="cf-status">
            <option value="Active" ${existing?.status !== 'Scheduled' ? 'selected' : ''}>Active</option>
            <option value="Scheduled" ${existing?.status === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
          </select>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-class-btn">${isEdit ? 'Save Changes' : 'Create Class'}</button>
    `,
    onMount(dialog) {
      dialog.querySelector('#save-class-btn').addEventListener('click', () => {
        const nameEl = dialog.querySelector('#cf-name');
        const name = nameEl.value.trim();
        dialog.querySelector('#cf-name-err').textContent = '';
        nameEl.classList.remove('invalid');

        if (!name) {
          dialog.querySelector('#cf-name-err').textContent = 'Enter a class name.';
          nameEl.classList.add('invalid');
          nameEl.focus();
          return;
        }

        const values = {
          name,
          teacherId: dialog.querySelector('#cf-teacher').value,
          quranLevel: dialog.querySelector('#cf-level').value,
          schedule: dialog.querySelector('#cf-schedule').value.trim() || '8:00 AM',
          status: dialog.querySelector('#cf-status').value,
        };
        if (isEdit) {
          Object.assign(existing, values);
          logActivity('student', 'Class updated', `${name} details updated`);
        } else {
          const id = nextId('CLS', state.classes, 301);
          state.classes.push({
            id,
            ...values,
            days: 'Sat–Wed',
            room: `Halaqah ${state.classes.length + 1}`,
          });
          logActivity('student', 'Class created', `${name} added to schedule`);
        }
        saveState();
        closeModal();
        showToast(isEdit ? `${name} updated` : `${name} created`);
        if (onSaved) onSaved();
      });
    },
  });
}
