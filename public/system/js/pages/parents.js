// Parents Directory & Parent "My Children" View (Section 13)

import { icon } from '../icons.js';
import {
  getState, saveState, getRole, getActivePersona, getClass, getTeacher, nextId, initialsOf,
} from '../store.js';
import { esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState } from '../ui.js';
import { navigate } from '../router.js';

let parentSearch = '';

export function renderParentsPage(container) {
  const role = getRole();
  if (role === 'Parent') {
    return renderMyChildrenPage(container);
  }
  const state = getState();
  const visible = state.parents.filter((p) => {
    const kids = state.students.filter((s) => s.parentId === p.id).map((s) => s.name).join(' ');
    return `${p.name} ${p.phone} ${kids}`.toLowerCase().includes(parentSearch.toLowerCase());
  });

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">FAMILY DIRECTORY</p>
        <h1>Parents</h1>
        <p>Parent contacts, linked children, and communication visibility.</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-primary" id="add-parent-btn">${icon('plus', 15)} Add Parent</button>
      </div>
    </div>

    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <label class="input-search">
            ${icon('search', 15)}
            <input type="search" id="par-search" value="${esc(parentSearch)}" placeholder="Search parents or children..." />
          </label>
        </div>
      </div>

      ${visible.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Parent</th>
                <th>Contact</th>
                <th>Children</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${visible.map((p) => {
                const kids = state.students.filter((s) => s.parentId === p.id);
                return `
                  <tr>
                    <td>
                      <div class="entity-cell">
                        <span class="avatar-circle">${esc(initialsOf(p.name))}</span>
                        <div>
                          <button type="button" class="entity-link" data-view-parent="${esc(p.id)}">${esc(p.name)}</button>
                          <span class="table-subtext">${esc(p.relationship)}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong>${esc(p.phone)}</strong>
                      <span class="table-subtext">${esc(p.email)}</span>
                    </td>
                    <td>${kids.length ? kids.map((k) => esc(k.name)).join(', ') : 'No linked children'}</td>
                    <td>${badge(p.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button type="button" class="btn btn-secondary btn-sm" data-view-parent="${esc(p.id)}">View Profile</button>
                        <button type="button" class="btn-icon" data-edit-parent="${esc(p.id)}" title="Edit parent" aria-label="Edit parent">${icon('edit', 14)}</button>
                        <button type="button" class="btn-icon danger" data-delete-parent="${esc(p.id)}" title="Delete parent" aria-label="Delete parent">${icon('trash', 14)}</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({ iconName: 'parents', title: 'No parents found.', description: 'Adjust your search or add a parent account.' })}
    </article>
  `;

  container.querySelector('#par-search')?.addEventListener('input', (e) => {
    parentSearch = e.target.value;
    renderParentsPage(container);
    const el = container.querySelector('#par-search');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  });
  container.querySelector('#add-parent-btn').addEventListener('click', () => openParentModal(() => renderParentsPage(container)));
  container.querySelectorAll('[data-view-parent]').forEach((btn) => {
    btn.addEventListener('click', () => openParentProfileModal(btn.getAttribute('data-view-parent')));
  });
  container.querySelectorAll('[data-edit-parent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = state.parents.find((p) => p.id === btn.getAttribute('data-edit-parent'));
      if (parent) openParentModal(() => renderParentsPage(container), parent);
    });
  });
  container.querySelectorAll('[data-delete-parent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = state.parents.find((p) => p.id === btn.getAttribute('data-delete-parent'));
      if (!parent) return;
      confirmDialog({
        title: 'Delete Parent',
        message: `Remove ${parent.name}? Students linked to this parent will keep their parent reference.`,
        onConfirm() {
          state.parents = state.parents.filter((p) => p.id !== parent.id);
          saveState();
          showToast('Parent deleted');
          renderParentsPage(container);
        },
      });
    });
  });
}

