// Announcements Module (Section 16)

import { icon } from '../icons.js';
import { getState, saveState, getRole, nextId } from '../store.js';
import { esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState } from '../ui.js';

let audienceTab = 'All';

export function renderAnnouncementsPage(container) {
  const state = getState();
  const role = getRole();
  const canManage = role === 'Admin' || role === 'Teacher';

  // Role visibility filter for Parents / Students
  let baseList = state.announcements;
  if (role === 'Parent') {
    baseList = baseList.filter((a) => a.status === 'Published' && (a.audience === 'All' || a.audience === 'Parents'));
  } else if (role === 'Student') {
    baseList = baseList.filter((a) => a.status === 'Published' && (a.audience === 'All' || a.audience === 'Students'));
  }

  const visible = audienceTab === 'All'
    ? baseList
    : baseList.filter((a) => a.audience === audienceTab);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">COMMUNICATION</p>
        <h1>Announcements</h1>
        <p>Clear madrasa notices for teachers, parents, and students.</p>
      </div>
      ${canManage ? `
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="new-ann-btn">${icon('plus', 15)} New Announcement</button>
        </div>
      ` : ''}
    </div>

    ${canManage ? `
      <div class="tabs" role="tablist">
        ${['All', 'Teachers', 'Parents', 'Students'].map((aud) => `
          <button type="button" class="tab-btn ${audienceTab === aud ? 'active' : ''}" data-ann-aud="${aud}">${aud}</button>
        `).join('')}
      </div>
    ` : ''}

    ${visible.length ? `
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${visible.map((ann) => `
          <article class="card">
            <div class="card-body">
              <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:8px;">
                <div>
                  <h3 style="margin:0;font-size:15.5px;font-weight:700;">${esc(ann.title)}</h3>
                  <span style="font-size:12px;color:var(--text-secondary);">Audience: <strong>${esc(ann.audience)}</strong> · ${esc(ann.date)}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  ${badge(ann.status)}
                  ${canManage ? `
                    <button type="button" class="btn-icon" data-edit-ann="${esc(ann.id)}" title="Edit announcement" aria-label="Edit announcement">${icon('edit', 14)}</button>
                    <button type="button" class="btn-icon danger" data-del-ann="${esc(ann.id)}" title="Delete announcement" aria-label="Delete announcement">${icon('trash', 14)}</button>
                  ` : ''}
                </div>
              </div>
              <p style="margin:0;font-size:13.5px;color:var(--text-primary);line-height:1.55;">${esc(ann.message)}</p>
            </div>
          </article>
        `).join('')}
      </div>
    ` : renderEmptyState({ iconName: 'announcements', title: 'No announcements posted.', description: 'Published madrasa updates appear here.' })}
  `;

  container.querySelectorAll('[data-ann-aud]').forEach((btn) => {
    btn.addEventListener('click', () => {
      audienceTab = btn.getAttribute('data-ann-aud');
      renderAnnouncementsPage(container);
    });
  });

  container.querySelector('#new-ann-btn')?.addEventListener('click', () => openAnnouncementModal(() => renderAnnouncementsPage(container)));
  container.querySelectorAll('[data-edit-ann]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ann = state.announcements.find((a) => a.id === btn.getAttribute('data-edit-ann'));
      if (ann) openAnnouncementModal(() => renderAnnouncementsPage(container), ann);
    });
  });
  container.querySelectorAll('[data-del-ann]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-del-ann');
      confirmDialog({
        title: 'Delete Announcement',
        message: 'Remove this announcement from the notice board?',
        onConfirm() {
          state.announcements = state.announcements.filter((a) => a.id !== id);
          saveState();
          showToast('Announcement removed');
          renderAnnouncementsPage(container);
        },
      });
    });
  });
}

function openAnnouncementModal(onSaved, existing = null) {
  const state = getState();
  const today = new Date().toISOString().slice(0, 10);
  const isEdit = Boolean(existing);

  openModal({
    title: isEdit ? 'Edit Announcement' : 'New Announcement',
    bodyHtml: `
      <form id="ann-form" class="form-grid" novalidate>
        <div class="form-field full">
          <label class="form-label" for="an-title">Title *</label>
          <input class="form-control" id="an-title" value="${esc(existing?.title || '')}" placeholder="e.g. Monthly Tajweed Competition" required />
          <span class="form-error" id="an-title-err"></span>
        </div>
        <div class="form-field">
          <label class="form-label" for="an-aud">Audience</label>
          <select class="form-control" id="an-aud">
            ${['All', 'Teachers', 'Parents', 'Students'].map((audience) => `<option value="${audience}" ${existing?.audience === audience ? 'selected' : ''}>${audience}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="an-status">Status</label>
          <select class="form-control" id="an-status">
            <option value="Published" ${existing?.status !== 'Draft' ? 'selected' : ''}>Published</option>
            <option value="Draft" ${existing?.status === 'Draft' ? 'selected' : ''}>Draft</option>
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="an-msg">Message *</label>
          <textarea class="form-control" id="an-msg" placeholder="Write the clear notice message..." required>${esc(existing?.message || '')}</textarea>
          <span class="form-error" id="an-msg-err"></span>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-ann-btn">${isEdit ? 'Save Changes' : 'Publish Notice'}</button>
    `,
    onMount(dialog) {
      dialog.querySelector('#save-ann-btn').addEventListener('click', () => {
        const titleEl = dialog.querySelector('#an-title');
        const msgEl = dialog.querySelector('#an-msg');
        const title = titleEl.value.trim();
        const message = msgEl.value.trim();
        dialog.querySelector('#an-title-err').textContent = '';
        dialog.querySelector('#an-msg-err').textContent = '';

        let valid = true;
        if (!title) { dialog.querySelector('#an-title-err').textContent = 'Enter title.'; valid = false; }
        if (!message) { dialog.querySelector('#an-msg-err').textContent = 'Enter message.'; valid = false; }
        if (!valid) return;

        const values = {
          title,
          message,
          audience: dialog.querySelector('#an-aud').value,
          date: existing?.date || today,
          status: dialog.querySelector('#an-status').value,
        };
        if (isEdit) Object.assign(existing, values);
        else state.announcements.unshift({ id: nextId('ANN', state.announcements, 10), ...values });
        saveState();
        closeModal();
        showToast('Announcement saved');
        if (onSaved) onSaved();
      });
    },
  });
}
