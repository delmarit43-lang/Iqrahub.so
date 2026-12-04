// Shared Vanilla UI Helpers: XSS-safe escaping, modals, confirm dialogs, toasts, states

import { icon } from './icons.js';

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function prepareProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Choose a valid image file.'));
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      reject(new Error('Image must be 8 MB or smaller.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read the selected image.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('Unable to load the selected image.'));
      image.onload = () => {
        const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) {
          reject(new Error('Image processing is unavailable in this browser.'));
          return;
        }
        try {
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch {
          reject(new Error('Unable to process the selected image.'));
        }
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (['active', 'present', 'excellent', 'paid', 'published', 'on track', 'completed'].includes(s)) {
    return 'green';
  }
  if (['passed', 'scheduled', 'good', 'all', 'parents', 'teachers', 'students'].includes(s)) {
    return 'blue';
  }
  if (['late', 'partial', 'needs revision', 'needs improvement', 'draft', 'revision pending'].includes(s)) {
    return 'amber';
  }
  if (['absent', 'inactive', 'outstanding', 'missed lesson'].includes(s)) {
    return 'red';
  }
  return 'neutral';
}

export function badge(label, customTone) {
  const tone = customTone || statusTone(label);
  return `<span class="badge badge-${tone}">${esc(label)}</span>`;
}

export function showToast(message, type = 'success') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const isError = type === 'error';
  const isWarning = type === 'warning';
  const status = isError ? 'Action failed' : isWarning ? 'Needs attention' : 'Success';
  const ic = isError || isWarning ? 'alert' : 'check';
  el.setAttribute('role', isError ? 'alert' : 'status');
  el.setAttribute('aria-atomic', 'true');
  el.innerHTML = `
    <span class="toast-icon" aria-hidden="true">${icon(ic, 17)}</span>
    <span class="toast-copy">
      <span class="toast-status">${status}</span>
      <strong>${esc(message)}</strong>
    </span>
    <button class="toast-dismiss" type="button" aria-label="Dismiss notification">${icon('close', 14)}</button>
    <span class="toast-progress" aria-hidden="true"></span>
  `;
  const dismiss = () => {
    if (el.classList.contains('is-leaving')) return;
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 180);
  };
  el.querySelector('.toast-dismiss').addEventListener('click', dismiss);
  root.appendChild(el);
  setTimeout(dismiss, 3200);
}

let activeModalCleanup = null;

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.hidden = true;
  root.innerHTML = '';
  if (activeModalCleanup) {
    activeModalCleanup();
    activeModalCleanup = null;
  }
}

export function openModal({ title, bodyHtml, footerHtml = '', size = '', onMount }) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  closeModal();

  root.innerHTML = `
    <div class="modal-dialog ${size}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-header">
        <h2 id="modal-title">${esc(title)}</h2>
        <button type="button" class="btn-icon" data-close-modal aria-label="Close modal">
          ${icon('close', 16)}
        </button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
    </div>
  `;
  root.hidden = false;

  const onBackdropClick = (e) => {
    if (e.target === root || e.target.closest('[data-close-modal]')) {
      closeModal();
    }
  };
  const onKeyDown = (e) => {
    if (e.key === 'Escape') closeModal();
  };

  root.addEventListener('click', onBackdropClick);
  document.addEventListener('keydown', onKeyDown);

  activeModalCleanup = () => {
    root.removeEventListener('click', onBackdropClick);
    document.removeEventListener('keydown', onKeyDown);
  };

  const dialog = root.querySelector('.modal-dialog');
  if (onMount && dialog) onMount(dialog);

  const firstInput = root.querySelector('input, select, textarea');
  if (firstInput) firstInput.focus();
}

export function confirmDialog({ title, message, confirmLabel = 'Delete', danger = true, onConfirm }) {
  openModal({
    title,
    size: 'modal-sm',
    bodyHtml: `<p style="margin:0;color:var(--text-secondary);font-size:13.5px;line-height:1.55;">${esc(message)}</p>`,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="confirm-dialog-btn">${esc(confirmLabel)}</button>
    `,
    onMount(dialog) {
      dialog.querySelector('#confirm-dialog-btn').addEventListener('click', () => {
        closeModal();
        onConfirm();
      });
    },
  });
}

export function renderEmptyState({ iconName = 'students', title, description, actionHtml = '' }) {
  return `
    <div class="state-box">
      <div class="state-icon">${icon(iconName, 20)}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(description)}</p>
      ${actionHtml ? `<div style="margin-top:8px;">${actionHtml}</div>` : ''}
    </div>
  `;
}

export function renderErrorBanner(message, retryId = '') {
  return `
    <div class="error-banner" role="alert">
      <div style="display:flex;align-items:center;gap:8px;">
        ${icon('alert', 16)}
        <span>${esc(message)}</span>
      </div>
      ${retryId ? `<button type="button" class="btn btn-sm btn-secondary" id="${esc(retryId)}">Try Again</button>` : ''}
    </div>
  `;
}

export function renderLoadingSkeleton(rows = 4) {
  const lines = Array.from({ length: rows }, () => `
    <div style="display:grid;grid-template-columns:1.5fr 1fr 1fr 0.7fr;gap:12px;padding:14px 18px;border-bottom:1px solid var(--border-subtle);">
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
    </div>
  `).join('');
  return `<div aria-busy="true" aria-label="Loading">${lines}</div>`;
}

export function formatMoney(amount, currency = 'USD') {
  const num = Number(amount || 0);
  if (currency === 'SOS') return `${num.toLocaleString()} SOS`;
  return `$${num.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function downloadCsv(filename, headers, rows) {
  const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const csv = [
    headers.map(escapeCell).join(','),
    ...rows.map((r) => r.map(escapeCell).join(',')),
  ].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
