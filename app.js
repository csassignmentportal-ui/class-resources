// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
  fileTypes: {
    allowed: ['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.zip', '.txt', '.csv', '.xlsx', '.jpg', '.png'],
    maxSize: 50 * 1024 * 1024
  },
  filePreviews: {
    pdf: 'https://img.icons8.com/color/48/pdf.png',
    doc: 'https://img.icons8::color/48/word-document.png',
    docx: 'https://img.icons8::color/48/word-document.png',
    ppt: 'https://img.icons8::color/48/powerpoint.png',
    pptx: 'https://img.icons8::color/48/powerpoint.png',
    xlsx: 'https://img.icons8::color/48/excel.png',
    csv: 'https://img.icons8::color/48/csv.png',
    txt: 'https://img.icons8::color/48/notepad.png',
    zip: 'https://img.icons8::color/48/zip.png',
    jpg: 'https://img.icons8::color/48/jpeg.png',
    png: 'https://img.icons8::color/48/jpeg.png'
  }
};

// Courses with folders in resources/
const courses = [
  { id: 'math-103', name: 'MATH 103 Discrete Mathematics', code: 'MATH 103', resources: [] },
  { id: 'csns-141', name: 'CSNS 141 Digital Electronics', code: 'CSNS 141', resources: [] },
  { id: 'cssd-111', name: 'CSSD 111 Intro To Computer Science', code: 'CSSD 111', resources: [] },
  { id: 'math-105', name: 'MATH 105 Linear Algebra', code: 'MATH 105', resources: [] },
  { id: 'cssd-problem', name: 'CSSD Problem & Problem Solving', code: 'CSSD Problem', resources: [] },
  { id: 'gen-french', name: 'GEN Basic French 1', code: 'GEN French', resources: [] },
  { id: 'gen-comm', name: 'GEN Communication Skills 1', code: 'GEN Comm', resources: [] },
  { id: 'gtge-121', name: 'GTGE 121 Intro To Electronics', code: 'GTGE 121', resources: [] }
];

const state = {
  activeCourse: null,
  isAdmin: false,
  pendingUploads: [],
  user: null,
  isLoggedIn: false
};

let els = {};

// ============================================
// UTILITIES
// ============================================
const show = (el) => el && (el.hidden = false);
const hide = (el) => el && (el.hidden = true);

function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&')
    .replaceAll('<', '<')
    .replaceAll('>', '>')
    .replaceAll('"', '"')
    .replaceAll("'", '&#039;');
}

function getFileIcon(filename) {
  const ext = '.' + filename.split('.').pop().toLowerCase();
  return CONFIG.filePreviews[ext] || 'https://img.icons8::color/48/file-paper.png';
}

function isPdf(filename) {
  return '.' + filename.split('.').pop().toLowerCase() === '.pdf';
}

// ============================================
// TABS
// ============================================
function switchTab(tabName) {
  document.querySelectorAll('.tab-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabName);
  });
  document.querySelectorAll('.courses-section, .section').forEach(section => {
    section.style.display = (section.id === `${tabName}Section`) ? '' : 'none';
  });
}

// ============================================
// ADMIN TABS
// ============================================
function switchAdminTab(tabName) {
  document.querySelectorAll('.tab-button').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(p => {
    p.classList.toggle('active', p.dataset.tabContent === tabName);
  });
}

// ============================================
// LOGIN
// ============================================
function showLoginModal() {
  els.loginEmail.value = '';
  els.loginName.value = '';
  els.loginError.hidden = true;
  els.loginModal.showModal();
}

function hideLoginModal() {
  els.loginModal.close();
}

function processLogin(e) {
  e.preventDefault();
  const name = els.loginName.value.trim();
  const email = els.loginEmail.value.trim();

  if (!name || !email) {
    els.loginError.hidden = false;
    return;
  }

  state.user = { name, email };
  state.isLoggedIn = true;
  hideLoginModal();
  renderUserMenu();
}

function logout() {
  state.isLoggedIn = false;
  state.user = null;
  state.activeCourse = null;
  state.isAdmin = false;
  els.adminPanel.hidden = true;
  els.adminLoginToggle.textContent = '⚙️ Admin Login';
  renderUserMenu();
  hideResourceModal();
}