function openParentProfileModal(parentId) {
  const state = getState();
  const p = state.parents.find((item) => item.id === parentId);
  if (!p) return;
  const kids = state.students.filter((s) => s.parentId === p.id);

  openModal({
    title: `Parent Profile · ${p.name}`,
    size: 'modal-lg',
    bodyHtml: `
      <div class="form-grid" style="margin-bottom:16px;padding:12px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--bg-subtle);">
        <div class="fact-item"><span>Contact</span><strong>${esc(p.phone)} · ${esc(p.email)}</strong></div>
        <div class="fact-item"><span>Address</span><strong>${esc(p.address || '-')}</strong></div>
      </div>
      <h3 style="margin:0 0 8px;font-size:13.5px;">Children (${kids.length})</h3>
      ${kids.length ? `
        <div class="list-stack" style="border:1px solid var(--border-subtle);border-radius:var(--radius-md);">
          ${kids.map((k) => `
            <div class="list-row">
              <div class="list-row-copy">
                <strong>${esc(k.name)} (${esc(k.id)})</strong>
                <small>Surah ${esc(k.currentSurah)} · Attendance: ${k.attendanceRate}% · Eval: ${esc(k.lastEvaluation)}</small>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-open-child="${esc(k.id)}">Student Profile</button>
            </div>
          `).join('')}
        </div>
      ` : '<p style="font-size:13px;color:var(--text-secondary);">No children linked yet.</p>'}
    `,
    footerHtml: `<button type="button" class="btn btn-primary" data-close-modal>Close</button>`,
    onMount(dialog) {
      dialog.querySelectorAll('[data-open-child]').forEach((btn) => {
        btn.addEventListener('click', () => {
          closeModal();
          navigate(`students/${btn.getAttribute('data-open-child')}`);
        });
      });
    },
  });
}

function openParentModal(onSaved, existing = null) {
  const state = getState();
  const isEdit = Boolean(existing);
  openModal({
    title: isEdit ? `Edit Parent · ${existing.id}` : 'Add Parent',
    bodyHtml: `
      <form id="parent-form" class="form-grid" novalidate>
        <div class="form-field full">
          <label class="form-label" for="pf-name">Parent Full Name *</label>
          <input class="form-control" id="pf-name" value="${esc(existing?.name || '')}" placeholder="e.g. Halima Warsame" required />
          <span class="form-error" id="pf-name-err"></span>
        </div>
        <div class="form-field">
          <label class="form-label" for="pf-phone">Phone *</label>
          <input class="form-control" id="pf-phone" value="${esc(existing?.phone || '+252 61 ')}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="pf-rel">Relationship</label>
          <select class="form-control" id="pf-rel">
            ${['Mother', 'Father', 'Guardian'].map((value) => `<option ${existing?.relationship === value ? 'selected' : ''}>${value}</option>`).join('')}
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="pf-email">Email</label>
          <input class="form-control" id="pf-email" type="email" value="${esc(existing?.email || '')}" placeholder="parent@example.so" />
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-parent-btn">${isEdit ? 'Save Changes' : 'Add Parent'}</button>
    `,
    onMount(dialog) {
      dialog.querySelector('#save-parent-btn').addEventListener('click', () => {
        const nameEl = dialog.querySelector('#pf-name');
        const name = nameEl.value.trim();
        dialog.querySelector('#pf-name-err').textContent = '';
        nameEl.classList.remove('invalid');
        if (!name) {
          dialog.querySelector('#pf-name-err').textContent = 'Enter parent name.';
          nameEl.classList.add('invalid');
          return;
        }
        const values = {
          name,
          phone: dialog.querySelector('#pf-phone').value.trim() || '+252 61 000 0000',
          email: dialog.querySelector('#pf-email').value.trim() || 'parent@iqrahub.so',
          relationship: dialog.querySelector('#pf-rel').value,
          address: existing?.address || 'Mogadishu',
          status: existing?.status || 'Active',
        };
        if (isEdit) Object.assign(existing, values);
        else {
          const id = nextId('PAR', state.parents, 501);
          state.parents.push({ id, ...values });
        }
        saveState();
        closeModal();
        showToast(isEdit ? `${name} updated` : `${name} added`);
        if (onSaved) onSaved();
      });
    },
  });
}

function renderMyChildrenPage(container) {
  const state = getState();
  const persona = getActivePersona();
  const parent = state.parents.find((p) => p.id === persona.parentId) || state.parents[0];
  const children = state.students.filter((s) => s.parentId === parent.id);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">FAMILY VIEW</p>
        <h1>My Children</h1>
        <p>${esc(parent.name)} · ${esc(parent.phone)}</p>
      </div>
    </div>

    <section class="dashboard-grid-even">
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
                <div class="quran-mini-stat"><span>Attendance</span><strong>${child.attendanceRate}%</strong></div>
                <div class="quran-mini-stat"><span>Evaluation</span><strong style="font-size:14px;">${esc(child.lastEvaluation)}</strong></div>
              </div>
              <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-secondary);">
                Current Lesson: <strong style="color:var(--text-primary);">${esc(child.currentLesson)}</strong>
              </p>
              <button type="button" class="btn btn-secondary btn-sm" data-child-profile="${esc(child.id)}">Open Full Progress Profile</button>
            </div>
          </article>
        `;
      }).join('')}
    </section>
  `;

  container.querySelectorAll('[data-child-profile]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(`children/${btn.getAttribute('data-child-profile')}`));
  });
}
