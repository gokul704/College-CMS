// Comprehensive CSS fixes for all pages to ensure consistent Indian theme

export const fixPageCSS = (pageType: 'admin' | 'student' | 'faculty') => {
  const fixes = {
    admin: {
      // Header styles
      header: {
        title: 'text-3xl font-bold text-orange-900',
        description: 'mt-2 text-orange-700',
      },
      // Stats cards
      statsCard: {
        title: 'text-sm font-medium text-orange-600',
        value: 'text-2xl font-bold text-orange-900',
        description: 'text-xs text-orange-500',
      },
      // Table styles
      table: {
        header: 'text-orange-900 font-medium',
        cell: 'text-orange-800',
        muted: 'text-orange-600',
      },
      // Input styles
      input: 'border-orange-300 bg-white text-orange-900 placeholder:text-orange-400 focus:border-orange-500 focus:ring-orange-500',
      // Button styles
      button: {
        primary: 'bg-orange-600 hover:bg-orange-700 text-white',
        secondary: 'border-orange-300 bg-white text-orange-700 hover:bg-orange-50',
        ghost: 'text-orange-700 hover:bg-orange-100',
        danger: 'text-red-600 hover:bg-red-100',
      },
      // Card styles
      card: 'bg-white border-orange-200 shadow-lg',
    },
    student: {
      header: {
        title: 'text-3xl font-bold text-orange-900',
        description: 'mt-2 text-orange-700',
      },
      card: {
        title: 'text-lg font-semibold text-orange-900',
        description: 'text-orange-600',
        value: 'text-2xl font-bold text-orange-900',
        label: 'text-sm font-medium text-orange-800',
      },
      button: {
        primary: 'bg-orange-600 hover:bg-orange-700 text-white',
        secondary: 'border-orange-300 bg-white text-orange-700 hover:bg-orange-50',
        ghost: 'text-orange-700 hover:bg-orange-100',
      },
    },
    faculty: {
      header: {
        title: 'text-3xl font-bold text-orange-900',
        description: 'mt-2 text-orange-700',
      },
      card: {
        title: 'text-lg font-semibold text-orange-900',
        description: 'text-orange-600',
        value: 'text-2xl font-bold text-orange-900',
      },
      button: {
        primary: 'bg-orange-600 hover:bg-orange-700 text-white',
        secondary: 'border-orange-300 bg-white text-orange-700 hover:bg-orange-50',
        ghost: 'text-orange-700 hover:bg-orange-100',
      },
    }
  }

  return fixes[pageType]
}

// Status color mappings
export const statusColors = {
  student: {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    graduated: 'bg-blue-100 text-blue-800',
    suspended: 'bg-red-100 text-red-800',
  },
  course: {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    completed: 'bg-blue-100 text-blue-800',
    dropped: 'bg-red-100 text-red-800',
  },
  grade: {
    excellent: 'bg-green-100 text-green-800',
    good: 'bg-blue-100 text-blue-800',
    average: 'bg-yellow-100 text-yellow-800',
    poor: 'bg-red-100 text-red-800',
  },
  payment: {
    paid: 'bg-green-100 text-green-800',
    partial: 'bg-yellow-100 text-yellow-800',
    pending: 'bg-red-100 text-red-800',
    overdue: 'bg-red-100 text-red-800',
  }
}

// Year color mappings for Indian semester system
export const yearColors = {
  '1-1': 'bg-blue-100 text-blue-800',
  '1-2': 'bg-blue-200 text-blue-900',
  '2-1': 'bg-green-100 text-green-800',
  '2-2': 'bg-green-200 text-green-900',
  '3-1': 'bg-purple-100 text-purple-800',
  '3-2': 'bg-purple-200 text-purple-900',
  '4-1': 'bg-orange-100 text-orange-800',
  '4-2': 'bg-orange-200 text-orange-900',
  'M.Tech': 'bg-red-100 text-red-800',
  'M.Sc': 'bg-indigo-100 text-indigo-800',
  'M.A': 'bg-pink-100 text-pink-800',
  'PhD': 'bg-gray-100 text-gray-800',
}

// Helper functions
export const getStatusColor = (status: string, type: keyof typeof statusColors = 'student') => {
  const map = statusColors[type] as Record<string, string>
  return (map && map[status]) || statusColors.student.inactive
}

export const getYearColor = (year: string) => {
  return yearColors[year as keyof typeof yearColors] || statusColors.student.inactive
}

export const getCGPAColor = (cgpa: number) => {
  if (cgpa >= 8) return 'text-green-600'
  if (cgpa >= 6) return 'text-yellow-600'
  return 'text-red-600'
}

// Common CSS classes for consistent styling
export const commonClasses = {
  // Layout
  pageContainer: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  sectionPadding: 'py-6',
  
  // Typography
  pageTitle: 'text-3xl font-bold text-orange-900',
  pageDescription: 'mt-2 text-orange-700',
  cardTitle: 'text-lg font-semibold text-orange-900',
  cardDescription: 'text-orange-600',
  
  // Forms
  input: 'border-orange-300 bg-white text-orange-900 placeholder:text-orange-400 focus:border-orange-500 focus:ring-orange-500',
  label: 'text-sm font-medium text-orange-800',
  select: 'px-3 py-2 border border-orange-300 rounded-md text-sm bg-white text-orange-900',
  
  // Buttons
  buttonPrimary: 'bg-orange-600 hover:bg-orange-700 text-white',
  buttonSecondary: 'border-orange-300 bg-white text-orange-700 hover:bg-orange-50',
  buttonGhost: 'text-orange-700 hover:bg-orange-100',
  buttonDanger: 'text-red-600 hover:bg-red-100',
  
  // Cards
  card: 'bg-white border-orange-200 shadow-lg',
  cardHeader: 'text-orange-900',
  cardContent: 'text-orange-800',
  
  // Tables
  tableHeader: 'text-orange-900 font-medium',
  tableCell: 'text-orange-800',
  tableMuted: 'text-orange-600',
  
  // Status indicators
  statusActive: 'bg-green-100 text-green-800',
  statusInactive: 'bg-gray-100 text-gray-800',
  statusPending: 'bg-yellow-100 text-yellow-800',
  statusError: 'bg-red-100 text-red-800',
  
  // Icons
  iconPrimary: 'text-orange-600',
  iconSecondary: 'text-orange-400',
  iconMuted: 'text-orange-300',
}

// Export all for easy importing
export default {
  fixPageCSS,
  statusColors,
  yearColors,
  getStatusColor,
  getYearColor,
  getCGPAColor,
  commonClasses,
}