function renderUserMenu() {
  if (state.isLoggedIn) {
    els.userMenu.innerHTML = `
      <div class="user-avatar">${state.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}</div>
      <span class="user-name">${escapeHtml(state.user.name)}</span>
      <button class="logout-btn" title="Logout">⏎</button>
    `;
  } else {
    els.userMenu.innerHTML = `<button class="login-btn">Login</button>`;
  }
  document.querySelector('.login-btn')?.addEventListener('click', showLoginModal);
  document.querySelector('.logout-btn')?.addEventListener('click', logout);
}

// ============================================
// RENDER COURSES
// ============================================
function renderCourses() {
  const query = (els.searchInput?.value || '').toLowerCase().trim();
  const filtered = courses.filter(c =>
    c.name.toLowerCase().includes(query) ||
    c.code.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    els.coursesGrid.innerHTML = '<p class="no-courses">No courses match your search.</p>';
    return;
  }

  els.coursesGrid.innerHTML = filtered.map(course => {
    const totalSize = course.resources.reduce((s, r) => s + r.size, 0);
    return `
      <div class="course-card" data-course-id="${course.id}">
        <div class="course-icon">📘</div>
        <div class="course-name">${escapeHtml(course.name)}</div>
        <span class="course-code">${escapeHtml(course.code)}</span>
        <div class="course-stats">
          <span class="stat-item"><span>📄</span> ${course.resources.length} files</span>
          <span class="stat-item"><span>💾</span> ${formatFileSize(totalSize)}</span>
        </div>
      </div>
    `;
  }).join('');

  els.coursesGrid.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('click', () => openResourceModal(card.dataset.courseId));
  });
}

// ============================================
// RESOURCE MODAL
// ============================================
function openResourceModal(courseId) {
  const course = courses.find(c => c.id === courseId);
  if (!course) return;

  state.activeCourse = course;
  state.pendingUploads = [];

  els.modalTitle.textContent = course.name;
  els.modalDescription.textContent = `Course code: ${course.code} · Access and upload materials for ${course.name}`;
  els.uploadPreview.classList.remove('show');
  renderResourceList();

  els.resourceModal.showModal();
}

function renderResourceList() {
  const course = state.activeCourse;
  if (!course) return;

  if (course.resources.length === 0) {
    els.resourceList.innerHTML = '<p class="no-resources">No resources uploaded yet for this course.</p>';
    return;
  }

  els.resourceList.innerHTML = course.resources.map((resource, i) => {
    const isPdfFile = isPdf(resource.name);
    return `
      <div class="resource-item">
        <div class="resource-info">
          <img class="file-icon" src="${getFileIcon(resource.name)}" alt="${resource.name}">
          <div>
            <div class="resource-name">${escapeHtml(resource.name)}</div>
            <div class="resource-meta">${formatFileSize(resource.size)} • ${resource.uploaded}</div>
          </div>
          ${isPdfFile ? '<button class="preview-btn" title="Preview">👁️</button>' : ''}
        </div>
        <div class="resource-actions">
          <a href="resources/${course.id}/${encodeURIComponent(resource.name)}" class="download" download>Download</a>
          <a href="#" class="delete" data-idx="${i}">Delete</a>
        </div>
      </div>
    `;
  }).join('');

  els.resourceList.querySelectorAll('.delete').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const idx = parseInt(link.dataset.idx);
      const resource = course.resources[idx];
      if (confirm(`Delete "${resource.name}"?`)) {
        course.resources.splice(idx, 1);
        renderResourceList();
        renderCourses();
      }
    });
  });

  els.resourceList.querySelectorAll('.preview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      const idx = Array.from(els.resourceList.querySelectorAll('.resource-item')).indexOf(btn.closest('.resource-item'));
      openPreviewModal(course.id, course.resources[idx]);
    });
  });
}

