// Teachers Directory & Teacher Profile View (Section 8)

import { icon } from '../icons.js';
import { getState, saveState, nextId, logActivity, initialsOf } from '../store.js';
import { esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState, prepareProfilePhoto } from '../ui.js';

let teacherSearch = '';

export function renderTeachersPage(container) {
  const state = getState();
  const teacherIds = new Set(state.teachers.map((teacher) => teacher.id));
  const visible = state.teachers.filter((t) =>
    `${t.name} ${t.id} ${t.specialization} ${t.phone}`.toLowerCase().includes(teacherSearch.toLowerCase()),
  );
  const activeTeachers = state.teachers.filter((teacher) => teacher.status === 'Active').length;
  const classCount = state.classes.filter((cls) => teacherIds.has(cls.teacherId)).length;
  const studentCount = state.students.filter((student) => teacherIds.has(student.teacherId)).length;

  container.innerHTML = `
    <div class="teacher-directory">
      <section class="teacher-directory-hero">
        <div class="teacher-directory-heading">
          <span class="teacher-directory-mark">${icon('teachers', 21)}</span>
          <div class="page-header-copy">
            <p class="teacher-directory-eyebrow">TEACHING STAFF <span>·</span> PEOPLE DIRECTORY</p>
            <h1>Teachers</h1>
            <p>Manage Qur'an teachers, their classes, and their student groups.</p>
          </div>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="add-teacher-btn">${icon('plus', 15)} Add Teacher</button>
        </div>
      </section>

      <section class="teacher-directory-overview" aria-label="Teaching staff summary">
        <article class="teacher-directory-stat">
          <span class="teacher-directory-stat-icon">${icon('teachers', 18)}</span>
          <div class="teacher-directory-stat-copy">
            <small>TOTAL TEACHERS</small>
            <strong>${state.teachers.length}</strong>
            <span>In the staff directory</span>
          </div>
        </article>
        <article class="teacher-directory-stat active">
          <span class="teacher-directory-stat-icon">${icon('check', 17)}</span>
          <div class="teacher-directory-stat-copy">
            <small>ACTIVE TEACHERS</small>
            <strong>${activeTeachers}</strong>
            <span>Available for teaching</span>
          </div>
        </article>
        <article class="teacher-directory-stat classes">
          <span class="teacher-directory-stat-icon">${icon('classes', 18)}</span>
          <div class="teacher-directory-stat-copy">
            <small>ASSIGNED CLASSES</small>
            <strong>${classCount}</strong>
            <span>Across the madrasa</span>
          </div>
        </article>
        <article class="teacher-directory-stat students">
          <span class="teacher-directory-stat-icon">${icon('students', 18)}</span>
          <div class="teacher-directory-stat-copy">
            <small>STUDENTS SUPPORTED</small>
            <strong>${studentCount}</strong>
            <span>Assigned to teachers</span>
          </div>
        </article>
      </section>

      <article class="card teacher-directory-card">
        <div class="teacher-directory-controls">
          <div class="teacher-directory-controls-heading">
            <div>
              <h2>Teacher directory</h2>
              <p>Search staff by name, ID, specialization, or phone.</p>
            </div>
            <span class="teacher-directory-result-count">${visible.length} ${visible.length === 1 ? 'teacher' : 'teachers'}</span>
          </div>
          <div class="toolbar teacher-directory-toolbar">
            <div class="toolbar-filters">
              <label class="input-search">
                ${icon('search', 15)}
                <input type="search" id="tch-search" value="${esc(teacherSearch)}" placeholder="Search teachers or specialization..." />
              </label>
            </div>
          </div>
        </div>

        ${visible.length ? `
          <div class="table-scroll">
            <table class="data-table teacher-directory-table">
              <thead>
                <tr>
                  <th>Teacher</th>
                  <th>ID</th>
                  <th>Specialization</th>
                  <th>Classes</th>
                  <th>Students</th>
                  <th>Contact</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${visible.map((t) => {
                  const clsCount = state.classes.filter((c) => c.teacherId === t.id).length;
                  const stCount = state.students.filter((s) => s.teacherId === t.id).length;
                  return `
                    <tr>
                      <td>
                        <div class="entity-cell teacher-directory-entity">
                          <span class="avatar-circle">${esc(initialsOf(t.name))}</span>
                          <div>
                            <button type="button" class="entity-link" data-view-teacher="${esc(t.id)}">${esc(t.name)}</button>
                            <span class="table-subtext">${esc(t.email)}</span>
                          </div>
                        </div>
                      </td>
                      <td><strong>${esc(t.id)}</strong></td>
                      <td>${esc(t.specialization)}</td>
                      <td><span class="teacher-directory-count">${clsCount}</span></td>
                      <td><span class="teacher-directory-count">${stCount}</span></td>
                      <td>${esc(t.phone)}</td>
                      <td>${badge(t.status)}</td>
                      <td>
                        <div class="row-actions">
                          <button type="button" class="btn btn-secondary btn-sm" data-view-teacher="${esc(t.id)}">Profile</button>
                          <button type="button" class="btn-icon" data-edit-teacher="${esc(t.id)}" title="Edit teacher" aria-label="Edit teacher">${icon('edit', 14)}</button>
                          <button type="button" class="btn-icon danger" data-del-teacher="${esc(t.id)}" title="Remove teacher" aria-label="Remove teacher">${icon('trash', 14)}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : renderEmptyState({
          iconName: 'teachers',
          title: 'No teachers found.',
          description: 'Try clearing your search or add a new teacher.',
          actionHtml: '<button type="button" class="btn btn-secondary btn-sm" id="tch-clear">Clear Search</button>',
        })}
      </article>
    </div>
  `;

  container.querySelector('#tch-search')?.addEventListener('input', (e) => {
    teacherSearch = e.target.value;
    renderTeachersPage(container);
    const el = container.querySelector('#tch-search');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  });
  container.querySelector('#tch-clear')?.addEventListener('click', () => {
    teacherSearch = '';
    renderTeachersPage(container);
  });

  container.querySelector('#add-teacher-btn').addEventListener('click', () => openTeacherModal(null, () => renderTeachersPage(container)));
  container.querySelectorAll('[data-view-teacher]').forEach((btn) => {
    btn.addEventListener('click', () => openTeacherProfileModal(btn.getAttribute('data-view-teacher')));
  });
  container.querySelectorAll('[data-edit-teacher]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = state.teachers.find((item) => item.id === btn.getAttribute('data-edit-teacher'));
      if (t) openTeacherModal(t, () => renderTeachersPage(container));
    });
  });
  container.querySelectorAll('[data-del-teacher]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = state.teachers.find((item) => item.id === btn.getAttribute('data-del-teacher'));
      if (!t) return;
      confirmDialog({
        title: 'Remove Teacher',
        message: `Remove ${t.name} (${t.id}) from the staff directory?`,
        onConfirm() {
          state.teachers = state.teachers.filter((item) => item.id !== t.id);
          saveState();
          showToast(`${t.name} removed`);
          renderTeachersPage(container);
        },
      });
    });
  });
}

