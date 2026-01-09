export const APP_CONSTANTS = {
  // API Endpoints (for future backend integration)
  API_ENDPOINTS: {
    AUTH: '/api/auth',
    STUDENTS: '/api/students',
    TEACHERS: '/api/teachers',
    CLASSES: '/api/classes',
    ATTENDANCE: '/api/attendance',
    EXAMS: '/api/exams',
    FEES: '/api/fees',
    ANNOUNCEMENTS: '/api/announcements'
  },

  // Local Storage Keys
  STORAGE_KEYS: {
    CURRENT_USER: 'currentUser',
    AUTH_TOKEN: 'authToken',
    THEME: 'theme',
    LANGUAGE: 'language'
  },

  // Roles
  ROLES: {
    ADMIN: 'admin',
    TEACHER: 'teacher',
    STUDENT: 'student'
  },

  // Status Options
  STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    PENDING: 'pending',
    APPROVED: 'approved',
    REJECTED: 'rejected'
  },

  // Fee Types
  FEE_TYPES: [
    { value: 'tuition', label: 'Tuition Fee' },
    { value: 'exam', label: 'Exam Fee' },
    { value: 'library', label: 'Library Fee' },
    { value: 'transport', label: 'Transport Fee' },
    { value: 'other', label: 'Other Fee' }
  ],

  // Exam Types
  EXAM_TYPES: [
    { value: 'unit', label: 'Unit Test' },
    { value: 'midterm', label: 'Midterm Exam' },
    { value: 'final', label: 'Final Exam' }
  ],

  // Gender Options
  GENDER_OPTIONS: [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' }
  ],

  // Months
  MONTHS: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ],

  // Days
  DAYS: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],

  // Page Sizes
  PAGE_SIZES: [5, 10, 25, 50, 100],

  // File Upload Settings
  FILE_UPLOAD: {
    MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_FILE_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
    ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.pdf']
  },

  // Chart Colors
  CHART_COLORS: {
    PRIMARY: '#1976d2',
    SUCCESS: '#4caf50',
    WARNING: '#ff9800',
    DANGER: '#f44336',
    INFO: '#2196f3'
  },

  // Date Formats
  DATE_FORMATS: {
    DISPLAY: 'MMM dd, yyyy',
    INPUT: 'yyyy-MM-dd',
    TIME: 'HH:mm',
    DATE_TIME: 'MMM dd, yyyy HH:mm'
  },

  // Messages
  MESSAGES: {
    SUCCESS: {
      SAVE: 'Data saved successfully!',
      UPDATE: 'Data updated successfully!',
      DELETE: 'Data deleted successfully!',
      LOGIN: 'Login successful!',
      LOGOUT: 'Logout successful!'
    },
    ERROR: {
      GENERAL: 'An error occurred. Please try again.',
      NETWORK: 'Network error. Please check your connection.',
      VALIDATION: 'Please fill in all required fields correctly.',
      UNAUTHORIZED: 'You are not authorized to perform this action.'
    },
    CONFIRM: {
      DELETE: 'Are you sure you want to delete this item?',
      LOGOUT: 'Are you sure you want to logout?',
      CLOSE_ASSIGNMENT: 'Are you sure you want to close this assignment?'
    }
  }
};