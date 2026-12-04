import { icon } from '../icons.js';
import { getState, saveState, nextId, logActivity } from '../store.js';
import { esc, badge, openModal, closeModal, confirmDialog, showToast, renderEmptyState } from '../ui.js';

const SECTION_CONFIG = {
  hifz: { title: 'Hifz', eyebrow: "QUR'AN & LEARNING", empty: 'No Hifz records yet.', fields: ['Student', 'Juz', 'Surah', 'Ayah Range', 'Daily Memorization', 'Memorization Progress', 'Status', 'Teacher Notes'], prefix: 'HFZ' },
  revision: { title: 'Revision', eyebrow: "QUR'AN & LEARNING", empty: 'No revision records yet.', fields: ['Student', 'Previously Memorized Surah / Juz', 'Ayah Range', 'Revision Schedule', 'Retention', 'Revision Performance', 'Status', 'Teacher Notes'], prefix: 'REV' },
  tarbiyah: { title: 'Tarbiyah', eyebrow: "QUR'AN & LEARNING", empty: 'No Tarbiyah records yet.', fields: ['Student', 'Focus Area', 'Akhlaaq', 'Islamic Manners', 'Worship Habits', 'Discipline', 'Status', 'Teacher Notes'], prefix: 'TRB' },
  curriculum: { title: 'Curriculum', eyebrow: "QUR'AN & LEARNING", empty: 'No curriculum items yet.', fields: ['Title', 'Level', 'Status', 'Notes'], prefix: 'CUR' },
  homework: { title: 'Homework', eyebrow: "QUR'AN & LEARNING", empty: 'No homework assignments yet.', fields: ['Title', 'Class', 'Due Date', 'Status'], prefix: 'HW' },
  resources: { title: 'Resources', eyebrow: "QUR'AN & LEARNING", empty: 'No learning resources yet.', fields: ['Title', 'Type', 'Category', 'Status'], prefix: 'RES' },
  'staff-attendance': { title: 'Staff Attendance', eyebrow: 'DAILY OPERATIONS', empty: 'No staff attendance records yet.', fields: ['Staff Member', 'Date', 'Status', 'Notes'], prefix: 'STA' },
  timetable: { title: 'Timetable', eyebrow: 'DAILY OPERATIONS', empty: 'No timetable entries yet.', fields: ['Class', 'Day', 'Time', 'Status'], prefix: 'TT' },
  calendar: { title: 'Calendar', eyebrow: 'DAILY OPERATIONS', empty: 'No calendar events yet.', fields: ['Event', 'Date', 'Type', 'Status'], prefix: 'CAL' },
  'academic-years': { title: 'Academic Years', eyebrow: 'DAILY OPERATIONS', empty: 'No academic years yet.', fields: ['Name', 'Start Date', 'End Date', 'Status'], prefix: 'AY' },
  payroll: { title: 'Payroll', eyebrow: 'FINANCE', empty: 'No payroll records yet.', fields: ['Staff Member', 'Period', 'Amount', 'Status'], prefix: 'PAY' },
  messages: { title: 'Messages', eyebrow: 'COMMUNICATION', empty: 'No messages yet.', fields: ['Recipient', 'Subject', 'Date', 'Status'], prefix: 'MSG' },
  activity: { title: 'Activity Log', eyebrow: 'INSTITUTION', empty: 'No activity log entries yet.', fields: ['Title', 'Type', 'Date', 'Status'], prefix: 'ACT' },
  branches: { title: 'Branches', eyebrow: 'INSTITUTION', empty: 'No branches yet.', fields: ['Name', 'Location', 'Manager', 'Status'], prefix: 'BR' },
};

const searchBySection = {};

