// Settings Module (Section 17) & Profile Page (Section 18)

import { icon } from '../icons.js';
import {
  getState, saveState, getTheme, setTheme, getLang, setLang,
  getRole, getActivePersona, resetDemoData,
} from '../store.js';
import { esc, confirmDialog, showToast } from '../ui.js';

let settingsTab = 'madrasa'; // madrasa | account | notifications | system

export function renderSettingsPage(container) {
  const state = getState();
  const s = state.settings;
  const theme = getTheme();
  const lang = getLang();
  const logoSrc = theme === 'dark' ? './assets/iqrahub-logo-gradient-dark.png' : './assets/iqrahub-logo-gradient.png';
  const settingsSections = [
    { id: 'madrasa', label: 'Madrasa Information', detail: 'Name, contact and address', iconName: 'classes' },
    { id: 'account', label: 'Account', detail: 'Profile and sign-in details', iconName: 'user' },
    { id: 'notifications', label: 'Notifications', detail: 'Messages and alerts', iconName: 'bell' },
    { id: 'system', label: 'System & Theme', detail: 'Language and appearance', iconName: 'settings' },
  ];
  const activeSettingsSection = settingsSections.find((section) => section.id === settingsTab) || settingsSections[0];

  container.innerHTML = `
    <section class="system-settings-hero" aria-labelledby="system-settings-title">
      <div class="system-settings-hero-main">
        <span class="system-settings-hero-icon" aria-hidden="true">${icon('settings', 21)}</span>
        <div class="system-settings-hero-copy">
          <p class="system-settings-eyebrow"><span></span>SYSTEM SETTINGS</p>
          <h1 id="system-settings-title">Settings</h1>
          <p>Madrasa profile, account access, notifications and workspace appearance.</p>
        </div>
      </div>
      <div class="settings-current-section">
        <span class="settings-current-section-icon" aria-hidden="true">${icon(activeSettingsSection.iconName, 16)}</span>
        <span><small>CURRENT SECTION</small><strong>${esc(activeSettingsSection.label)}</strong></span>
      </div>
    </section>

    <div class="settings-grid">
      <nav class="card settings-nav" aria-label="Settings sections">
        <div class="settings-nav-heading"><span>SETTINGS MENU</span><span>04</span></div>
        ${settingsSections.map((section) => `
          <button type="button" class="settings-nav-btn ${settingsTab === section.id ? 'active' : ''}" data-set-tab="${section.id}" aria-current="${settingsTab === section.id ? 'page' : 'false'}">
            <span class="settings-nav-icon" aria-hidden="true">${icon(section.iconName, 16)}</span>
            <span class="settings-nav-copy"><strong>${esc(section.label)}</strong><small>${esc(section.detail)}</small></span>
            <span class="settings-nav-chevron" aria-hidden="true">${settingsTab === section.id ? icon('chevronRight', 14) : ''}</span>
          </button>
        `).join('')}
      </nav>

      <article class="card">
        <div class="card-body">
          ${settingsTab === 'madrasa' ? `
            <section class="madrasa-information-settings" aria-labelledby="madrasa-information-title">
              <header class="settings-detail-header">
                <div class="settings-detail-intro">
                  <span class="settings-detail-mark" aria-hidden="true">${icon('classes', 19)}</span>
                  <div class="settings-detail-copy">
                    <span class="settings-detail-kicker">MADRASAH PROFILE</span>
                    <h2 id="madrasa-information-title">Madrasa Information</h2>
                    <p>Manage your madrasa identity and contact details.</p>
                  </div>
                </div>
                <span class="settings-detail-count">${icon('check', 13)}PROFILE</span>
              </header>

              <div class="madrasa-brand-card">
                <div class="madrasa-brand-identity">
                  <span class="madrasa-brand-icon" aria-hidden="true">${icon('globe', 17)}</span>
                  <div>
                    <span class="madrasa-brand-kicker">OFFICIAL BRANDING</span>
                    <strong>IqraHub logo</strong>
                    <small>Consistent across light and dark workspaces</small>
                  </div>
                </div>
                <div class="madrasa-brand-preview">
                  <span>LOGO PREVIEW</span>
                  <img src="${logoSrc}" alt="IqraHub" />
                </div>
              </div>

              <form id="set-madrasa-form" class="madrasa-information-form">
                <section class="madrasa-information-panel" aria-labelledby="madrasa-contact-title">
                  <header class="settings-panel-heading">
                    <span class="settings-panel-icon" aria-hidden="true">${icon('user', 16)}</span>
                    <span>
                      <strong id="madrasa-contact-title">Madrasa details</strong>
                      <small>Keep your organization’s contact information current.</small>
                    </span>
                  </header>
                  <div class="form-grid madrasa-information-fields">
                    <div class="form-field full">
                      <label class="form-label" for="sm-name">Madrasa Name</label>
                      <input class="form-control" id="sm-name" value="${esc(s.madrasaName)}" />
                    </div>
                    <div class="form-field full">
                      <label class="form-label" for="sm-contact">Contact</label>
                      <input class="form-control" id="sm-contact" value="${esc(s.contact)}" />
                    </div>
                    <div class="form-field full">
                      <label class="form-label" for="sm-address">Address</label>
                      <textarea class="form-control" id="sm-address">${esc(s.address)}</textarea>
                    </div>
                  </div>
                </section>
                <footer class="settings-form-footer">
                  <span class="settings-form-hint">${icon('check', 14)}Changes apply to your madrasa profile.</span>
                  <button type="submit" class="btn btn-primary">${icon('check', 15)}Save Madrasa Info</button>
                </footer>
              </form>
            </section>
          ` : ''}

          ${settingsTab === 'account' ? `
            <section class="account-settings" aria-labelledby="account-settings-title">
              <header class="account-settings-header">
                <div class="account-settings-intro">
                  <span class="account-settings-mark" aria-hidden="true">${icon('user', 19)}</span>
                  <div>
                    <span class="account-settings-eyebrow">ACCOUNT SETTINGS</span>
                    <h2 id="account-settings-title">Account profile</h2>
                    <p>Manage the details connected to your account.</p>
                  </div>
                </div>
                <span class="account-settings-badge"><span></span>PROFILE</span>
              </header>

              <form id="set-account-form" class="account-settings-form">
                <section class="account-settings-panel" aria-labelledby="account-details-title">
                  <header class="account-settings-section-heading">
                    <span class="account-settings-section-icon" aria-hidden="true">${icon('user', 16)}</span>
                    <span>
                      <strong id="account-details-title">Personal details</strong>
                      <small>Your name and email address.</small>
                    </span>
                  </header>
                  <div class="form-grid account-details-grid">
                    <div class="form-field">
                      <label class="form-label" for="sa-name">Full Name</label>
                      <input class="form-control" id="sa-name" value="${esc(s.accountName)}" />
                    </div>
                    <div class="form-field">
                      <label class="form-label" for="sa-email">Email Address</label>
                      <input class="form-control" id="sa-email" type="email" value="${esc(s.accountEmail)}" />
                    </div>
                  </div>
                </section>

                <section class="account-settings-panel" aria-labelledby="account-security-title">
                  <header class="account-settings-section-heading">
                    <span class="account-settings-section-icon security" aria-hidden="true">${icon('eyeOff', 16)}</span>
                    <span>
                      <strong id="account-security-title">Sign-in details</strong>
                      <small>Manage the password used to access your account.</small>
                    </span>
                  </header>
                  <div class="form-field">
                    <label class="form-label" for="sa-pass">Password</label>
                    <div class="password-wrap">
                      <input class="form-control" id="sa-pass" type="password" value="iqrahub2026" />
                      <button type="button" class="password-toggle" id="sa-pass-toggle" aria-label="Toggle password visibility">${icon('eye', 16)}</button>
                    </div>
                  </div>
                </section>

                <footer class="account-settings-footer">
                  <span class="account-settings-save-note">${icon('check', 14)}Update your details when you're ready.</span>
                  <button type="submit" class="btn btn-primary">${icon('check', 15)}Update Account</button>
                </footer>
              </form>
            </section>
          ` : ''}

          ${settingsTab === 'notifications' ? `
            <section class="notification-preferences" aria-labelledby="notification-preferences-title">
              <header class="notification-preferences-header">
                <div class="notification-preferences-heading">
                  <span class="notification-preferences-mark" aria-hidden="true">${icon('bell', 19)}</span>
                  <div>
                    <span class="notification-preferences-kicker">DELIVERY PREFERENCES</span>
                    <h2 id="notification-preferences-title">Notification preferences</h2>
                    <p>Choose which updates families receive from your madrasa.</p>
                  </div>
                </div>
                <span class="notification-preferences-count"><strong>03</strong><small>channels</small></span>
              </header>
              <div class="notification-preference-list">
                <div class="notification-preference-card attendance">
                  <span class="notification-preference-icon" aria-hidden="true">${icon('attendance', 18)}</span>
                  <div class="notification-preference-copy">
                    <div class="notification-preference-title">
                      <strong id="sn-att-title">Attendance Notifications</strong>
                      <span class="notification-preference-state ${s.notifyAttendance ? 'is-enabled' : ''}" data-pref-state="sn-att">${s.notifyAttendance ? 'Enabled' : 'Paused'}</span>
                    </div>
                    <p id="sn-att-description">Alert parents when students are marked absent or late.</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" id="sn-att" aria-labelledby="sn-att-title" aria-describedby="sn-att-description" ${s.notifyAttendance ? 'checked' : ''} />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
                <div class="notification-preference-card quran">
                  <span class="notification-preference-icon" aria-hidden="true">${icon('quran', 18)}</span>
                  <div class="notification-preference-copy">
                    <div class="notification-preference-title">
                      <strong id="sn-quran-title">Qur'an Progress Notifications</strong>
                      <span class="notification-preference-state ${s.notifyQuran ? 'is-enabled' : ''}" data-pref-state="sn-quran">${s.notifyQuran ? 'Enabled' : 'Paused'}</span>
                    </div>
                    <p id="sn-quran-description">Notify families when new lessons or revisions are logged.</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" id="sn-quran" aria-labelledby="sn-quran-title" aria-describedby="sn-quran-description" ${s.notifyQuran ? 'checked' : ''} />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
                <div class="notification-preference-card announcements">
                  <span class="notification-preference-icon" aria-hidden="true">${icon('announcements', 18)}</span>
                  <div class="notification-preference-copy">
                    <div class="notification-preference-title">
                      <strong id="sn-ann-title">Announcements</strong>
                      <span class="notification-preference-state ${s.notifyAnnouncements ? 'is-enabled' : ''}" data-pref-state="sn-ann">${s.notifyAnnouncements ? 'Enabled' : 'Paused'}</span>
                    </div>
                    <p id="sn-ann-description">Deliver published madrasa announcements to selected groups.</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" id="sn-ann" aria-labelledby="sn-ann-title" aria-describedby="sn-ann-description" ${s.notifyAnnouncements ? 'checked' : ''} />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </section>
          ` : ''}

          ${settingsTab === 'system' ? `
            <section class="system-preferences-settings" aria-labelledby="system-preferences-title">
              <header class="settings-detail-header">
                <div class="settings-detail-intro">
                  <span class="settings-detail-mark" aria-hidden="true">${icon('settings', 19)}</span>
                  <div class="settings-detail-copy">
                    <span class="settings-detail-kicker">WORKSPACE CONFIGURATION</span>
                    <h2 id="system-preferences-title">System Preferences</h2>
                    <p>Set the language, currency and appearance for this workspace.</p>
                  </div>
                </div>
                <span class="settings-detail-count">${icon('settings', 13)}PREFERENCES</span>
              </header>

              <section class="system-preference-panel" aria-labelledby="regional-preferences-title">
                <header class="settings-panel-heading">
                  <span class="settings-panel-icon" aria-hidden="true">${icon('globe', 16)}</span>
                  <span>
                    <strong id="regional-preferences-title">Language &amp; region</strong>
                    <small>Choose the language and currency used in the system.</small>
                  </span>
                </header>
                <div class="form-grid system-preference-fields">
                  <div class="form-field">
                    <label class="form-label" for="ss-lang">Language</label>
                    <select class="form-control" id="ss-lang">
                      <option value="en" ${lang === 'en' ? 'selected' : ''}>English (LTR)</option>
                      <option value="ar" ${lang === 'ar' ? 'selected' : ''}>Arabic · العربية (RTL)</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label class="form-label" for="ss-curr">Currency</label>
                    <select class="form-control" id="ss-curr">
                      <option value="USD" ${s.currency === 'USD' ? 'selected' : ''}>USD ($)</option>
                      <option value="SOS" ${s.currency === 'SOS' ? 'selected' : ''}>Somali Shilling (SOS)</option>
                    </select>
                  </div>
                </div>
              </section>

              <section class="system-preference-panel" aria-labelledby="system-theme-title">
                <header class="settings-panel-heading">
                  <span class="settings-panel-icon theme" aria-hidden="true">${icon('sun', 16)}</span>
                  <span>
                    <strong id="system-theme-title">Interface theme</strong>
                    <small>Choose the workspace appearance that feels best for you.</small>
                  </span>
                </header>
                <div class="theme-choice-grid system-theme-grid">
                  <button type="button" class="theme-choice-card system-theme-option ${theme === 'light' ? 'active' : ''}" data-pick-theme="light" aria-pressed="${theme === 'light'}">
                    <span class="system-theme-preview light" aria-hidden="true">${icon('sun', 17)}</span>
                    <span class="system-theme-copy">
                      <strong>White Theme</strong>
                      <small>Crisp white cards and a light canvas</small>
                    </span>
                    <span class="system-theme-check" aria-hidden="true">${theme === 'light' ? icon('check', 13) : ''}</span>
                  </button>
                  <button type="button" class="theme-choice-card system-theme-option ${theme === 'dark' ? 'active' : ''}" data-pick-theme="dark" aria-pressed="${theme === 'dark'}">
                    <span class="system-theme-preview dark" aria-hidden="true">${icon('moon', 17)}</span>
                    <span class="system-theme-copy">
                      <strong>Dark Theme</strong>
                      <small>Calm low-glare slate and navy colors</small>
                    </span>
                    <span class="system-theme-check" aria-hidden="true">${theme === 'dark' ? icon('check', 13) : ''}</span>
                  </button>
                </div>
              </section>

              <section class="system-reset-panel" aria-labelledby="system-reset-title">
                <span class="system-reset-icon" aria-hidden="true">${icon('alert', 16)}</span>
                <span class="system-reset-copy">
                  <strong id="system-reset-title">Reset Demo Records</strong>
                  <small>Restore the original sample madrasa data on this device.</small>
                </span>
                <button type="button" class="btn btn-secondary btn-sm" id="reset-demo-btn">Reset Sample Data</button>
              </section>
            </section>
          ` : ''}
        </div>
      </article>
    </div>
  `;

  container.querySelectorAll('[data-set-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      settingsTab = btn.getAttribute('data-set-tab');
      renderSettingsPage(container);
    });
  });

  container.querySelector('#set-madrasa-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    s.madrasaName = container.querySelector('#sm-name').value.trim() || s.madrasaName;
    s.contact = container.querySelector('#sm-contact').value.trim();
    s.address = container.querySelector('#sm-address').value.trim();
    saveState();
    showToast('Madrasa information saved');
  });

  const saPass = container.querySelector('#sa-pass');
  container.querySelector('#sa-pass-toggle')?.addEventListener('click', () => {
    const isHidden = saPass.type === 'password';
    saPass.type = isHidden ? 'text' : 'password';
    container.querySelector('#sa-pass-toggle').innerHTML = icon(isHidden ? 'eyeOff' : 'eye', 16);
  });

  container.querySelector('#set-account-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    s.accountName = container.querySelector('#sa-name').value.trim() || s.accountName;
    s.accountEmail = container.querySelector('#sa-email').value.trim() || s.accountEmail;
    saveState();
    showToast('Account details updated');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  ['#sn-att', '#sn-quran', '#sn-ann'].forEach((id) => {
    const input = container.querySelector(id);
    input?.addEventListener('change', () => {
      s.notifyAttendance = container.querySelector('#sn-att').checked;
      s.notifyQuran = container.querySelector('#sn-quran').checked;
      s.notifyAnnouncements = container.querySelector('#sn-ann').checked;
      const state = container.querySelector(`[data-pref-state="${id.slice(1)}"]`);
      state.textContent = input.checked ? 'Enabled' : 'Paused';
      state.classList.toggle('is-enabled', input.checked);
      saveState();
      showToast('Notification preference updated');
    });
  });

  container.querySelector('#ss-lang')?.addEventListener('change', (e) => {
    setLang(e.target.value);
    showToast('Language updated');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  container.querySelector('#ss-curr')?.addEventListener('change', (e) => {
    s.currency = e.target.value;
    saveState();
    showToast(`Currency set to ${s.currency}`);
  });

  container.querySelectorAll('[data-pick-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(btn.getAttribute('data-pick-theme'));
      showToast(`${btn.getAttribute('data-pick-theme') === 'dark' ? 'Dark' : 'White'} theme applied`);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  });

  container.querySelector('#reset-demo-btn')?.addEventListener('click', () => {
    confirmDialog({
      title: 'Reset Sample Data',
      message: 'This restores the initial sample students, classes, Qur\'an lessons, and attendance records. Continue?',
      confirmLabel: 'Reset Data',
      danger: false,
      onConfirm() {
        resetDemoData();
        showToast('Sample data restored');
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      },
    });
  });
}

export function renderProfilePage(container) {
  const persona = getActivePersona();
  const role = getRole();
  const theme = getTheme();
  const roleIcon = {
    Admin: 'settings',
    Teacher: 'teachers',
    Parent: 'parents',
    Student: 'quran',
  }[role] || 'user';

  container.innerHTML = `
    <div class="page-header user-profile-page-header">
      <div class="page-header-copy">
        <p class="page-eyebrow">USER PROFILE</p>
        <h1>Profile &amp; preferences</h1>
        <p>View your account details and personalize your workspace.</p>
      </div>
    </div>

    <section class="user-profile-hero" aria-label="Profile overview">
      <div class="user-profile-hero-main">
        <div class="user-profile-avatar" aria-hidden="true">${esc(persona.initials)}</div>
        <div class="user-profile-identity">
          <span class="user-profile-status"><span></span>Active account</span>
          <h2>${esc(persona.name)}</h2>
          <p>IqraHub workspace profile</p>
        </div>
      </div>
      <div class="user-profile-role-card">
        <span class="user-profile-role-icon" aria-hidden="true">${icon(roleIcon, 17)}</span>
        <span><small>ACTIVE ROLE</small><strong>${esc(role)}</strong></span>
      </div>
    </section>

    <div class="dashboard-grid-even user-profile-content">
      <article class="card user-profile-card">
        <div class="card-header">
          <div>
            <h2>Workspace identity</h2>
            <p>Details connected to your current session</p>
          </div>
          <span class="user-profile-card-icon" aria-hidden="true">${icon('user', 17)}</span>
        </div>
        <div class="card-body">
          <div class="user-profile-details">
            <div class="user-profile-detail">
              <span class="user-profile-detail-icon" aria-hidden="true">${icon('user', 16)}</span>
              <span><small>Display name</small><strong>${esc(persona.name)}</strong></span>
            </div>
            <div class="user-profile-detail">
              <span class="user-profile-detail-icon" aria-hidden="true">${icon(roleIcon, 16)}</span>
              <span><small>Workspace role</small><strong>${esc(role)}</strong></span>
            </div>
            <div class="user-profile-detail">
              <span class="user-profile-detail-icon" aria-hidden="true">${icon(theme === 'dark' ? 'moon' : 'sun', 16)}</span>
              <span><small>Current appearance</small><strong>${theme === 'dark' ? 'Dark theme' : 'White theme'}</strong></span>
            </div>
          </div>
        </div>
      </article>

      <article class="card user-profile-card">
        <div class="card-header">
          <div>
            <h2>Workspace appearance</h2>
            <p>Choose the look that feels right for you</p>
          </div>
          <span class="user-profile-card-icon" aria-hidden="true">${icon('sun', 17)}</span>
        </div>
        <div class="card-body">
          <div class="theme-choice-grid">
            <button type="button" class="theme-choice-card user-profile-theme-card ${theme === 'light' ? 'active' : ''}" data-prof-theme="light" aria-pressed="${theme === 'light'}">
              <span class="user-profile-theme-icon light">${icon('sun', 17)}</span>
              <span class="user-profile-theme-copy"><strong>White theme</strong><small>Bright and clear</small></span>
              <span class="user-profile-theme-check" aria-hidden="true">${theme === 'light' ? icon('check', 15) : ''}</span>
            </button>
            <button type="button" class="theme-choice-card user-profile-theme-card ${theme === 'dark' ? 'active' : ''}" data-prof-theme="dark" aria-pressed="${theme === 'dark'}">
              <span class="user-profile-theme-icon dark">${icon('moon', 17)}</span>
              <span class="user-profile-theme-copy"><strong>Dark theme</strong><small>Soft on the eyes</small></span>
              <span class="user-profile-theme-check" aria-hidden="true">${theme === 'dark' ? icon('check', 15) : ''}</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  `;

  container.querySelectorAll('[data-prof-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(btn.getAttribute('data-prof-theme'));
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  });
}
