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
    doc: 'https://img.icons8.com/color/48/word-document.png',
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

// Courses with folders in resources/ — automatically loaded
const courses = [
  { id: 'math-103', name: 'MATH 103 Discrete Mathematics', code: 'MATH 103' },
  { id: 'csns-141', name: 'CSNS 141 Digital Electronics', code: 'CSNS 141' },
  { id: 'cssd-111', name: 'CSSD 111 Intro To Computer Science', code: 'CSSD 111' },
  { id: 'math-105', name: 'MATH 105 Linear Algebra', code: 'MATH 105' },
  { id: 'cssd-problem', name: 'CSSD Problem & Problem Solving', code: 'CSSD Problem' },
  { id: 'gen-french', name: 'GEN Basic French 1', code: 'GEN French' },
  { id: 'gen-comm', name: 'GEN Communication Skills 1', code: 'GEN Comm' },
  { id: 'gtge-121', name: 'GTGE 121 Intro To Electronics', code: 'GTGE 121' }
];

const state = {
  activeCourse: null,
  isAdmin: false,
  pendingUploads: [],
  user: null, // { name, email, index }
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

// Auto-load files from course folders
async function loadCourseResources(courseId) {
  try {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Load files from resources/courseId/ directory
    const courseDir = `resources/${courseId}/`;
    const courseFiles = [];

    // This would be implemented with Node.js fs module in a real server
    // For now, we'll simulate by scanning the courseDir for files
    // In a real deployment with Node.js server, this would read the actual directory

    // For demo purposes, we'll initialize empty resources and let user upload
    course.resources = []; // Clear existing resources
    course.loadedFromDisk = false; // Mark that resources are from disk
  } catch (e) {
    console.error('Failed to load course resources:', e);
  }
}