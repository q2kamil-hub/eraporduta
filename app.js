/* ====================================================================
   E-RAPOR SMPN 2 TALEGONG — app.js
   ====================================================================
   GLOBAL JAVASCRIPT
   - API client (POST text/plain, token di body)
   - Session manager (localStorage)
   - Router SPA (hash-based)
   - Modal & Toast (custom, bukan alert/confirm)
   - Utility (format, escape, debounce)
   - Role guard
   - Sidebar builder
   ==================================================================== */

(function () {
  'use strict';

  // ==================================================================
  // KONFIGURASI
  // ==================================================================
  const CONFIG = {
    API_URL: 'https://script.google.com/macros/s/AKfycbwh-ZBhl1xcOZi2FHO2T_9rx_Cxok2tIB3bsl7fWetCGA-RNhkD6mPhCbln7HkukeSYew/exec',
    SESSION_KEY: 'erapor_token',
    SESSION_EXPIRES_KEY: 'erapor_session_expires_at',
    USER_KEY: 'erapor_user',
    ROLES_KEY: 'erapor_roles',
    APP_NAME: 'E-Rapor SMPN 2 Talegong',
    DEFAULT_PAGE: 'dashboard',
    PAGES_PATH: 'pages/'
  };

  // ==================================================================
  // STATE GLOBAL
  // ==================================================================
  const state = {
    token: null,
    user: null,
    roles: [],
    activePage: null,
    navHandlers: {}
  };
  let pageLoadSequence = 0;
  let sessionExpiryTimer = null;
  let sessionExpiryRedirecting = false;

  // ==================================================================
  // API CLIENT
  // ==================================================================
  async function apiCall(action, payload, tokenOverride, timeoutMs) {
    const body = {
      action: action,
      token: tokenOverride !== undefined ? tokenOverride : (state.token || ''),
      payload: payload || {}
    };
    const controller = timeoutMs > 0 ? new AbortController() : null;
    let timeoutId = null;
    if (controller) {
      timeoutId = window.setTimeout(function () {
        controller.abort();
      }, timeoutMs);
    }

    try {
      const res = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body),
        redirect: 'follow',
        signal: controller ? controller.signal : undefined
      });
      const text = await res.text();
      try {
        const response = JSON.parse(text);
        if (body.token && body.token === state.token &&
            response && response.success === false &&
            response.message === 'Token tidak valid atau sudah expired') {
          redirectToLoginAfterSessionExpiry();
        }
        return response;
      } catch (e) {
        return { success: false, message: 'Response bukan JSON: ' + text.substring(0, 100) };
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        return {
          success: false,
          timedOut: true,
          message: 'Permintaan ke server melewati batas waktu. Periksa koneksi lalu coba lagi.'
        };
      }
      return { success: false, message: 'Network error: ' + err.message };
    } finally {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    }
  }

  // ==================================================================
  // SESSION MANAGER
  // ==================================================================
  const session = {
    save: function (token, user, roles, expiresAt) {
      state.token = token;
      state.user = user;
      state.roles = roles || [];
      localStorage.setItem(CONFIG.SESSION_KEY, token);
      localStorage.setItem(CONFIG.USER_KEY, JSON.stringify(user));
      localStorage.setItem(CONFIG.ROLES_KEY, JSON.stringify(roles || []));
      const expiry = Number(expiresAt);
      if (Number.isFinite(expiry) && expiry > 0) {
        localStorage.setItem(CONFIG.SESSION_EXPIRES_KEY, String(expiry));
        scheduleSessionExpiry(expiry);
      } else {
        localStorage.removeItem(CONFIG.SESSION_EXPIRES_KEY);
      }
    },
    load: function () {
      state.token = localStorage.getItem(CONFIG.SESSION_KEY) || null;
      const storedExpiry = localStorage.getItem(CONFIG.SESSION_EXPIRES_KEY);
      const expiresAt = storedExpiry ? Number(storedExpiry) : 0;
      try {
        state.user = JSON.parse(localStorage.getItem(CONFIG.USER_KEY) || 'null');
        state.roles = JSON.parse(localStorage.getItem(CONFIG.ROLES_KEY) || '[]');
      } catch (e) {
        state.user = null;
        state.roles = [];
      }
      if (state.token && Number.isFinite(expiresAt) && expiresAt > 0) {
        if (expiresAt <= Date.now()) {
          markSessionExpiredNotice();
          this.clear();
          return false;
        }
        scheduleSessionExpiry(expiresAt);
      }
      return !!state.token;
    },
    clear: function () {
      if (sessionExpiryTimer !== null) {
        window.clearTimeout(sessionExpiryTimer);
        sessionExpiryTimer = null;
      }
      state.token = null;
      state.user = null;
      state.roles = [];
      localStorage.removeItem(CONFIG.SESSION_KEY);
      localStorage.removeItem(CONFIG.SESSION_EXPIRES_KEY);
      localStorage.removeItem(CONFIG.USER_KEY);
      localStorage.removeItem(CONFIG.ROLES_KEY);
    },
    getUser: function () { return state.user; },
    getRoles: function () { return state.roles; },
    hasRole: function (role) { return state.roles.indexOf(role) !== -1; },
    hasAnyRole: function (roleArr) {
      return roleArr.some(function (r) { return state.roles.indexOf(r) !== -1; });
    }
  };

  function markSessionExpiredNotice() {
    try {
      window.sessionStorage.setItem('erapor_session_expired', '1');
    } catch (e) {
      console.warn('Tidak dapat menyimpan pemberitahuan sesi berakhir:', e.message);
    }
  }

  function redirectToLoginAfterSessionExpiry() {
    if (!state.token || sessionExpiryRedirecting) return;
    sessionExpiryRedirecting = true;
    markSessionExpiredNotice();
    session.clear();
    window.location.replace('./');
  }

  function scheduleSessionExpiry(expiresAt) {
    if (sessionExpiryTimer !== null) {
      window.clearTimeout(sessionExpiryTimer);
      sessionExpiryTimer = null;
    }
    const delay = Number(expiresAt) - Date.now();
    if (!Number.isFinite(delay) || delay <= 0) {
      redirectToLoginAfterSessionExpiry();
      return;
    }
    sessionExpiryTimer = window.setTimeout(
      redirectToLoginAfterSessionExpiry,
      delay
    );
  }

  // ==================================================================
  // TOAST
  // ==================================================================
  const toast = {
    _container: null,
    _init: function () {
      if (this._container) return this._container;
      const c = document.createElement('div');
      c.className = 'toast-container';
      c.id = 'toast-container';
      document.body.appendChild(c);
      this._container = c;
      return c;
    },
    _show: function (message, type, duration) {
      const container = this._init();
      const el = document.createElement('div');
      el.className = 'toast toast-' + type;
      const icons = {
        success: '✓',
        danger: '✕',
        warning: '⚠',
        info: 'ℹ'
      };
      el.innerHTML =
        '<span class="toast-icon">' + (icons[type] || icons.info) + '</span>' +
        '<span class="toast-message">' + escapeHtml(message) + '</span>' +
        '<button class="toast-close" aria-label="Tutup">×</button>';
      container.appendChild(el);
      const close = function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      };
      el.querySelector('.toast-close').addEventListener('click', close);
      setTimeout(close, duration || 4000);
    },
    success: function (m, d) { this._show(m, 'success', d); },
    error: function (m, d) { this._show(m, 'danger', d || 5000); },
    warning: function (m, d) { this._show(m, 'warning', d || 4500); },
    info: function (m, d) { this._show(m, 'info', d); }
  };

  // ==================================================================
  // MODAL
  // ==================================================================
  let _modalCounter = 0;

  /**
   * showModal({ title, body, footer, size, onClose, closeOnBackdrop })
   * - body: string HTML
   * - footer: string HTML (optional)
   * - size: 'sm' | 'md' (default) | 'lg' | 'xl'
   * Return: { id, close, getBody, getFooter, on }
   */
  function showModal(opts) {
    opts = opts || {};
    const id = 'modal-' + (++_modalCounter);
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = id;

    const sizeClass = opts.size === 'lg' ? ' modal-lg'
      : opts.size === 'xl' ? ' modal-xl' : '';

    overlay.innerHTML =
      '<div class="modal' + sizeClass + '" role="dialog" aria-modal="true">' +
        '<div class="modal-header">' +
          '<h3 class="modal-title">' + escapeHtml(opts.title || '') + '</h3>' +
          '<button class="modal-close" aria-label="Tutup">×</button>' +
        '</div>' +
        '<div class="modal-body">' + (opts.body || '') + '</div>' +
        (opts.footer ? '<div class="modal-footer">' + opts.footer + '</div>' : '') +
      '</div>';

    document.body.appendChild(overlay);
    setTimeout(function () { overlay.classList.add('open'); }, 10);

    const close = function () {
      overlay.classList.remove('open');
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        if (typeof opts.onClose === 'function') opts.onClose();
      }, 150);
    };

    overlay.querySelector('.modal-close').addEventListener('click', close);
    if (opts.closeOnBackdrop !== false) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) close();
      });
    }

    // ESC untuk tutup
    const escHandler = function (e) {
      if (e.key === 'Escape') {
        document.removeEventListener('keydown', escHandler);
        close();
      }
    };
    document.addEventListener('keydown', escHandler);

    return {
      id: id,
      close: close,
      overlay: overlay,
      getBody: function () { return overlay.querySelector('.modal-body'); },
      getFooter: function () { return overlay.querySelector('.modal-footer'); }
    };
  }

  /**
   * confirmDialog({ title, message, confirmText, cancelText, type })
   * type: 'warning' (default) | 'danger' | 'info' | 'success'
   * Return: Promise<boolean>
   */
  function confirmDialog(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      const modal = showModal({
        title: opts.title || 'Konfirmasi',
        body:
          '<div class="modal-icon modal-icon-' + (opts.type || 'warning') + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="48" height="48">' +
              '<circle cx="12" cy="12" r="10"/>' +
              '<line x1="12" y1="8" x2="12" y2="12"/>' +
              '<line x1="12" y1="16" x2="12.01" y2="16"/>' +
            '</svg>' +
          '</div>' +
          '<p style="text-align:center;">' + escapeHtml(opts.message || 'Yakin?') + '</p>',
        footer:
          '<button class="btn btn-ghost" data-action="cancel">' + (opts.cancelText || 'Batal') + '</button>' +
          '<button class="btn btn-' + (opts.type === 'danger' ? 'danger' : 'primary') + '" data-action="confirm">' + (opts.confirmText || 'OK') + '</button>',
        onClose: function () { resolve(false); }
      });
      modal.getFooter().querySelector('[data-action="cancel"]').addEventListener('click', function () {
        modal.close();
      });
      modal.getFooter().querySelector('[data-action="confirm"]').addEventListener('click', function () {
        // Resolve true sebelum close (onClose akan set false, tapi sudah resolved)
        const r = resolve;
        resolve = function () {};
        modal.overlay.querySelector('.modal-close'); // noop
        modal.close();
        r(true);
      });
    });
  }

  /**
   * alertDialog({ title, message, type, buttonText })
   * Return: Promise<void>
   */
  function alertDialog(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      const modal = showModal({
        title: opts.title || 'Informasi',
        body:
          '<div class="modal-icon modal-icon-' + (opts.type || 'info') + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="48" height="48">' +
              '<circle cx="12" cy="12" r="10"/>' +
              '<line x1="12" y1="16" x2="12" y2="12"/>' +
              '<line x1="12" y1="8" x2="12.01" y2="8"/>' +
            '</svg>' +
          '</div>' +
          '<p style="text-align:center;">' + escapeHtml(opts.message || '') + '</p>',
        footer: '<button class="btn btn-primary" data-action="ok">' + (opts.buttonText || 'OK') + '</button>',
        onClose: function () { resolve(); }
      });
      modal.getFooter().querySelector('[data-action="ok"]').addEventListener('click', function () {
        modal.close();
      });
    });
  }

  /**
   * promptDialog({ title, message, placeholder, defaultValue, type, confirmText })
   * type: 'text' | 'number' | 'textarea' (default: text)
   * Return: Promise<string|null>
   */
  function promptDialog(opts) {
    opts = opts || {};
    const inputType = opts.type || 'text';
    let inputField;
    if (inputType === 'textarea') {
      inputField = '<textarea class="form-control" id="prompt-input" placeholder="' + escapeHtml(opts.placeholder || '') + '">' + escapeHtml(opts.defaultValue || '') + '</textarea>';
    } else {
      inputField = '<input type="' + inputType + '" class="form-control" id="prompt-input" placeholder="' + escapeHtml(opts.placeholder || '') + '" value="' + escapeHtml(opts.defaultValue || '') + '">';
    }
    return new Promise(function (resolve) {
      const modal = showModal({
        title: opts.title || 'Input',
        body:
          '<p class="mb-2">' + escapeHtml(opts.message || '') + '</p>' +
          inputField,
        footer:
          '<button class="btn btn-ghost" data-action="cancel">Batal</button>' +
          '<button class="btn btn-primary" data-action="ok">' + (opts.confirmText || 'Simpan') + '</button>',
        onClose: function () { resolve(null); }
      });
      const input = modal.getBody().querySelector('#prompt-input');
      input.focus();
      if (input.select) input.select();

      const submit = function () {
        const val = input.value;
        const origResolve = resolve;
        resolve = function () {};
        modal.close();
        origResolve(val);
      };
      modal.getFooter().querySelector('[data-action="ok"]').addEventListener('click', submit);
      modal.getFooter().querySelector('[data-action="cancel"]').addEventListener('click', function () {
        modal.close();
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && inputType !== 'textarea') submit();
      });
    });
  }

  // ==================================================================
  // UTILITY
  // ==================================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const s = String(dateStr);
    const d = new Date(s.length === 10 ? s + 'T00:00:00' : s);
    if (isNaN(d.getTime())) return s;
    const bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'];
    return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
  }

  function formatDateTime(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return String(dateStr);
    const pad = function (n) { return n < 10 ? '0' + n : n; };
    return formatDate(dateStr) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function formatNumber(n) {
    if (n === null || n === undefined || n === '') return '';
    return Number(n).toLocaleString('id-ID');
  }

  function debounce(fn, delay) {
    let timer = null;
    return function () {
      const args = arguments;
      const ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, delay || 300);
    };
  }

  function qs(selector, root) {
    return (root || document).querySelector(selector);
  }
  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /**
   * Download file dari base64
   */
  function downloadBase64(base64, filename, mimeType) {
    const byteChars = atob(base64);
    const byteNumbers = new Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
    const blob = new Blob([new Uint8Array(byteNumbers)], { type: mimeType || 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'download';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /**
   * Baca file sebagai base64 (untuk upload)
   */
  function readFileAsBase64(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        const result = String(reader.result || '');
        const commaIdx = result.indexOf(',');
        resolve(commaIdx !== -1 ? result.substring(commaIdx + 1) : result);
      };
      reader.onerror = function () { reject(reader.error); };
      reader.readAsDataURL(file);
    });
  }

  function prepareSignatureImageUpload(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        const image = new Image();
        image.onload = function () {
          if (!image.naturalWidth || !image.naturalHeight) {
            reject(new Error('Dimensi gambar TTD tidak valid'));
            return;
          }

          const scale = Math.min(1, 640 / image.naturalWidth, 300 / image.naturalHeight);
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          const context = canvas.getContext('2d');
          if (!context) {
            reject(new Error('Browser tidak mendukung pemrosesan gambar TTD'));
            return;
          }

          context.fillStyle = '#fff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(function (blob) {
            if (!blob) {
              reject(new Error('Gambar TTD gagal dioptimalkan'));
              return;
            }
            readFileAsBase64(blob).then(function (base64) {
              resolve({
                base64: base64,
                filename: String(file.name || 'ttd').replace(/\.[^.]*$/, '') + '.jpg',
                mimeType: 'image/jpeg',
                size: blob.size
              });
            }, reject);
          }, 'image/jpeg', 0.82);
        };
        image.onerror = function () { reject(new Error('File TTD tidak dapat dibuka sebagai gambar')); };
        image.src = String(reader.result || '');
      };
      reader.onerror = function () { reject(reader.error || new Error('File TTD gagal dibaca')); };
      reader.readAsDataURL(file);
    });
  }

  // ==================================================================
  // LOADING OVERLAY
  // ==================================================================
  let _loadingOverlay = null;
  function showLoading() {
    if (_loadingOverlay) return;
    _loadingOverlay = document.createElement('div');
    _loadingOverlay.className = 'loading-overlay';
    _loadingOverlay.innerHTML = '<div class="loading"></div>';
    document.body.appendChild(_loadingOverlay);
  }
  function hideLoading() {
    if (_loadingOverlay && _loadingOverlay.parentNode) {
      _loadingOverlay.parentNode.removeChild(_loadingOverlay);
    }
    _loadingOverlay = null;
  }

  // ==================================================================
  // SIDEBAR MENU DEFINITION
  // ==================================================================
  function buildMenu() {
    const menus = [];

    menus.push({
      group: 'Utama',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: '▦', roles: ['admin','guru_mapel','wali_kelas','pembina_ekskul','kepala_sekolah'] }
      ]
    });

    menus.push({
      group: 'Master Data',
      roles: ['admin'],
      items: [
        { id: 'master-sekolah', label: 'Sekolah', icon: '🏫', roles: ['admin'] },
        { id: 'master-kepsek', label: 'Kepala Sekolah', icon: '👤', roles: ['admin'] },
        { id: 'master-guru', label: 'Guru', icon: '👨‍🏫', roles: ['admin'] },
        { id: 'master-siswa', label: 'Siswa', icon: '👨‍🎓', roles: ['admin', 'wali_kelas'] },
        { id: 'master-kelas', label: 'Kelas', icon: '🏛', roles: ['admin'] },
        { id: 'master-mapel', label: 'Mata Pelajaran', icon: '📚', roles: ['admin'] },
        { id: 'tahun-ajaran', label: 'Tahun Ajaran', icon: '📅', roles: ['admin'] }
      ]
    });

    menus.push({
      group: 'Akademik',
      roles: ['admin','guru_mapel','wali_kelas'],
      items: [
        { id: 'pemetaan-kelas-siswa', label: 'Pemetaan Kelas Siswa', icon: '👥', roles: ['admin'] },
        { id: 'mapping-teaching', label: 'Mapping Guru-Mapel', icon: '🔗', roles: ['admin'] },
        { id: 'mapping-wali', label: 'Mapping Wali Kelas', icon: '🔗', roles: ['admin'] },
        { id: 'mapping-pembina', label: 'Mapping Pembina Ekskul', icon: '🔗', roles: ['admin'] },
        { id: 'mapping-kokurikuler', label: 'Mapping Koordinator Kokurikuler', icon: '🔗', roles: ['admin'] },
        { id: 'tp', label: 'Tujuan Pembelajaran', icon: '🎯', roles: ['admin','guru_mapel'] },
        { id: 'nilai', label: 'Input Nilai', icon: '📝', roles: ['admin','guru_mapel'] },
        { id: 'kehadiran', label: 'Kehadiran', icon: '📋', roles: ['admin','wali_kelas'] },
        { id: 'catatan-wali', label: 'Catatan Wali', icon: '💬', roles: ['admin','wali_kelas'] },
        { id: 'monitoring-nilai', label: 'Monitoring Nilai', icon: '📊', roles: ['admin','wali_kelas','kepala_sekolah'] },
        { id: 'monitoring-deskripsi', label: 'Monitoring Deskripsi', icon: '🗒', roles: ['admin','wali_kelas','kepala_sekolah'] },
        { id: 'kenaikan', label: 'Kenaikan Kelas', icon: '⬆', roles: ['admin','wali_kelas'] }
      ]
    });

    menus.push({
      group: 'Ekstra & Kokurikuler',
      // ⚠️ HAPUS roles di level grup → biarkan item yang filter sendiri
      items: [
        { id: 'ekskul', label: 'Ekstrakurikuler', icon: '⚽', roles: ['admin','pembina_ekskul'] },
        { id: 'kokurikuler', label: 'Kokurikuler', icon: '🎨',
          roles: ['admin','guru_mapel','wali_kelas','koordinator_kokurikuler'] }
      ]
    });

    menus.push({
      group: 'Cetak',
      roles: ['admin','wali_kelas','kepala_sekolah'],
      items: [
        { id: 'cetak-rapor', label: 'Rapor', icon: '📄', roles: ['admin','wali_kelas','kepala_sekolah'] },
        { id: 'cetak-leger', label: 'Leger', icon: '📊', roles: ['admin','wali_kelas','kepala_sekolah'] },
        { id: 'cetak-buku-induk', label: 'Buku Induk', icon: '📘', roles: ['admin','wali_kelas','kepala_sekolah'] },
        { id: 'cetak-transkrip', label: 'Transkrip', icon: '📜', roles: ['admin','wali_kelas','kepala_sekolah'] }
      ]
    });

    menus.push({
      group: 'Arsip & Backup',
      roles: ['admin'],
      items: [
        { id: 'mutasi', label: 'Mutasi', icon: '↔', roles: ['admin'] },
        { id: 'alumni', label: 'Alumni', icon: '🎓', roles: ['admin'] },
        { id: 'backup', label: 'Backup Data', icon: '💾', roles: ['admin'] }
      ]
    });

    menus.push({
      group: 'Pengaturan',
      roles: ['admin'],
      items: [
        { id: 'pengaturan-cetak', label: 'Pengaturan Cetak', icon: '⚙', roles: ['admin'] },
        { id: 'audit', label: 'Audit Data', icon: '🔍', roles: ['admin'] }
      ]
    });

    return menus;
  }

  function renderSidebar() {
    const nav = qs('#sidebar-nav');
    if (!nav) return;
    const menus = buildMenu();
    let html = '';

    menus.forEach(function (group) {
      if (group.roles && !session.hasAnyRole(group.roles)) return;
      const items = group.items.filter(function (it) {
        return !it.roles || session.hasAnyRole(it.roles);
      });
      if (items.length === 0) return;

      html += '<div class="nav-group">';
      html += '<div class="nav-group-title">' + escapeHtml(group.group) + '</div>';
      items.forEach(function (it) {
        html += '<a href="#/' + it.id + '" class="nav-item" data-page="' + it.id + '" data-tooltip="' + escapeHtml(it.label) + '">' +
          '<span class="icon">' + it.icon + '</span>' +
          '<span>' + escapeHtml(it.label) + '</span></a>';
      });
      html += '</div>';
    });

    nav.innerHTML = html;
  }

  // ==================================================================
  // ROUTER
  // ==================================================================
  function getPageFromHash() {
    const hash = window.location.hash.replace(/^#\/?/, '');
    return hash || CONFIG.DEFAULT_PAGE;
  }

  function setActiveNav(page) {
    qsa('.nav-item').forEach(function (el) {
      if (el.getAttribute('data-page') === page) el.classList.add('active');
      else el.classList.remove('active');
    });
  }

  async function loadPage(page) {
    const loadSequence = ++pageLoadSequence;
    const container = qs('#page-content');
    if (!container) return;

    setActiveNav(page);
    container.innerHTML = '<div class="text-center" style="padding:60px;"><div class="loading loading-dark" style="width:32px;height:32px;border-width:3px;"></div></div>';

    // Update title
    const titleEl = qs('#page-title');
    if (titleEl) titleEl.textContent = formatPageTitle(page);

    // Map page → HTML file
    const fileMap = {
      'dashboard': 'dashboard.html',
      'maintenance': 'maintenance.html',
      'master-sekolah': 'master-sekolah.html',
      'master-kepsek': 'master-kepsek.html',
      'master-guru': 'master-guru.html',
      'master-siswa': 'master-siswa.html',
      'master-kelas': 'master-kelas.html',
      'master-mapel': 'master-mapel.html',
      'pemetaan-kelas-siswa': 'pemetaan-kelas-siswa.html',
      'mapping-teaching': 'mapping-teaching.html',
      'mapping-wali': 'mapping-wali.html',
      'mapping-pembina': 'mapping-pembina.html',
      'mapping-kokurikuler': 'mapping-kokurikuler.html',
      'tahun-ajaran': 'tahun-ajaran.html',
      'tp': 'tp.html',
      'nilai': 'nilai.html',
      'kehadiran': 'kehadiran.html',
      'catatan-wali': 'catatan-wali.html',
      'monitoring-nilai': 'monitoring-nilai.html',
      'monitoring-deskripsi': 'monitoring-deskripsi.html',
      'kenaikan': 'kenaikan.html',
      'ekskul': 'ekskul.html',
      'kokurikuler': 'kokurikuler.html',
      'cetak-rapor': 'cetak-rapor.html',
      'cetak-leger': 'cetak-leger.html',
      'cetak-buku-induk': 'cetak-buku-induk.html',
      'cetak-transkrip': 'cetak-transkrip.html',
      'mutasi': 'mutasi.html',
      'alumni': 'alumni.html',
      'backup': 'backup.html',
      'pengaturan-cetak': 'pengaturan-cetak.html',
      'profil': 'profil.html',
      'ganti-password': 'ganti-password.html',
      'audit': 'audit.html'
    };

    const file = fileMap[page];
    if (!file) {
      container.innerHTML = '<div class="card"><div class="card-body"><p class="text-muted">Halaman "' + escapeHtml(page) + '" belum tersedia.</p></div></div>';
      return;
    }

    try {
      const res = await fetch(CONFIG.PAGES_PATH + file + '?v=' + Date.now());
      if (loadSequence !== pageLoadSequence) return;
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const html = await res.text();
      if (loadSequence !== pageLoadSequence) return;
      container.innerHTML = html;

      // 1. Cek <script> tag di HTML yang baru di-inject dan eval manual
      //    (karena <script> via innerHTML tidak dieksekusi otomatis)
      const scripts = container.querySelectorAll('script');
      for (let i = 0; i < scripts.length; i++) {
        const oldScript = scripts[i];
        const newScript = document.createElement('script');
        if (oldScript.src) {
          newScript.src = oldScript.src;
        } else {
          newScript.textContent = oldScript.textContent;
        }
        oldScript.parentNode.replaceChild(newScript, oldScript);
      }

      // 2. Jalankan init function jika ada
      const initEl = container.querySelector('[data-init]');
      if (initEl) {
        const fnName = initEl.getAttribute('data-init');
        if (typeof window[fnName] === 'function') {
          try {
            await window[fnName]();
          } catch (e) {
            console.error('Init function error:', e);
            toast.error('Gagal inisialisasi halaman: ' + e.message);
          }
        } else {
          console.error('Init function not found:', fnName);
        }
      }
    } catch (e) {
      if (loadSequence !== pageLoadSequence) return;
      container.innerHTML =
        '<div class="card"><div class="card-body">' +
        '<p class="text-danger mb-2"><strong>Gagal memuat halaman</strong></p>' +
        '<p class="text-sm text-muted">File <code>' + CONFIG.PAGES_PATH + file + '</code> tidak ditemukan atau error.</p>' +
        '<p class="text-xs text-muted mt-2">' + escapeHtml(e.message) + '</p>' +
        '</div></div>';
    }
  }

  function formatPageTitle(page) {
    return page.split('-').map(function (s) {
      return s.charAt(0).toUpperCase() + s.slice(1);
    }).join(' ');
  }

  function navigate(page) {
    if (window.location.hash === '#/' + page) {
      loadPage(page);
    } else {
      window.location.hash = '#/' + page;
    }
  }

  function onHashChange() {
    if (!state.token) return; // login page handled separately
    const page = getPageFromHash();
    if (page !== state.activePage) {
      state.activePage = page;
      loadPage(page);
    }
    // Close sidebar di mobile
    const sidebar = qs('#sidebar');
    if (sidebar) {
      sidebar.classList.remove('open');
      const toggleBtn = qs('#btn-toggle-sidebar');
      const topbar = qs('.topbar');
      const isMobile = window.matchMedia
        ? window.matchMedia('(max-width: 768px)').matches
        : window.innerWidth <= 768;
      if (toggleBtn && isMobile) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Tampilkan menu');
      }
      if (topbar) topbar.classList.remove('sidebar-menu-open');
    }
  }

  // ==================================================================
  // INIT APP (setelah login)
  // ==================================================================
  async function checkAppVersionAndMaintenance() {
    // 1. Cek version
    try {
      const versionRes = await apiCall('getAppVersion', {}, undefined, 15000);
      if (versionRes.success) {
        const currentVersion = versionRes.data.version;
        const versionLabel = qs('#app-version');
        if (versionLabel && currentVersion) versionLabel.textContent = 'v' + currentVersion;
        const storedVersion = localStorage.getItem('erapor_app_version');
        if (storedVersion && storedVersion !== currentVersion) {
          localStorage.setItem('erapor_app_version', currentVersion);
          // Force reload untuk dapat versi terbaru
          window.location.reload(true);
          return;
        }
        localStorage.setItem('erapor_app_version', currentVersion);
      }
    } catch (e) {
      console.warn('Version check failed:', e);
    }
    
    // 2. Cek maintenance (hanya jika sudah login dan bukan admin)
    if (state.token && !session.hasRole('admin')) {
      try {
        const maintRes = await apiCall(
          'getMaintenanceStatus',
          {},
          undefined,
          15000
        );
        if (maintRes.success && maintRes.data.maintenance) {
          // Redirect ke halaman maintenance
          if (window.location.hash !== '#/maintenance') {
            window.location.hash = '#/maintenance';
          }
        }
      } catch (e) {
        console.warn('Maintenance check failed:', e);
      }
    }
  }

  async function initApp() {
    const tokenAtStartup = state.token;
    if (!tokenAtStartup) return;
    const container = qs('#page-content');
    if (container) {
      container.innerHTML =
        '<div class="text-center" style="padding:60px;">' +
        '<div class="loading loading-dark" style="width:32px;height:32px;border-width:3px;"></div>' +
        '<p class="text-muted mt-3">Memeriksa sesi dan menyiapkan aplikasi...</p></div>';
    }

    const sessionRes = await apiCall('checkSession', {}, undefined, 30000);
    if (!state.token || state.token !== tokenAtStartup) return;
    if (!sessionRes.success) {
      renderStartupError(sessionRes.message);
      return;
    }
    if (sessionRes.success && sessionRes.data && sessionRes.data.expires_at) {
      const expiresAt = Number(sessionRes.data.expires_at);
      if (Number.isFinite(expiresAt) && expiresAt > 0) {
        localStorage.setItem(CONFIG.SESSION_EXPIRES_KEY, String(expiresAt));
        scheduleSessionExpiry(expiresAt);
      }
    }

    // ===== CEK VERSION & MAINTENANCE =====
    await checkAppVersionAndMaintenance();
    // ===== AKHIR CEK =====
    
    // Render user info
    const user = session.getUser();
    
    // Restore sidebar collapse state
    if (localStorage.getItem('erapor_sidebar_collapsed') === '1') {
      document.body.classList.add('sidebar-collapsed');
    }
    const sidebarToggle = qs('#btn-toggle-sidebar');
    if (sidebarToggle) {
      const isMobile = window.matchMedia
        ? window.matchMedia('(max-width: 768px)').matches
        : window.innerWidth <= 768;
      const isExpanded = !isMobile && !document.body.classList.contains('sidebar-collapsed');
      sidebarToggle.setAttribute('aria-expanded', String(isExpanded));
      sidebarToggle.setAttribute('aria-label', isExpanded ? 'Sembunyikan menu' : 'Tampilkan menu');
    }
    
    if (user) {
      const avatarEl = qs('#user-avatar');
      const nameEl = qs('#user-name');
      if (avatarEl) avatarEl.textContent = (user.nama || '?').charAt(0).toUpperCase();
      if (nameEl) {
        const fullName = [user.gelar_depan, user.nama, user.gelar_belakang].filter(Boolean).join(' ').trim();
        nameEl.textContent = fullName;
      }
      
      // ===== TAMPILKAN TOGGLE MAINTENANCE UNTUK ADMIN =====
      if (session.hasRole('admin')) {
        const maintToggle = qs('#maintenance-toggle');
        if (maintToggle) {
          maintToggle.style.display = 'flex';
          const maintSwitch = qs('#maintenance-switch');
          // Load current status
          apiCall('getMaintenanceStatus', {}).then(function(res) {
            if (res.success) {
              maintSwitch.checked = res.data.maintenance;
            }
          });
          maintSwitch.addEventListener('change', function() {
            const newMode = maintSwitch.checked;
            apiCall('setMaintenanceMode', { maintenance: newMode }).then(function(res) {
              if (res.success) {
                App.toast.success(res.message);
              } else {
                App.toast.error(res.message);
                maintSwitch.checked = !maintSwitch.checked; // Revert
              }
            });
          });
        }
      }
      // ===== AKHIR TOGGLE MAINTENANCE =====
    }
    
    renderSidebar();
    
    // Init route
    window.addEventListener('hashchange', onHashChange);
    const page = getPageFromHash();
    state.activePage = page;
    await loadPage(page);
  }

  function renderStartupError(message) {
    const container = qs('#page-content');
    if (!container) return;
    container.innerHTML =
      '<div class="card"><div class="card-body text-center" style="padding:40px;">' +
      '<p class="text-danger mb-2"><strong>Aplikasi belum dapat disiapkan</strong></p>' +
      '<p class="text-sm text-muted">' + escapeHtml(message || 'Sesi belum dapat diverifikasi.') + '</p>' +
      '<button class="btn btn-primary mt-3" id="btn-retry-app-startup" type="button">Coba lagi</button>' +
      '</div></div>';
    qs('#btn-retry-app-startup').addEventListener('click', function () {
      initApp();
    });
  }

  // ==================================================================
  // BIND GLOBAL EVENTS (dipanggil dari index.html)
  // ==================================================================
  function bindGlobalEvents() {
    // Satu tombol untuk collapse desktop dan buka/tutup drawer mobile.
    const toggleBtn = qs('#btn-toggle-sidebar');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const sidebar = qs('#sidebar');
        const topbar = qs('.topbar');
        const isMobile = window.matchMedia
          ? window.matchMedia('(max-width: 768px)').matches
          : window.innerWidth <= 768;
        if (sidebar && isMobile) {
          const isOpen = sidebar.classList.toggle('open');
          if (topbar) topbar.classList.toggle('sidebar-menu-open', isOpen);
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
          toggleBtn.setAttribute('aria-label', isOpen ? 'Sembunyikan menu' : 'Tampilkan menu');
        } else if (sidebar) {
          sidebar.classList.remove('open');
          if (topbar) topbar.classList.remove('sidebar-menu-open');
          const isCollapsed = document.body.classList.toggle('sidebar-collapsed');
          localStorage.setItem('erapor_sidebar_collapsed', isCollapsed ? '1' : '0');
          toggleBtn.setAttribute('aria-label', isCollapsed ? 'Tampilkan menu' : 'Sembunyikan menu');
          toggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
        }
      });
    }
    // User dropdown
    const userBtn = qs('#btn-user-menu');
    const userMenu = qs('#user-dropdown-menu');
    if (userBtn && userMenu) {
      userBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        userMenu.classList.toggle('open');
      });
      document.addEventListener('click', function () {
        userMenu.classList.remove('open');
      });
    }

    // Logout
    const logoutBtn = qs('#btn-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async function () {
        const ok = await confirmDialog({
          title: 'Logout',
          message: 'Yakin ingin keluar dari aplikasi?',
          confirmText: 'Logout',
          type: 'warning'
        });
        if (!ok) return;
        await apiCall('logout', {});
        session.clear();
        window.location.href = './';
      });
    }
  }

  // ==================================================================
  // PAGE INIT HOOK
  // ==================================================================
  // Halaman bisa daftarkan function window.initPageXXX
  // untuk dipanggil setiap kali halaman dimuat.

  // ==================================================================
  // EXPORT GLOBAL API
  // ==================================================================
  window.App = {
    CONFIG: CONFIG,
    apiCall: apiCall,
    session: session,
    toast: toast,
    showModal: showModal,
    confirmDialog: confirmDialog,
    alertDialog: alertDialog,
    promptDialog: promptDialog,
    escapeHtml: escapeHtml,
    formatDate: formatDate,
    formatDateTime: formatDateTime,
    formatNumber: formatNumber,
    debounce: debounce,
    qs: qs,
    qsa: qsa,
    downloadBase64: downloadBase64,
    readFileAsBase64: readFileAsBase64,
    prepareSignatureImageUpload: prepareSignatureImageUpload,
    showLoading: showLoading,
    hideLoading: hideLoading,
    navigate: navigate,
    initApp: initApp,
    bindGlobalEvents: bindGlobalEvents,
    getState: function () { return state; }
  };

  // Alias pendek
  window.$ = qs;
  window.$$ = qsa;

})();