function openTeacherProfileModal(teacherId) {
  const state = getState();
  const t = state.teachers.find((item) => item.id === teacherId);
  if (!t) return;

  const classes = state.classes.filter((c) => c.teacherId === t.id);
  const students = state.students.filter((s) => s.teacherId === t.id);
  const lessons = state.quranLessons.filter((l) => l.teacherId === t.id);
  const evals = state.evaluations.filter((e) => e.teacherId === t.id);
  const avgAttendance = students.length
    ? Math.round(students.reduce((acc, s) => acc + s.attendanceRate, 0) / students.length)
    : 0;

  openModal({
    title: `Teacher Profile · ${t.name}`,
    size: 'modal-lg',
    bodyHtml: `
      <div class="profile-banner" style="margin-bottom:16px;">
        <div class="profile-identity">
          ${t.photo
            ? `<img class="profile-avatar-lg profile-avatar-photo" src="${esc(t.photo)}" alt="${esc(t.name)}" />`
            : `<span class="profile-avatar-lg">${esc(initialsOf(t.name))}</span>`}
          <div>
            <strong style="font-size:17px;">${esc(t.name)}</strong>
            <p style="margin:3px 0 0;font-size:12.5px;color:var(--text-secondary);">Staff ID: ${esc(t.id)} · ${esc(t.specialization)}</p>
            ${badge(t.status)}
          </div>
        </div>
        <div class="profile-facts-grid">
          <div class="fact-item"><span>Role</span><strong>${esc(t.specialization)}</strong></div>
          <div class="fact-item"><span>Phone</span><strong>${esc(t.phone)}</strong></div>
          <div class="fact-item"><span>Email</span><strong>${esc(t.email)}</strong></div>
          <div class="fact-item"><span>Attendance</span><strong>${avgAttendance}% student attendance</strong></div>
        </div>
      </div>
      <div class="quran-kpi-rows" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:16px;">
        <div class="quran-mini-stat"><span>Classes</span><strong>${classes.length}</strong></div>
        <div class="quran-mini-stat"><span>Students</span><strong>${students.length}</strong></div>
        <div class="quran-mini-stat"><span>Avg Attendance</span><strong>${avgAttendance}%</strong></div>
        <div class="quran-mini-stat"><span>Lessons / Evals</span><strong>${lessons.length} / ${evals.length}</strong></div>
      </div>
      <div class="form-grid" style="margin-bottom:16px;padding:12px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--bg-subtle);">
        <div class="fact-item"><span>Specialization</span><strong>${esc(t.specialization)}</strong></div>
        <div class="fact-item"><span>Contact</span><strong>${esc(t.phone)} · ${esc(t.email)}</strong></div>
      </div>
      <h3 style="margin:0 0 8px;font-size:13.5px;">Assigned Classes</h3>
      <div class="list-stack" style="border:1px solid var(--border-subtle);border-radius:var(--radius-md);">
        ${classes.length ? classes.map((c) => `
          <div class="list-row">
            <div class="list-row-copy">
              <strong>${esc(c.name)}</strong>
              <small>${esc(c.quranLevel)} · ${esc(c.schedule)} (${esc(c.room)})</small>
            </div>
            <h3 style="margin:14px 0 8px;font-size:13.5px;">Recent Teaching Activities</h3>
            <div class="list-stack" style="border:1px solid var(--border-subtle);border-radius:var(--radius-md);">
              ${lessons.length ? lessons.slice(0, 4).map((l) => `
                <div class="list-row">
                  <div class="list-row-copy"><strong>${esc(l.surah)} · ${esc(l.lessonType)}</strong><small>${esc(l.date)} · ${esc(getState().students.find((s) => s.id === l.studentId)?.name || l.studentId)}</small></div>
                  ${badge(l.evaluation)}
                </div>
              `).join('') : '<div style="padding:14px;font-size:12.5px;color:var(--text-secondary);">No recent lessons recorded.</div>'}
            </div>
            ${badge(c.status)}
          </div>
        `).join('') : '<div style="padding:14px;font-size:12.5px;color:var(--text-secondary);">No classes assigned yet.</div>'}
      </div>
    `,
    footerHtml: `<button type="button" class="btn btn-primary" data-close-modal>Close</button>`,
  });
}

