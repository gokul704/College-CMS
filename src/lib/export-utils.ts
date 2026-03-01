// Export and Add Functionality Utilities

export interface ExportData {
  headers: string[]
  data: any[][]
  filename: string
  type: 'csv' | 'excel' | 'pdf'
}

// Export to CSV
export const exportToCSV = (data: ExportData) => {
  const csvContent = [
    data.headers.join(','),
    ...data.data.map(row => row.join(','))
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', `${data.filename}.csv`)
  link.style.visibility = 'hidden'
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Export to Excel (simplified CSV format)
export const exportToExcel = (data: ExportData) => {
  // For now, we'll use CSV format as Excel can open it
  // In production, you'd use a library like xlsx
  exportToCSV({ ...data, filename: `${data.filename}.xlsx` })
}

// Export to PDF (simplified - opens print dialog)
export const exportToPDF = (data: ExportData) => {
  const printContent = `
    <html>
      <head>
        <title>${data.filename}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
          h1 { color: #ea580c; }
        </style>
      </head>
      <body>
        <h1>${data.filename}</h1>
        <table>
          <thead>
            <tr>${data.headers.map(h => `<th>${h}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${data.data.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </body>
    </html>
  `
  
  const printWindow = window.open('', '_blank')
  if (printWindow) {
    printWindow.document.write(printContent)
    printWindow.document.close()
    printWindow.focus()
    printWindow.print()
    printWindow.close()
  }
}

// Generic export handler
export const handleExport = (type: 'csv' | 'excel' | 'pdf', data: ExportData) => {
  switch (type) {
    case 'csv':
      exportToCSV(data)
      break
    case 'excel':
      exportToExcel(data)
      break
    case 'pdf':
      exportToPDF(data)
      break
    default:
      console.error('Unsupported export type')
  }
}

// Add functionality utilities
export interface AddModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  title: string
  fields: FormField[]
}

export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'number' | 'select' | 'date' | 'textarea'
  required?: boolean
  options?: string[]
  placeholder?: string
}

// Generic add handler
export const handleAdd = (type: string, data: any) => {
  console.log(`Adding new ${type}:`, data)
  // In production, this would make an API call
  // For now, we'll just log it
  return Promise.resolve({ success: true, data })
}

// Student specific export
export const exportStudentsData = (students: any[]) => {
  const headers = ['Student ID', 'Name', 'Email', 'Roll Number', 'Year', 'Department', 'CGPA', 'Status']
  const data = students.map(student => [
    student.studentId,
    `${student.firstName} ${student.lastName}`,
    student.email,
    student.rollNumber,
    student.year,
    student.department,
    student.cgpa,
    student.status
  ])
  
  return {
    headers,
    data,
    filename: 'students_report',
    type: 'csv' as const
  }
}

// Faculty specific export
export const exportFacultyData = (faculty: any[]) => {
  const headers = ['Faculty ID', 'Name', 'Email', 'Department', 'Designation', 'Experience', 'Courses']
  const data = faculty.map(fac => [
    fac.facultyId,
    `${fac.firstName} ${fac.lastName}`,
    fac.email,
    fac.department,
    fac.designation,
    fac.experience,
    fac.courses?.join(', ') || 'N/A'
  ])
  
  return {
    headers,
    data,
    filename: 'faculty_report',
    type: 'csv' as const
  }
}

// Course specific export
export const exportCoursesData = (courses: any[]) => {
  const headers = ['Course Code', 'Title', 'Credits', 'Department', 'Instructor', 'Semester', 'Status']
  const data = courses.map(course => [
    course.code,
    course.title,
    course.credits,
    course.department,
    course.instructor,
    course.semester,
    course.status
  ])
  
  return {
    headers,
    data,
    filename: 'courses_report',
    type: 'csv' as const
  }
}

// Grades specific export
export const exportGradesData = (grades: any[]) => {
  const headers = ['Student ID', 'Course Code', 'Assessment Type', 'Max Marks', 'Obtained Marks', 'Grade', 'Date']
  const data = grades.map(grade => [
    grade.studentId,
    grade.courseId,
    grade.assessmentType,
    grade.maxMarks,
    grade.marksObtained,
    grade.grade || 'N/A',
    grade.gradedDate
  ])
  
  return {
    headers,
    data,
    filename: 'grades_report',
    type: 'csv' as const
  }
}

// Show notification
export const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
  // Create notification element
  const notification = document.createElement('div')
  notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 ${
    type === 'success' ? 'bg-green-500 text-white' :
    type === 'error' ? 'bg-red-500 text-white' :
    'bg-blue-500 text-white'
  }`
  notification.innerHTML = `
    <div class="flex items-center">
      <span class="mr-2">${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
      <span>${message}</span>
    </div>
  `
  
  document.body.appendChild(notification)
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.remove()
  }, 3000)
}

// Print functionality
export const handlePrint = (elementId: string) => {
  const element = document.getElementById(elementId)
  if (element) {
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Print Report</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              @media print { body { margin: 0; } }
            </style>
          </head>
          <body>
            ${element.innerHTML}
          </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.focus()
      printWindow.print()
      printWindow.close()
    }
  }
}