// ============================================
// FILE PREVIEW MODAL
// ============================================
function openPreviewModal(courseId, resource) {
  els.previewTitle.textContent = escapeHtml(resource.name);
  els.previewCourse.textContent = courses.find(c => c.id === courseId)?.name || '';

  if (isPdf(resource.name)) {
    els.previewContent.innerHTML = `
      <iframe src="resources/${courseId}/${encodeURIComponent(resource.name)}" title="${resource.name}" class="pdf-viewer"></iframe>
    `;
  } else {
    els.previewContent.innerHTML = `
      <div class="preview-download">
        <div class="preview-icon">${getFileIcon(resource.name)}</div>
        <h3>${escapeHtml(resource.name)}</h3>
        <p>File size: ${formatFileSize(resource.size)}</p>
        <p>Course: ${courses.find(c => c.id === courseId)?.name || 'Unknown'}</p>
        <a href="resources/${courseId}/${encodeURIComponent(resource.name)}" class="preview-download-link" download>
          Download File →
        </a>
      </div>
    `;
  }

  els.previewModal.showModal();
}

// ============================================
// UPLOAD
// ============================================
function onFileSelected(e) {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;

  const valid = files.filter(f => {
    const ext = '.' + f.name.split('.').pop().toLowerCase();
    if (!CONFIG.fileTypes.allowed.includes(ext)) {
      alert(`"${f.name}" has an unsupported file type (${ext}).`);
      return false;
    }
    if (f.size > CONFIG.fileTypes.maxSize) {
      alert(`"${f.name}" exceeds the 50MB limit.`);
      return false;
    }
    return true;
  });

  state.pendingUploads = valid;
  const total = valid.reduce((s, f) => s + f.size, 0);
  els.uploadPreview.textContent = valid.length
    ? `${valid.length} file(s) selected · ${formatFileSize(total)} total. Click "Process Upload" to add.`
    : 'No valid files selected.';
  els.uploadPreview.classList.add('show');
}

function processUpload() {
  const course = state.activeCourse;
  if (!course) return;

  if (state.pendingUploads.length === 0) {
    alert('No files selected. Click "Upload Files" first.');
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  state.pendingUploads.forEach(file => {
    course.resources.push({
      name: file.name,
      size: file.size,
      uploaded: today
    });
  });

  state.pendingUploads = [];
  els.fileInput.value = '';
  els.uploadPreview.classList.remove('show');

  renderResourceList();
  renderCourses();
}

// ============================================
// ADMIN
// ============================================
function toggleAdminPanel() {
  state.isAdmin = !state.isAdmin;
  els.adminPanel.hidden = !state.isAdmin;
  if (state.isAdmin) loadResourceManager();
}

function loadResourceManager() {
  if (courses.every(c => c.resources.length === 0)) {
    els.resourceManager.innerHTML = '<p class="no-files">No files uploaded to any course yet.</p>';
    return;
  }

  els.resourceManager.innerHTML = courses
    .filter(c => c.resources.length > 0)
    .map(course => `
      <div class="manager-course">
        <h5>${escapeHtml(course.name)} (${course.code})</h5>
        <div class="resource-files">
          ${course.resources.map(r => `
            <span class="file-item">
              <img class="thumb" src="${getFileIcon(r.name)}" alt="${r.name}">
              ${escapeHtml(r.name)}
              <a href="resources/${course.id}/${encodeURIComponent(r.name)}" download title="Download">⤓</a>
            </span>
          `).join('')}
        </div>
      </div>
    `).join('');
}

function onAddCourseSubmit(e) {
  e.preventDefault();

  // Only admin can add courses
  if (!state.isAdmin) {
    alert('Only admin can add courses.');
    return;
  }

  const name = els.newCourseName.value.trim();
  const code = els.newCourseCode.value.trim().toUpperCase();

  if (!name || !code) return;

  if (courses.some(c => c.code.toUpperCase() === code)) {
    alert(`A course with code ${code} already exists.`);
    return;
  }

  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  courses.push({ id, name, code, resources: [] });

  els.newCourseName.value = '';
  els.newCourseCode.value = '';
  renderCourses();
  switchTab('courses');
  alert(`Course "${name}" (${code}) added! Create the folder resources/${id}/ and add files there.`);
}

// ============================================
// EVENT SETUP
// ============================================
function setupEventListeners() {
  // Public tabs
  document.querySelectorAll('.tab-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Admin tabs
  document.querySelectorAll('.tab-button').forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.dataset.tab));
  });

  // Search
  els.searchInput.addEventListener('input', () => renderCourses());

  // Modal
  document.querySelector('.modal-close').addEventListener('click', () => els.resourceModal.close());
  els.resourceModal.addEventListener('click', (e) => {
    if (e.target === els.resourceModal) els.resourceModal.close();
  });

  // Preview modal
  els.previewModal?.addEventListener('click', (e) => {
    if (e.target === els.previewModal) els.previewModal.close();
  });
  document.querySelector('.preview-close')?.addEventListener('click', () => els.previewModal.close());

  // Upload
  els.fileInput.addEventListener('change', onFileSelected);
  els.uploadBtn.addEventListener('click', processUpload);

  // Admin
  els.adminLoginToggle.addEventListener('click', () => els.adminLoginDialog.showModal());
  els.adminPanel.hidden = true;
  els.adminLoginForm.addEventListener('submit', processAdminLogin);
  els.adminLoginDialog.addEventListener('click', (e) => {
    if (e.target === els.adminLoginDialog) els.adminLoginDialog.close();
  });
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      els.adminLoginDialog.close();
      els.loginModal.close();
      els.previewModal.close();
      els.resourceModal.close();
    });
  });

  els.addCourseForm.addEventListener('submit', onAddCourseSubmit);
  els.saveSettingsBtn?.addEventListener('click', () => alert('Settings saved (session only).'));

  // Login modal
  els.loginModal.querySelector('form')?.addEventListener('submit', processLogin);
  els.loginModal.addEventListener('click', (e) => {
    if (e.target === els.loginModal) hideLoginModal();
  });
  document.querySelector('.login-close')?.addEventListener('click', hideLoginModal);
}

