// Fees & Payments Module (Section 14)
// Payment Methods: Cash, Zaad, eDahab, Other (No fake payment gateway integrations)

import { icon } from '../icons.js';
import {
  getState, saveState, getRole, getActivePersona, getStudent, nextId, logActivity,
} from '../store.js';
import {
  esc, badge, formatMoney, openModal, closeModal, confirmDialog, showToast, renderEmptyState,
} from '../ui.js';

let feeStatusFilter = 'All';

export function renderFeesPage(container) {
  const state = getState();
  const role = getRole();
  const persona = getActivePersona();
  const currency = state.settings.currency || 'USD';
  const canRecord = role === 'Admin';

  let list = state.fees;
  if (role === 'Parent') {
    const childIds = state.students.filter((s) => s.parentId === persona.parentId).map((s) => s.id);
    list = list.filter((f) => childIds.includes(f.studentId));
  }

  const totalBilled = list.reduce((sum, f) => sum + Number(f.amount || 0), 0);
  const totalPaid = list.reduce((sum, f) => sum + Number(f.paid || 0), 0);
  const totalBalance = Math.max(0, totalBilled - totalPaid);

  const visible = feeStatusFilter === 'All' ? list : list.filter((f) => f.status === feeStatusFilter);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">FINANCE LEDGER</p>
        <h1>Fees &amp; Payments</h1>
        <p>Simple tuition ledger with Cash, Zaad, eDahab, and balance tracking.</p>
      </div>
      ${canRecord ? `
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="record-payment-btn">${icon('plus', 15)} Record Payment</button>
        </div>
      ` : ''}
    </div>

    <section class="summary-strip" style="grid-template-columns:repeat(3,minmax(0,1fr));">
      <div class="summary-tile">
        <span class="summary-tile-label">Total Billed</span>
        <strong class="summary-tile-value">${esc(formatMoney(totalBilled, currency))}</strong>
        <span class="summary-tile-note">${list.length} fee records</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Collected</span>
        <strong class="summary-tile-value" style="color:var(--success-text);">${esc(formatMoney(totalPaid, currency))}</strong>
        <span class="summary-tile-note">Received payments</span>
      </div>
      <div class="summary-tile">
        <span class="summary-tile-label">Outstanding Balance</span>
        <strong class="summary-tile-value" style="color:${totalBalance > 0 ? 'var(--warning-text)' : 'var(--text-primary)'};">${esc(formatMoney(totalBalance, currency))}</strong>
        <span class="summary-tile-note">Remaining tuition</span>
      </div>
    </section>

    <article class="card">
      <div class="toolbar">
        <div class="toolbar-filters">
          <strong style="font-size:13.5px;">Payment Records</strong>
          <select class="select-filter" id="fee-status-filter" aria-label="Filter fees by status">
            <option value="All" ${feeStatusFilter === 'All' ? 'selected' : ''}>All Statuses</option>
            <option value="Paid" ${feeStatusFilter === 'Paid' ? 'selected' : ''}>Paid</option>
            <option value="Partial" ${feeStatusFilter === 'Partial' ? 'selected' : ''}>Partial</option>
            <option value="Outstanding" ${feeStatusFilter === 'Outstanding' ? 'selected' : ''}>Outstanding</option>
          </select>
        </div>
      </div>

      ${visible.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Fee</th>
                <th>Amount</th>
                <th>Paid</th>
                <th>Balance</th>
                <th>Payment Date</th>
                <th>Payment Method</th>
                <th>Status</th>
                ${canRecord ? '<th>Action</th>' : ''}
              </tr>
            </thead>
            <tbody>
              ${visible.map((f) => {
                const st = getStudent(f.studentId);
                const bal = Math.max(0, Number(f.amount) - Number(f.paid));
                return `
                  <tr>
                    <td><strong>${esc(st ? st.name : f.studentId)}</strong></td>
                    <td>${esc(f.fee)}</td>
                    <td>${esc(formatMoney(f.amount, currency))}</td>
                    <td>${esc(formatMoney(f.paid, currency))}</td>
                    <td><strong>${esc(formatMoney(bal, currency))}</strong></td>
                    <td>${esc(f.paymentDate)}</td>
                    <td>${esc(f.paymentMethod)}</td>
                    <td>${badge(f.status)}</td>
                    ${canRecord ? `
                      <td>
                        <div class="row-actions">
                          <button type="button" class="btn btn-secondary btn-sm" data-pay-fee="${esc(f.id)}" ${bal === 0 ? 'disabled' : ''}>Update</button>
                          <button type="button" class="btn-icon danger" data-delete-fee="${esc(f.id)}" title="Delete fee record" aria-label="Delete fee record">${icon('trash', 14)}</button>
                        </div>
                      </td>
                    ` : ''}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState({ iconName: 'fees', title: 'No fee records found.', description: 'Adjust filter or record a new tuition payment.' })}
    </article>
  `;

  container.querySelector('#fee-status-filter')?.addEventListener('change', (e) => {
    feeStatusFilter = e.target.value;
    renderFeesPage(container);
  });
  container.querySelector('#record-payment-btn')?.addEventListener('click', () => openPaymentModal(null, () => renderFeesPage(container)));
  container.querySelectorAll('[data-pay-fee]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const feeObj = state.fees.find((f) => f.id === btn.getAttribute('data-pay-fee'));
      if (feeObj) openPaymentModal(feeObj, () => renderFeesPage(container));
    });
  });
  container.querySelectorAll('[data-delete-fee]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const feeObj = state.fees.find((f) => f.id === btn.getAttribute('data-delete-fee'));
      if (!feeObj) return;
      confirmDialog({
        title: 'Delete Fee Record',
        message: `Remove the ${feeObj.fee} record?`,
        onConfirm() {
          state.fees = state.fees.filter((f) => f.id !== feeObj.id);
          saveState();
          showToast('Fee record deleted');
          renderFeesPage(container);
        },
      });
    });
  });
}