function openTeacherModal(existing = null, onSaved = null) {
  const state = getState();
  const isEdit = Boolean(existing);

  openModal({
    title: isEdit ? `Edit Teacher · ${existing.id}` : 'Add New Teacher',
    size: 'modal-lg teacher-record-modal',
    bodyHtml: `
      <form id="teacher-form" class="teacher-record-form" novalidate>
        <div class="teacher-record-intro">
          <div class="profile-photo-field">
            <img id="tf-photo-preview" class="profile-upload-preview" src="${esc(existing?.photo || '')}" alt="Staff profile preview" ${existing?.photo ? '' : 'hidden'} />
            <span id="tf-photo-placeholder" class="profile-upload-preview profile-upload-initials" ${existing?.photo ? 'hidden' : ''}>${esc(existing ? initialsOf(existing.name) : 'ST')}</span>
            <div class="teacher-photo-copy">
              <label class="form-label" for="tf-photo">Staff photo</label>
              <p>Add a clear photo to help identify this teacher.</p>
              <input class="form-control" id="tf-photo" type="file" accept="image/*" />
              <button type="button" class="btn btn-ghost btn-sm" id="tf-photo-remove" ${existing?.photo ? '' : 'hidden'}>Remove photo</button>
            </div>
          </div>
          <div class="teacher-record-summary">
            <span class="teacher-record-kicker">${isEdit ? 'TEACHER PROFILE' : 'NEW STAFF PROFILE'}</span>
            <strong>${esc(existing?.name || 'Add a teacher')}</strong>
            <span>${isEdit ? `Staff ID · ${esc(existing.id)}` : 'Enter contact details and teaching information.'}</span>
          </div>
          ${isEdit ? `<span class="teacher-record-status ${existing.status === 'Inactive' ? 'is-inactive' : ''}">${esc(existing.status || 'Active')}</span>` : ''}
        </div>
        <section class="teacher-form-section" aria-labelledby="tf-contact-heading">
          <div class="teacher-form-section-heading">
            <span>01</span>
            <div><h3 id="tf-contact-heading">Personal & contact</h3><p>Provide the teacher's name and preferred contact details.</p></div>
          </div>
          <div class="teacher-form-grid">
            <div class="form-field teacher-field-wide">
              <label class="form-label" for="tf-name">Teacher Name *</label>
              <input class="form-control" id="tf-name" value="${esc(existing?.name || '')}" placeholder="e.g. Ustadh Ibrahim Omar" required />
              <span class="form-error" id="tf-name-err"></span>
            </div>
            <div class="form-field">
              <label class="form-label" for="tf-email">Email</label>
              <input class="form-control" id="tf-email" type="email" value="${esc(existing?.email || '')}" placeholder="teacher@iqrahub.so" />
            </div>
            <div class="form-field">
              <label class="form-label" for="tf-phone">Phone</label>
              <input class="form-control" id="tf-phone" value="${esc(existing?.phone || '+252 61 ')}" />
            </div>
          </div>
        </section>
        <section class="teacher-form-section teacher-teaching-section" aria-labelledby="tf-teaching-heading">
          <div class="teacher-form-section-heading">
            <span>02</span>
            <div><h3 id="tf-teaching-heading">Teaching profile</h3><p>Set the teacher's area of focus and staff availability.</p></div>
          </div>
          <div class="teacher-form-grid">
            <div class="form-field">
              <label class="form-label" for="tf-spec">Specialization</label>
              <input class="form-control" id="tf-spec" value="${esc(existing?.specialization || 'Qur\'an Memorization')}" />
            </div>
            <div class="form-field">
              <label class="form-label" for="tf-status">Status</label>
              <select class="form-control" id="tf-status">
                <option value="Active" ${existing?.status !== 'Inactive' ? 'selected' : ''}>Active</option>
                <option value="Inactive" ${existing?.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
              </select>
            </div>
          </div>
        </section>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-teacher-btn">${isEdit ? 'Save Changes' : 'Add Teacher'}</button>
    `,
    onMount(dialog) {
      let photo = existing?.photo || '';
      const photoInput = dialog.querySelector('#tf-photo');
      const photoPreview = dialog.querySelector('#tf-photo-preview');
      const photoPlaceholder = dialog.querySelector('#tf-photo-placeholder');
      const removePhotoButton = dialog.querySelector('#tf-photo-remove');
      const saveButton = dialog.querySelector('#save-teacher-btn');
      photoInput.addEventListener('change', async () => {
        const [file] = photoInput.files || [];
        if (!file) return;
        saveButton.disabled = true;
        try {
          photo = await prepareProfilePhoto(file);
          photoPreview.src = photo;
          photoPreview.hidden = false;
          photoPlaceholder.hidden = true;
          removePhotoButton.hidden = false;
        } catch (error) {
          showToast(error.message, 'error');
          photoInput.value = '';
        } finally {
          saveButton.disabled = false;
        }
      });
      removePhotoButton.addEventListener('click', () => {
        photo = '';
        photoInput.value = '';
        photoPreview.removeAttribute('src');
        photoPreview.hidden = true;
        photoPlaceholder.hidden = false;
        removePhotoButton.hidden = true;
      });
      saveButton.addEventListener('click', () => {
        const nameEl = dialog.querySelector('#tf-name');
        const name = nameEl.value.trim();
        dialog.querySelector('#tf-name-err').textContent = '';
        nameEl.classList.remove('invalid');

        if (!name || name.length < 2) {
          dialog.querySelector('#tf-name-err').textContent = 'Enter teacher name.';
          nameEl.classList.add('invalid');
          nameEl.focus();
          return;
        }

        const payload = {
          name,
          email: dialog.querySelector('#tf-email').value.trim() || 'staff@iqrahub.so',
          phone: dialog.querySelector('#tf-phone').value.trim() || '+252 61 000 0000',
          specialization: dialog.querySelector('#tf-spec').value.trim() || 'Qur\'an Memorization',
          status: dialog.querySelector('#tf-status').value,
          photo,
        };

        if (isEdit) {
          Object.assign(existing, payload);
          showToast(`${name} updated`);
        } else {
          const id = nextId('TCH', state.teachers, 201);
          state.teachers.push({ id, ...payload });
          logActivity('student', 'Teacher added', `${name} (${id}) joined faculty`);
          showToast(`${name} added (${id})`);
        }
        saveState();
        closeModal();
        if (onSaved) onSaved();
      });
    },
  });
}