// Admin login (password: M1K3D0UG@$#)
function processAdminLogin(e) {
  e.preventDefault();
  const pwd = els.adminPassword.value;
  if (pwd === 'M1K3D0UG@$#') {
    els.adminLoginDialog.close();
    state.isAdmin = true;
    els.adminPanel.hidden = false;
    els.adminLoginToggle.textContent = '🔓 Admin Panel';
    loadResourceManager();
  } else {
    els.adminLoginError.hidden = false;
  }
}

// ============================================
// INIT
// ============================================
function initElements() {
  els = {
    searchInput: document.getElementById('courseSearch'),
    coursesGrid: document.getElementById('coursesGrid'),
    resourceModal: document.getElementById('resourceModal'),
    modalTitle: document.getElementById('modalTitle'),
    modalDescription: document.getElementById('modalDescription'),
    resourceList: document.getElementById('resourceList'),
    fileInput: document.getElementById('fileInput'),
    uploadBtn: document.getElementById('uploadBtn'),
    uploadPreview: document.getElementById('uploadPreview'),
    adminToggle: document.getElementById('adminToggle'),
    adminPanel: document.getElementById('adminPanel'),
    adminLoginToggle: document.getElementById('adminLoginToggle'),
    resourceManager: document.getElementById('resourceManager'),
    addCourseForm: document.getElementById('addCourseForm'),
    newCourseName: document.getElementById('newCourseName'),
    newCourseCode: document.getElementById('newCourseCode'),
    saveSettingsBtn: document.getElementById('saveSettingsBtn'),
    year: document.getElementById('year'),
    userMenu: document.getElementById('userMenu'),
    loginModal: document.getElementById('loginModal'),
    loginName: document.getElementById('loginName'),
    loginEmail: document.getElementById('loginEmail'),
    loginError: document.getElementById('loginError'),
    previewModal: document.getElementById('previewModal'),
    previewTitle: document.getElementById('previewTitle'),
    previewCourse: document.getElementById('previewCourse'),
    previewContent: document.getElementById('previewContent'),
    adminLoginDialog: document.getElementById('adminLoginDialog'),
    adminLoginForm: document.getElementById('adminLoginForm'),
    adminPassword: document.getElementById('adminPassword'),
    adminLoginError: document.getElementById('adminLoginError')
  };
}

function init() {
  initElements();
  els.year.textContent = new Date().getFullYear();
  renderUserMenu();
  renderCourses();
  setupEventListeners();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}