function openPaymentModal(existing = null, onSaved = null) {
  const state = getState();
  const today = new Date().toISOString().slice(0, 10);

  openModal({
    title: existing ? 'Update Payment Record' : 'Record Fee / Payment',
    bodyHtml: `
      <form id="fee-form" class="form-grid" novalidate>
        <div class="form-field">
          <label class="form-label" for="ff-student">Student *</label>
          <select class="form-control" id="ff-student" ${existing ? 'disabled' : ''}>
            ${state.students.map((s) => `<option value="${esc(s.id)}" ${existing?.studentId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="ff-fee">Fee Description *</label>
          <input class="form-control" id="ff-fee" value="${esc(existing?.fee || 'Monthly Tuition')}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="ff-amount">Total Amount *</label>
          <input class="form-control" id="ff-amount" type="number" min="1" value="${esc(existing?.amount ?? 60)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="ff-paid">Paid Amount *</label>
          <input class="form-control" id="ff-paid" type="number" min="0" value="${esc(existing?.paid ?? 60)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="ff-date">Payment Date</label>
          <input class="form-control" id="ff-date" type="date" value="${today}" />
        </div>
        <div class="form-field">
          <label class="form-label" for="ff-method">Payment Method</label>
          <select class="form-control" id="ff-method">
            ${['Cash', 'Zaad', 'eDahab', 'Other'].map((m) => `<option value="${m}" ${existing?.paymentMethod === m ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
      <button type="button" class="btn btn-primary" id="save-fee-btn">Save Record</button>
    `,
    onMount(dialog) {
      dialog.querySelector('#save-fee-btn').addEventListener('click', () => {
        const studentId = dialog.querySelector('#ff-student').value;
        const fee = dialog.querySelector('#ff-fee').value.trim() || 'Monthly Tuition';
        const amount = Math.max(1, Number(dialog.querySelector('#ff-amount').value) || 0);
        const paid = Math.max(0, Math.min(amount, Number(dialog.querySelector('#ff-paid').value) || 0));
        const paymentDate = paid > 0 ? (dialog.querySelector('#ff-date').value || today) : '-';
        const paymentMethod = dialog.querySelector('#ff-method').value;
        const status = paid >= amount ? 'Paid' : paid > 0 ? 'Partial' : 'Outstanding';

        if (existing) {
          Object.assign(existing, { fee, amount, paid, paymentDate, paymentMethod, status });
        } else {
          state.fees.unshift({
            id: nextId('FEE', state.fees, 10),
            studentId,
            fee,
            amount,
            paid,
            paymentDate,
            paymentMethod,
            status,
          });
        }

        const st = getStudent(studentId);
        logActivity('fee', 'Fee recorded', `${st ? st.name : studentId} · ${formatMoney(paid)} via ${paymentMethod}`);
        saveState();
        closeModal();
        showToast('Payment record saved');
        if (onSaved) onSaved();
      });
    },
  });
}
