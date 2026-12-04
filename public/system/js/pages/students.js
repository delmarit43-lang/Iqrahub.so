// Students Directory & Student Profile Module (Sections 5 & 6)

import { icon } from '../icons.js';
import { QURAN_LEVELS } from '../data.js';
import {
  getState, saveState, getRole, getActivePersona, getClass, getTeacher, getParent,
  getStudent, initialsOf, nextId, logActivity,
} from '../store.js';
import {
  esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState, prepareProfilePhoto,
} from '../ui.js';
import { navigate } from '../router.js';

let listState = {
  search: '',
  classId: 'All',
  level: 'All',
  status: 'All',
  teacherId: 'All',
  page: 1,
  pageSize: 6,
};

export function renderStudentsPage(container) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const canEdit = role === 'Admin' || role === 'Teacher';

  // Teachers default to seeing their assigned classes/students
  const baseStudents = role === 'Teacher'
    ? state.students.filter((s) => s.teacherId === persona.teacherId)
    : state.students;
  const activeCount = baseStudents.filter((s) => s.status === 'Active').length;
  const revisionCount = baseStudents.filter((s) => s.revisionStatus === 'Needs Revision').length;

  const filtered = baseStudents.filter((s) => {
    const cls = getClass(s.classId);
    const matchesSearch = !listState.search ||
      `${s.name} ${s.id} ${cls ? cls.name : ''} ${s.currentSurah}`.toLowerCase().includes(listState.search.toLowerCase());
    const matchesClass = listState.classId === 'All' || s.classId === listState.classId;
    const matchesLevel = listState.level === 'All' || s.quranLevel === listState.level;
    const matchesStatus = listState.status === 'All' || s.status === listState.status || s.revisionStatus === listState.status;
    const matchesTeacher = listState.teacherId === 'All' || s.teacherId === listState.teacherId;
    return matchesSearch && matchesClass && matchesLevel && matchesStatus && matchesTeacher;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / listState.pageSize));
  if (listState.page > totalPages) listState.page = totalPages;
  const startIdx = (listState.page - 1) * listState.pageSize;
  const pageItems = filtered.slice(startIdx, startIdx + listState.pageSize);

  container.innerHTML = `
    <div class="page-header student-directory-hero">
      <div class="student-directory-heading">
        <span class="student-directory-mark" aria-hidden="true">${icon('students', 20)}</span>
        <div class="page-header-copy">
          <p class="student-directory-eyebrow">${role === 'Teacher' ? 'TEACHER ROSTER' : 'MADRASA DIRECTORY'}</p>
          <h1 id="student-directory-title">${role === 'Teacher' ? 'My Students' : 'Students'}</h1>
          <p>Manage students, classes, attendance, and Qur'an learning progress.</p>
        </div>
      </div>
      ${canEdit ? `
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="add-student-btn">${icon('plus', 15)} Add Student</button>
        </div>
      ` : ''}
    </div>

    <section class="student-directory-overview" aria-label="Student summary">
      <article class="student-directory-stat total">
        <span class="student-directory-stat-icon" aria-hidden="true">${icon('students', 17)}</span>
        <span class="student-directory-stat-copy"><small>TOTAL STUDENTS</small><strong>${baseStudents.length}</strong><span>In this roster</span></span>
      </article>
      <article class="student-directory-stat active">
        <span class="student-directory-stat-icon" aria-hidden="true">${icon('check', 17)}</span>
        <span class="student-directory-stat-copy"><small>ACTIVE STUDENTS</small><strong>${activeCount}</strong><span>Currently enrolled</span></span>
      </article>
      <article class="student-directory-stat revision">
        <span class="student-directory-stat-icon" aria-hidden="true">${icon('alert', 17)}</span>
        <span class="student-directory-stat-copy"><small>NEEDS REVISION</small><strong>${revisionCount}</strong><span>Follow-up recommended</span></span>
      </article>
    </section>

    <article class="card student-directory-card">
      <div class="student-directory-controls">
        <div class="student-directory-controls-heading">
          <div>
            <h2>Student records</h2>
            <p>Search the directory or narrow the list with filters.</p>
          </div>
          <span class="student-directory-result-count">${filtered.length} ${filtered.length === 1 ? 'student' : 'students'}</span>
        </div>
        <div class="toolbar student-directory-toolbar">
        <div class="toolbar-filters">
          <label class="input-search">
            ${icon('search', 15)}
            <input type="search" id="st-search" value="${esc(listState.search)}" placeholder="Search name or student ID..." />
          </label>
          <select class="select-filter" id="st-class" aria-label="Filter by class">
            <option value="All">All Classes</option>
            ${state.classes.map((c) => `<option value="${esc(c.id)}" ${listState.classId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
          <select class="select-filter" id="st-level" aria-label="Filter by Qur'an level">
            <option value="All">All Qur'an Levels</option>
            ${QURAN_LEVELS.map((lv) => `<option value="${esc(lv)}" ${listState.level === lv ? 'selected' : ''}>${esc(lv)}</option>`).join('')}
          </select>
          <select class="select-filter" id="st-status" aria-label="Filter by status">
            <option value="All">All Statuses</option>
            <option value="Active" ${listState.status === 'Active' ? 'selected' : ''}>Active</option>
            <option value="Inactive" ${listState.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
            <option value="Needs Revision" ${listState.status === 'Needs Revision' ? 'selected' : ''}>Needs Revision</option>
          </select>
          ${role === 'Admin' ? `
            <select class="select-filter" id="st-teacher" aria-label="Filter by teacher">
              <option value="All">All Teachers</option>
              ${state.teachers.map((t) => `<option value="${esc(t.id)}" ${listState.teacherId === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
            </select>
          ` : ''}
        </div>
        </div>
      </div>

      ${pageItems.length ? `
        <div class="table-scroll">
          <table class="data-table student-directory-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>ID</th>
                <th>Class</th>
                <th>Teacher</th>
                <th>Qur'an Progress</th>
                <th>Attendance</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${pageItems.map((s) => {
                const cls = getClass(s.classId);
                const teacher = getTeacher(s.teacherId);
                return `
                  <tr>
                    <td>
                      <div class="entity-cell student-directory-entity">
                        <span class="avatar-circle student-directory-avatar">${esc(initialsOf(s.name))}</span>
                        <div>
                          <button type="button" class="entity-link" data-view-student="${esc(s.id)}">${esc(s.name)}</button>
                          <span class="table-subtext">Juz ${s.currentJuz} · ${esc(s.currentSurah)}</span>
                        </div>
                      </div>
                    </td>
                    <td><strong>${esc(s.id)}</strong></td>
                    <td>${esc(cls ? cls.name : '-')}</td>
                    <td>${esc(teacher ? teacher.name : '-')}</td>
                    <td>
                      <div class="progress-inline">
                        <div class="progress-track">
                          <div class="progress-fill ${s.revisionStatus === 'Needs Revision' ? 'amber' : ''}" style="width:${s.memorizedPct}%"></div>
                        </div>
                        <span class="progress-value">${s.memorizedPct}%</span>
                      </div>
                    </td>
                    <td><strong style="color:${s.attendanceRate < 80 ? 'var(--error-text)' : 'var(--text-primary)'};">${s.attendanceRate}%</strong></td>
                    <td>${badge(s.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button type="button" class="btn btn-secondary btn-sm" data-view-student="${esc(s.id)}">Profile</button>
                        ${canEdit ? `
                          <button type="button" class="btn-icon" data-edit-student="${esc(s.id)}" title="Edit student" aria-label="Edit student">${icon('edit', 14)}</button>
                        ` : ''}
                        ${role === 'Admin' ? `
                          <button type="button" class="btn-icon danger" data-del-student="${esc(s.id)}" title="Delete student" aria-label="Delete student">${icon('trash', 14)}</button>
                        ` : ''}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div class="card-footer student-directory-footer">
          <span class="pagination-info">Showing ${startIdx + 1}–${startIdx + pageItems.length} of ${filtered.length} students</span>
          <div class="pagination">
            <button type="button" class="btn btn-secondary btn-sm" id="st-prev" ${listState.page <= 1 ? 'disabled' : ''}>Prev</button>
            <span class="pagination-info">Page ${listState.page} / ${totalPages}</span>
            <button type="button" class="btn btn-secondary btn-sm" id="st-next" ${listState.page >= totalPages ? 'disabled' : ''}>Next</button>
          </div>
        </div>
      ` : renderEmptyState({
        iconName: 'students',
        title: 'No students found.',
        description: 'Try adjusting your search query or clearing active filters.',
        actionHtml: '<button type="button" class="btn btn-secondary btn-sm" id="st-clear-filters">Clear Filters</button>',
      })}
    </article>
  `;

  // Filter events
  container.querySelector('#st-search')?.addEventListener('input', (e) => {
    listState.search = e.target.value;
    listState.page = 1;
    renderStudentsPage(container);
    const el = container.querySelector('#st-search');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  });
  container.querySelector('#st-class')?.addEventListener('change', (e) => { listState.classId = e.target.value; listState.page = 1; renderStudentsPage(container); });
  container.querySelector('#st-level')?.addEventListener('change', (e) => { listState.level = e.target.value; listState.page = 1; renderStudentsPage(container); });
  container.querySelector('#st-status')?.addEventListener('change', (e) => { listState.status = e.target.value; listState.page = 1; renderStudentsPage(container); });
  container.querySelector('#st-teacher')?.addEventListener('change', (e) => { listState.teacherId = e.target.value; listState.page = 1; renderStudentsPage(container); });
  container.querySelector('#st-clear-filters')?.addEventListener('click', () => {
    listState = { ...listState, search: '', classId: 'All', level: 'All', status: 'All', teacherId: 'All', page: 1 };
    renderStudentsPage(container);
  });

  // Pagination
  container.querySelector('#st-prev')?.addEventListener('click', () => { if (listState.page > 1) { listState.page -= 1; renderStudentsPage(container); } });
  container.querySelector('#st-next')?.addEventListener('click', () => { if (listState.page < totalPages) { listState.page += 1; renderStudentsPage(container); } });

  // Actions
  container.querySelector('#add-student-btn')?.addEventListener('click', () => openStudentModal(null, () => renderStudentsPage(container)));
  container.querySelectorAll('[data-view-student]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(`students/${btn.getAttribute('data-view-student')}`));
  });
  container.querySelectorAll('[data-edit-student]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = getStudent(btn.getAttribute('data-edit-student'));
      if (st) openStudentModal(st, () => renderStudentsPage(container));
    });
  });
  container.querySelectorAll('[data-del-student]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = getStudent(btn.getAttribute('data-del-student'));
      if (!st) return;
      confirmDialog({
        title: 'Remove Student',
        message: `Are you sure you want to remove ${st.name} (${st.id}) from the directory?`,
        onConfirm() {
          state.students = state.students.filter((item) => item.id !== st.id);
          logActivity('student', 'Student removed', `${st.name} (${st.id}) removed from roster`);
          saveState();
          showToast(`${st.name} removed`);
          renderStudentsPage(container);
        },
      });
    });
  });
}

export function openStudentModal(existing = null, onSaved = null) {
  const state = getState();
  const isEdit = Boolean(existing);
  const selectedQuranLevel = QURAN_LEVELS.includes(existing?.quranLevel) ? existing.quranLevel : QURAN_LEVELS[0];

  openModal({
    title: isEdit ? `Edit Student · ${existing.id}` : 'Add New Student',
    size: 'modal-lg student-record-modal',
    bodyHtml: `
      <form id="student-form" class="student-record-form" novalidate>
        <div class="student-record-intro">
          <div class="profile-photo-field">
            <img id="sf-photo-preview" class="profile-upload-preview" src="${esc(existing?.photo || '')}" alt="Student profile preview" ${existing?.photo ? '' : 'hidden'} />
            <span id="sf-photo-placeholder" class="profile-upload-preview profile-upload-initials" ${existing?.photo ? 'hidden' : ''}>${esc(existing ? initialsOf(existing.name) : 'ST')}</span>
            <div class="student-photo-copy">
              <label class="form-label" for="sf-photo">Profile photo</label>
              <p>Use a clear photo so teachers can recognize the student.</p>
              <input class="form-control" id="sf-photo" type="file" accept="image/*" />
              <button type="button" class="btn btn-ghost btn-sm" id="sf-photo-remove" ${existing?.photo ? '' : 'hidden'}>Remove photo</button>
            </div>
          </div>
          <div class="student-record-summary">
            <span class="student-record-kicker">${isEdit ? 'STUDENT RECORD' : 'NEW ENROLLMENT'}</span>
            <strong>${esc(existing?.name || 'Create a student profile')}</strong>
            <span>${isEdit ? `Student ID · ${esc(existing.id)}` : 'Add personal details and learning information.'}</span>
          </div>
          ${isEdit ? `<span class="student-record-status ${existing.status === 'Inactive' ? 'is-inactive' : ''}">${esc(existing.status || 'Active')}</span>` : ''}
        </div>
        <section class="student-form-section student-personal-section" aria-labelledby="sf-personal-heading">
          <div class="student-form-section-heading">
            <span>01</span>
            <div><h3 id="sf-personal-heading">Personal details</h3><p>Basic information for the student record.</p></div>
          </div>
          <div class="student-form-grid">
            <div class="form-field student-field-wide">
              <label class="form-label" for="sf-name">Full Name *</label>
              <input class="form-control" id="sf-name" value="${esc(existing?.name || '')}" placeholder="e.g. Abdullahi Hassan" required />
              <span class="form-error" id="sf-name-err"></span>
            </div>
            <div class="form-field">
              <label class="form-label" for="sf-age">Age *</label>
              <input class="form-control" id="sf-age" type="number" min="4" max="60" value="${esc(existing?.age ?? 11)}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="sf-gender">Gender</label>
              <select class="form-control" id="sf-gender">
                <option value="Male" ${existing?.gender === 'Male' ? 'selected' : ''}>Male</option>
                <option value="Female" ${existing?.gender === 'Female' ? 'selected' : ''}>Female</option>
              </select>
            </div>
          </div>
        </section>
        <section class="student-form-section student-placement-section" aria-labelledby="sf-placement-heading">
          <div class="student-form-section-heading">
            <span>02</span>
            <div><h3 id="sf-placement-heading">Madrasa placement</h3><p>Connect the student with their class and caregivers.</p></div>
          </div>
          <div class="student-form-grid">
            <div class="form-field">
              <label class="form-label" for="sf-class">Class</label>
              <select class="form-control" id="sf-class">
                ${state.classes.map((c) => `<option value="${esc(c.id)}" ${existing?.classId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label class="form-label" for="sf-teacher">Teacher</label>
              <select class="form-control" id="sf-teacher">
                ${state.teachers.map((t) => `<option value="${esc(t.id)}" ${existing?.teacherId === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field student-field-wide">
              <label class="form-label" for="sf-parent">Parent / Guardian</label>
              <select class="form-control" id="sf-parent">
                ${state.parents.map((p) => `<option value="${esc(p.id)}" ${existing?.parentId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
              </select>
            </div>
          </div>
        </section>
        <section class="student-form-section student-quran-section" aria-labelledby="sf-quran-heading">
          <div class="student-form-section-heading">
            <span>03</span>
            <div><h3 id="sf-quran-heading">Qur'an learning</h3><p>Keep the student's current learning progress up to date.</p></div>
          </div>
          <div class="student-form-grid">
            <div class="student-quran-level-card">
              <div class="student-quran-level-heading">
                <span class="student-quran-level-mark" aria-hidden="true">Q</span>
                <div>
                  <label class="form-label" for="sf-level">Qur'an Level</label>
                  <p id="sf-level-description">Choose the student's current learning stage.</p>
                </div>
              </div>
              <select class="form-control student-quran-level-select" id="sf-level" aria-describedby="sf-level-description">
                ${QURAN_LEVELS.map((lv) => `<option value="${esc(lv)}" ${selectedQuranLevel === lv ? 'selected' : ''}>${esc(lv)}</option>`).join('')}
              </select>
              <div class="student-quran-level-current">
                <span>Selected learning stage</span>
                <strong id="sf-level-current">${esc(selectedQuranLevel)}</strong>
              </div>
            </div>
            <div class="form-field">
              <label class="form-label" for="sf-surah">Current Surah</label>
              <input class="form-control" id="sf-surah" value="${esc(existing?.currentSurah || 'Al-Fatihah')}" />
            </div>
          </div>
        </section>
        <section class="student-form-section student-status-section student-enrollment-section" aria-labelledby="sf-status-heading">
          <div class="student-form-section-heading">
            <span>04</span>
            <div><h3 id="sf-status-heading">Enrollment status</h3><p>Choose whether this student is currently active.</p></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="sf-status">Status</label>
            <select class="form-control" id="sf-status">
              <option value="Active" ${existing?.status !== 'Inactive' ? 'selected' : ''}>Active</option>
              <option value="Inactive" ${existing?.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>
        </section>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-student-btn">${isEdit ? 'Save Changes' : 'Add Student'}</button>
    `,
    onMount(dialog) {
      let photo = existing?.photo || '';
      const photoInput = dialog.querySelector('#sf-photo');
      const photoPreview = dialog.querySelector('#sf-photo-preview');
      const photoPlaceholder = dialog.querySelector('#sf-photo-placeholder');
      const removePhotoButton = dialog.querySelector('#sf-photo-remove');
      const levelInput = dialog.querySelector('#sf-level');
      const levelCurrent = dialog.querySelector('#sf-level-current');
      const saveButton = dialog.querySelector('#save-student-btn');
      levelInput.addEventListener('change', () => {
        levelCurrent.textContent = levelInput.value;
      });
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
        const nameEl = dialog.querySelector('#sf-name');
        const name = nameEl.value.trim();
        const age = Number(dialog.querySelector('#sf-age').value) || 10;
        const gender = dialog.querySelector('#sf-gender').value;
        const classId = dialog.querySelector('#sf-class').value;
        const teacherId = dialog.querySelector('#sf-teacher').value;
        const parentId = dialog.querySelector('#sf-parent').value;
        const quranLevel = dialog.querySelector('#sf-level').value;
        const currentSurah = dialog.querySelector('#sf-surah').value.trim() || 'Al-Fatihah';
        const status = dialog.querySelector('#sf-status').value;

        dialog.querySelector('#sf-name-err').textContent = '';
        nameEl.classList.remove('invalid');
        if (!name || name.length < 2) {
          dialog.querySelector('#sf-name-err').textContent = 'Please enter the student full name.';
          nameEl.classList.add('invalid');
          nameEl.focus();
          return;
        }

        if (isEdit) {
          Object.assign(existing, {
            name, age, gender, classId, teacherId, parentId, quranLevel, currentSurah, status, photo,
          });
          logActivity('student', 'Student updated', `${name} (${existing.id}) record updated`);
          showToast(`${name} updated`);
        } else {
          const newId = nextId('IQH', state.students, 1001);
          const today = new Date().toISOString().slice(0, 10);
          state.students.unshift({
            id: newId,
            name,
            age,
            gender,
            classId,
            teacherId,
            parentId,
            quranLevel,
            currentJuz: 30,
            currentSurah,
            memorizedPct: 10,
            currentLesson: `${currentSurah}, Ayah 1–7`,
            revisionStatus: 'On Track',
            lastEvaluation: 'Good',
            attendanceRate: 100,
            enrollmentDate: today,
            status,
            photo,
          });
          logActivity('student', 'Student added', `${name} enrolled (${newId})`);
          showToast(`${name} enrolled (${newId})`);
        }
        saveState();
        closeModal();
        if (onSaved) onSaved();
      });
    },
  });
}

export function renderStudentProfilePage(container, studentId) {
  const state = getState();
  const role = getRole();
  const student = getStudent(studentId) || state.students[0];
  if (!student) {
    container.innerHTML = renderEmptyState({ iconName: 'students', title: 'No student profile found.', description: 'Return to directory.' });
    return;
  }

  const cls = getClass(student.classId);
  const teacher = getTeacher(student.teacherId);
  const parent = getParent(student.parentId);
  const lessons = state.quranLessons.filter((l) => l.studentId === student.id);
  const evaluations = state.evaluations.filter((e) => e.studentId === student.id);
  const latestEval = evaluations[0] || null;
  const canEdit = role === 'Admin' || role === 'Teacher';
  const recentActivities = (state.activities || [])
    .filter((activity) => String(activity.detail || '').toLowerCase().includes(student.name.toLowerCase()) || String(activity.detail || '').includes(student.id))
    .slice(0, 5);

  // Extract recent attendance entries for this student across dates
  const recentAttendance = [];
  Object.entries(state.attendance || {}).forEach(([key, map]) => {
    const [date] = key.split('|');
    if (map && map[student.id]) {
      recentAttendance.push({ date, ...map[student.id] });
    }
  });
  recentAttendance.sort((a, b) => b.date.localeCompare(a.date));

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">STUDENT PROFILE · ${esc(student.id)}</p>
        <h1>${esc(student.name)}</h1>
        <p>${esc(cls ? cls.name : '')} · ${esc(teacher ? teacher.name : '')}</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-secondary" id="sp-back">Back</button>
        ${canEdit ? `
          <button type="button" class="btn btn-secondary" id="sp-edit">${icon('edit', 14)} Edit Info</button>
          <button type="button" class="btn btn-primary" id="sp-lesson">${icon('plus', 14)} Record Qur'an Lesson</button>
        ` : ''}
      </div>
    </div>

    <!-- Student Information Banner (Section 6) -->
    <article class="card profile-banner">
      <div class="profile-identity">
        ${student.photo
          ? `<img class="profile-avatar-lg profile-avatar-photo" src="${esc(student.photo)}" alt="${esc(student.name)}" />`
          : `<span class="profile-avatar-lg">${esc(initialsOf(student.name))}</span>`}
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:17px;">${esc(student.name)}</strong>
            ${badge(student.status)}
            ${badge(student.revisionStatus)}
          </div>
          <p style="margin:3px 0 0;font-size:12.5px;color:var(--text-secondary);">ID: ${esc(student.id)} · Level: ${esc(student.quranLevel)}</p>
        </div>
      </div>

      <div class="profile-facts-grid">
        <div class="fact-item"><span>Age &amp; Gender</span><strong>${student.age} yrs · ${esc(student.gender)}</strong></div>
        <div class="fact-item"><span>Class &amp; Teacher</span><strong>${esc(cls ? cls.name : '-')} · ${esc(teacher ? teacher.name : '-')}</strong></div>
        <div class="fact-item"><span>Parent / Guardian</span><strong>${esc(parent ? parent.name : '-')} (${esc(parent ? parent.phone : '')})</strong></div>
        <div class="fact-item"><span>Enrollment Date</span><strong>${esc(student.enrollmentDate)}</strong></div>
      </div>
    </article>

    <div class="profile-columns" style="margin-bottom:18px;">
      <article class="card">
        <div class="card-header"><div><h2>Parent &amp; Contact</h2><p>Guardian information</p></div></div>
        <div class="card-body">
          <div class="form-grid">
            <div class="fact-item"><span>Parent / Guardian</span><strong>${esc(parent ? parent.name : '-')}</strong></div>
            <div class="fact-item"><span>Relationship</span><strong>${esc(parent ? parent.relationship : '-')}</strong></div>
            <div class="fact-item"><span>Phone</span><strong>${esc(parent ? parent.phone : '-')}</strong></div>
            <div class="fact-item"><span>Email</span><strong>${esc(parent ? parent.email : '-')}</strong></div>
          </div>
        </div>
      </article>
      <article class="card">
        <div class="card-header"><div><h2>Recent Activities</h2><p>Latest student updates</p></div></div>
        ${recentActivities.length ? `
          <div class="list-stack">
            ${recentActivities.map((activity) => `
              <div class="list-row">
                <div class="list-row-copy"><strong>${esc(activity.title)}</strong><small>${esc(activity.detail)}</small></div>
                <span class="list-row-time">${esc(activity.time)}</span>
              </div>
            `).join('')}
          </div>
        ` : renderEmptyState({ iconName: 'evaluations', title: 'No recent activity.', description: 'New lesson and evaluation updates will appear here.' })}
      </article>
    </div>

    <div class="profile-columns" style="margin-bottom:18px;">
      <!-- Qur'an Progress -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Qur'an Progress</h2>
            <p>Current memorization &amp; revision standing</p>
          </div>
          ${badge(student.revisionStatus)}
        </div>
        <div class="card-body">
          <div class="quran-kpi-rows">
            <div class="quran-mini-stat"><span>Current Juz</span><strong>Juz ${student.currentJuz}</strong></div>
            <div class="quran-mini-stat"><span>Current Surah</span><strong style="font-size:15px;">${esc(student.currentSurah)}</strong></div>
            <div class="quran-mini-stat"><span>Memorized</span><strong>${student.memorizedPct}%</strong></div>
          </div>
          <div style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
              <span style="color:var(--text-secondary);">Overall Completion Progress</span>
              <strong>${student.memorizedPct}%</strong>
            </div>
            <div class="progress-track" style="height:8px;">
              <div class="progress-fill" style="width:${student.memorizedPct}%"></div>
            </div>
          </div>
          <div class="form-grid" style="gap:10px;padding-top:10px;border-top:1px solid var(--border-subtle);">
            <div class="fact-item"><span>Current Lesson</span><strong>${esc(student.currentLesson)}</strong></div>
            <div class="fact-item"><span>Last Evaluation</span><strong>${esc(student.lastEvaluation)}</strong></div>
          </div>
        </div>
      </article>

      <!-- Latest Evaluation -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Latest Evaluation</h2>
            <p>${latestEval ? `Recorded on ${esc(latestEval.date)}` : 'Most recent assessment'}</p>
          </div>
          ${badge(student.lastEvaluation)}
        </div>
        <div class="card-body">
          ${latestEval ? `
            <div class="form-grid" style="gap:10px;margin-bottom:14px;">
              <div class="att-stat-box"><span>Memorization</span>${badge(latestEval.memorization)}</div>
              <div class="att-stat-box"><span>Revision</span>${badge(latestEval.revision)}</div>
              <div class="att-stat-box"><span>Tajweed</span>${badge(latestEval.tajweed)}</div>
              <div class="att-stat-box"><span>Recitation</span>${badge(latestEval.recitation)}</div>
            </div>
            <div style="padding:10px 12px;border-radius:var(--radius-md);background:var(--bg-subtle);font-size:12.5px;color:var(--text-primary);">
              <strong style="display:block;font-size:11px;color:var(--text-secondary);margin-bottom:3px;">TEACHER NOTES</strong>
              “${esc(latestEval.notes)}”
            </div>
          ` : renderEmptyState({ iconName: 'evaluations', title: 'No evaluations yet', description: 'Submit an evaluation after the next lesson.' })}
        </div>
      </article>
    </div>

    <div class="profile-columns">
      <!-- Learning History -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Learning History</h2>
            <p>Recent Qur'an lessons (${lessons.length})</p>
          </div>
        </div>
        ${lessons.length ? `
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Surah &amp; Ayah</th>
                  <th>Type</th>
                  <th>Evaluation</th>
                </tr>
              </thead>
              <tbody>
                ${lessons.map((l) => `
                  <tr>
                    <td>${esc(l.date)}</td>
                    <td><strong>${esc(l.surah)}</strong> (${l.fromAyah}–${l.toAyah})</td>
                    <td>${esc(l.lessonType)}</td>
                    <td>${badge(l.evaluation)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : renderEmptyState({ iconName: 'quran', title: 'No Qur\'an lessons recorded yet.', description: 'Lessons logged for this student appear here.' })}
      </article>

      <!-- Recent Attendance -->
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Recent Attendance</h2>
            <p>Overall attendance rate: <strong>${student.attendanceRate}%</strong></p>
          </div>
        </div>
        ${recentAttendance.length ? `
          <div class="list-stack">
            ${recentAttendance.map((att) => `
              <div class="list-row">
                <div class="list-row-copy">
                  <strong>${esc(att.date)}</strong>
                  <small>${esc(att.note || 'Class roll call')}</small>
                </div>
                ${badge(att.status)}
              </div>
            `).join('')}
          </div>
        ` : renderEmptyState({ iconName: 'attendance', title: 'No attendance records yet.', description: 'Marked attendance will appear here.' })}
      </article>
    </div>
  `;

  container.querySelector('#sp-back').addEventListener('click', () => {
    navigate(role === 'Parent' ? 'children' : 'students');
  });
  container.querySelector('#sp-edit')?.addEventListener('click', () => {
    openStudentModal(student, () => renderStudentProfilePage(container, student.id));
  });
  container.querySelector('#sp-lesson')?.addEventListener('click', () => {
    navigate('quran');
  });
}
