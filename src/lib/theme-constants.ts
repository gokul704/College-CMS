// Theme constants for consistent Indian college theme
export const theme = {
  colors: {
    // Blue Theme Colors
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
    },
    secondary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
    },
    accent: {
      50: '#fefce8',
      100: '#fef9c3',
      200: '#fef08a',
      300: '#fde047',
      400: '#facc15',
      500: '#eab308',
      600: '#ca8a04',
      700: '#a16207',
      800: '#854d0e',
      900: '#713f12',
    }
  },
  gradients: {
    main: 'bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200',
    hero: 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600',
    card: 'bg-gradient-to-br from-white to-blue-50',
    button: 'bg-gradient-to-r from-blue-600 to-blue-700',
  },
  text: {
    primary: 'text-blue-900',
    secondary: 'text-blue-700',
    muted: 'text-blue-600',
    placeholder: 'text-blue-400',
    inverse: 'text-white',
  },
  borders: {
    primary: 'border-blue-200',
    focus: 'border-blue-500',
    hover: 'border-blue-300',
  },
  backgrounds: {
    primary: 'bg-blue-600',
    secondary: 'bg-blue-100',
    muted: 'bg-blue-50',
    white: 'bg-white',
    card: 'bg-white',
  }
}

// CSS class mappings
export const cssClasses = {
  // Text colors
  text: {
    primary: 'text-blue-900',
    secondary: 'text-blue-700',
    muted: 'text-blue-600',
    placeholder: 'text-blue-400',
    inverse: 'text-white',
  },
  // Background colors
  bg: {
    primary: 'bg-blue-600',
    secondary: 'bg-blue-100',
    muted: 'bg-blue-50',
    white: 'bg-white',
    card: 'bg-white',
    gradient: 'bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200',
  },
  // Border colors
  border: {
    primary: 'border-blue-200',
    focus: 'border-blue-500',
    hover: 'border-blue-300',
  },
  // Button variants
  button: {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-blue-100 hover:bg-blue-200 text-blue-800',
    outline: 'border-blue-300 bg-white text-blue-700 hover:bg-blue-50',
    ghost: 'hover:bg-blue-100 text-blue-700',
  },
  // Card styles
  card: {
    base: 'bg-white border-blue-200 shadow-lg',
    header: 'text-blue-900',
    description: 'text-blue-600',
    content: 'text-blue-800',
  },
  // Input styles
  input: {
    base: 'border-blue-300 bg-white text-blue-900 placeholder:text-blue-400 focus:border-blue-500 focus:ring-blue-500',
  },
  // Status colors
  status: {
    active: 'bg-blue-100 text-blue-800',
    inactive: 'bg-gray-100 text-gray-800',
    pending: 'bg-yellow-100 text-yellow-800',
    graduated: 'bg-green-100 text-green-800',
    suspended: 'bg-red-100 text-red-800',
    onLeave: 'bg-blue-100 text-blue-800'
  },
  // Year colors
  year: {
    '1-1': 'bg-slate-100 text-slate-800 border border-slate-200',
    '1-2': 'bg-blue-50 text-blue-800 border border-blue-200',
    '2-1': 'bg-blue-50 text-blue-800 border border-blue-200',
    '2-2': 'bg-indigo-50 text-indigo-800 border border-indigo-200',
    '3-1': 'bg-indigo-50 text-indigo-800 border border-indigo-200',
    '3-2': 'bg-violet-50 text-violet-800 border border-violet-200',
    '4-1': 'bg-violet-50 text-violet-800 border border-violet-200',
    '4-2': 'bg-purple-50 text-purple-800 border border-purple-200',
    'M.Tech': 'bg-amber-50 text-amber-800 border border-amber-200',
    'M.Sc': 'bg-amber-50 text-amber-800 border border-amber-200',
    'M.A': 'bg-amber-50 text-amber-800 border border-amber-200',
    'PhD': 'bg-emerald-50 text-emerald-800 border border-emerald-200'
  }
}

// Helper function to get status color
export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
    case 'paid':
    case 'approved':
    case 'completed':
      return cssClasses.status.active
    case 'inactive':
    case 'unpaid':
    case 'rejected':
      return cssClasses.status.inactive
    case 'pending':
    case 'processing':
      return cssClasses.status.pending
    case 'graduated':
    case 'passed out':
      return cssClasses.status.graduated
    case 'suspended':
      return cssClasses.status.suspended
    case 'on leave':
    case 'on-leave':
      return cssClasses.status.onLeave
    default:
      return cssClasses.status.inactive
  }
}

// Helper function to get year color
export const getYearColor = (year: string) => {
  return cssClasses.year[year as keyof typeof cssClasses.year] || 'bg-slate-100 text-slate-800 border border-slate-200'
}

// Component-specific styles
export const componentStyles = {
  // Admin dashboard styles
  adminDashboard: {
    header: 'text-blue-900',
    subheader: 'text-blue-700',
    cardTitle: 'text-blue-900',
    cardDescription: 'text-blue-600',
    statValue: 'text-blue-900',
    statLabel: 'text-blue-600',
    tableHeader: 'bg-blue-50 text-blue-900',
    tableRow: 'hover:bg-blue-50',
    buttonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
    buttonSecondary: 'bg-blue-100 hover:bg-blue-200 text-blue-800'
  },
  // Student dashboard styles
  studentDashboard: {
    header: 'text-blue-900',
    subheader: 'text-blue-700',
    cardTitle: 'text-blue-900',
    cardDescription: 'text-blue-600',
    infoValue: 'text-blue-900',
    infoLabel: 'text-blue-600',
    buttonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
    buttonSecondary: 'bg-blue-100 hover:bg-blue-200 text-blue-800'
  },
  // Faculty dashboard styles
  facultyDashboard: {
    header: 'text-blue-900',
    subheader: 'text-blue-700',
    cardTitle: 'text-blue-900',
    cardDescription: 'text-blue-600',
    statValue: 'text-blue-900',
    statLabel: 'text-blue-600',
    buttonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
    buttonSecondary: 'bg-blue-100 hover:bg-blue-200 text-blue-800'
  }
}