export function renderManagementPage(container, route) {
  const state = getState();
  const config = SECTION_CONFIG[route] || SECTION_CONFIG.resources;
  if (!state.management) state.management = {};
  if (!Array.isArray(state.management[route])) state.management[route] = [];
  const search = searchBySection[route] || '';
  const items = state.management[route].filter((item) =>
    JSON.stringify(item).toLowerCase().includes(search.toLowerCase()),
  );

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">${config.eyebrow}</p>
        <h1>${config.title}</h1>
        <p>Search, add, review, edit, and remove ${config.title.toLowerCase()} records.</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-primary" id="mg-add">${icon('plus', 15)} Add ${config.title}</button>
      </div>
    </div>
    <article class="card">
      <div class="toolbar">
        <label class="input-search">
          ${icon('search', 15)}
          <input type="search" id="mg-search" value="${esc(search)}" placeholder="Search ${esc(config.title.toLowerCase())}..." />
        </label>
      </div>
      ${items.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>${config.fields.map((f) => esc(f)).join('</th><th>')}</th><th>Action</th></tr></thead>
            <tbody>
              ${items.map((item) => `
                <tr>
                  ${config.fields.map((field, index) => `
                    ${field === 'Status'
                      ? `<td>${badge(item[`field${index + 1}`] || 'Active')}</td>`
                      : `<td>${index === 0 ? `<strong>${esc(item.field1)}</strong>` : esc(item[`field${index + 1}`] || '-')}</td>`}
                  `).join('')}
                  <td>
                    <div class="row-actions">
                      <button type="button" class="btn btn-secondary btn-sm" data-view="${esc(item.id)}">View</button>
                      <button type="button" class="btn-icon" data-edit="${esc(item.id)}" title="Edit" aria-label="Edit">${icon('edit', 14)}</button>
                      <button type="button" class="btn-icon danger" data-delete="${esc(item.id)}" title="Delete" aria-label="Delete">${icon('trash', 14)}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({ iconName: 'reports', title: config.empty, description: 'Add a record or clear the search filter.' })}
    </article>
  `;

  container.querySelector('#mg-search')?.addEventListener('input', (e) => {
    searchBySection[route] = e.target.value;
    renderManagementPage(container, route);
    const input = container.querySelector('#mg-search');
    input?.focus();
  });
  container.querySelector('#mg-add')?.addEventListener('click', () => openManagementModal(route, null, () => renderManagementPage(container, route)));
  container.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => {
    const item = state.management[route].find((entry) => entry.id === button.dataset.view);
    if (item) openManagementModal(route, item, null, true);
  }));
  container.querySelectorAll('[data-edit]').forEach((button) => button.addEventListener('click', () => {
    const item = state.management[route].find((entry) => entry.id === button.dataset.edit);
    if (item) openManagementModal(route, item, () => renderManagementPage(container, route));
  }));
  container.querySelectorAll('[data-delete]').forEach((button) => button.addEventListener('click', () => {
    const item = state.management[route].find((entry) => entry.id === button.dataset.delete);
    if (!item) return;
    confirmDialog({
      title: `Delete ${config.title}`,
      message: `Remove this ${config.title.toLowerCase()} record?`,
      onConfirm() {
        state.management[route] = state.management[route].filter((entry) => entry.id !== item.id);
        logActivity(route, `${config.title} deleted`, item.field1);
        saveState();
        showToast(`${config.title} record deleted`);
        renderManagementPage(container, route);
      },
    });
  }));
}

function openManagementModal(route, existing, onSaved = null, viewOnly = false) {
  const state = getState();
  const config = SECTION_CONFIG[route];
  const isEdit = Boolean(existing);
  openModal({
    title: viewOnly ? `${config.title} Details` : isEdit ? `Edit ${config.title}` : `Add ${config.title}`,
    size: 'modal-md',
    bodyHtml: `
      ${viewOnly ? `
        <div class="form-grid">
          ${config.fields.map((field, index) => `
            <div class="fact-item"><span>${esc(field)}</span><strong>${esc(existing[`field${index + 1}`] || '-')}</strong></div>
          `).join('')}
        </div>
      ` : `
        <form id="management-form" class="form-grid" novalidate>
          ${config.fields.map((field, index) => `
            <div class="form-field ${index === 0 ? 'full' : ''}">
              <label class="form-label">${esc(field)}</label>
              ${field === 'Status' ? `
                <select class="form-control" data-mg-field="field${index + 1}">
                  ${['Active', 'Scheduled', 'Completed', 'On Track', 'Needs Revision', 'Excellent', 'Good', 'Needs Improvement', 'Paused'].map((value) => `<option value="${value}" ${existing?.[`field${index + 1}`] === value ? 'selected' : ''}>${value}</option>`).join('')}
                </select>
              ` : field === 'Student' ? `
                <select class="form-control" data-mg-field="field${index + 1}">
                  ${state.students.map((student) => `<option value="${esc(student.name)}" ${existing?.[`field${index + 1}`] === student.name ? 'selected' : ''}>${esc(student.name)}</option>`).join('')}
                </select>
              ` : /Schedule|Date|Period|Due/.test(field) ? `
                <input class="form-control" type="date" data-mg-field="field${index + 1}" value="${esc(existing ? existing[`field${index + 1}`] : '')}" />
              ` : /Progress|Retention|Performance|Akhlaaq|Discipline|Manners|Worship/.test(field) ? `
                <select class="form-control" data-mg-field="field${index + 1}">
                  ${['Excellent', 'Good', 'On Track', 'Needs Improvement', 'Needs Revision', 'Paused', 'Not Started'].map((value) => `<option value="${value}" ${existing?.[`field${index + 1}`] === value ? 'selected' : ''}>${value}</option>`).join('')}
                </select>
              ` : `
                <input class="form-control" data-mg-field="field${index + 1}" value="${esc(existing ? existing[`field${index + 1}`] : '')}" />
              `}
            </div>
          `).join('')}
          ${config.fields.includes('Status') ? '' : ''}
        </form>
      `}
    `,
    footerHtml: viewOnly
      ? '<button type="button" class="btn btn-primary" data-close-modal>Close</button>'
      : '<button type="button" class="btn btn-secondary" data-close-modal>Cancel</button><button type="button" class="btn btn-primary" id="mg-save">Save Record</button>',
    onMount(dialog) {
      if (viewOnly) return;
      dialog.querySelector('#mg-save')?.addEventListener('click', () => {
        const values = {};
        dialog.querySelectorAll('[data-mg-field]').forEach((input) => {
          values[input.dataset.mgField] = input.value.trim();
        });
        if (!values.field1) {
          showToast('Enter a name or title', 'error');
          return;
        }
        const statusIndex = config.fields.findIndex((field) => field === 'Status');
        if (statusIndex >= 0) {
          values[`field${statusIndex + 1}`] = values[`field${statusIndex + 1}`] || 'Active';
        }
        if (isEdit) Object.assign(existing, values);
        else {
          state.management[route].unshift({
            id: nextId(config.prefix, state.management[route], 1),
            ...values,
          });
          logActivity(route, `${config.title} created`, values.field1);
        }
        saveState();
        closeModal();
        showToast(isEdit ? `${config.title} updated` : `${config.title} added`);
        if (onSaved) onSaved();
      });
    },
  });
}
