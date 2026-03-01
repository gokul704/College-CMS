// Comprehensive mock data for College Management System

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: "admin" | "student" | "faculty"
  phone?: string
  avatar?: string
  isActive: boolean
  createdAt: string
}

export interface Student extends User {
  studentId: string
  dateOfBirth: string
  address: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  enrollmentDate: string
  graduationDate?: string
  program: string
  department: string
  year: "Freshman" | "Sophomore" | "Junior" | "Senior" | "Graduate"
  gpa: number
  credits: number
  status: "active" | "inactive" | "graduated" | "suspended"
}

export interface Faculty extends User {
  facultyId: string
  department: string
  title: string
  office: string
  specialization: string[]
  hireDate: string
  courses: string[]
  officeHours: {
    day: string
    time: string
  }[]
}

export interface Course {
  id: string
  code: string
  title: string
  description: string
  credits: number
  department: string
  instructor: string
  semester: string
  year: number
  schedule: {
    day: string
    time: string
    room: string
  }[]
  maxStudents: number
  currentEnrollment: number
  prerequisites: string[]
  status: "scheduled" | "ongoing" | "completed" | "cancelled"
  syllabus?: string
}

export interface Department {
  id: string
  name: string
  code: string
  description: string
  head: string
  facultyCount: number
  studentCount: number
  programs: string[]
  established: string
}

export interface Enrollment {
  id: string
  studentId: string
  courseId: string
  semester: string
  year: number
  status: "registered" | "dropped" | "completed" | "failed"
  grade?: string
  attendance: number
  finalScore?: number
}

export interface Grade {
  id: string
  studentId: string
  courseId: string
  assignmentType: "assignment" | "quiz" | "midterm" | "final" | "project" | "participation"
  title: string
  maxPoints: number
  pointsEarned: number
  weight: number
  gradedDate: string
  feedback?: string
}

export interface Announcement {
  id: string
  title: string
  content: string
  author: string
  category: "general" | "academic" | "event" | "urgent"
  priority: "low" | "medium" | "high"
  targetAudience: "all" | "students" | "faculty" | "admin"
  publishDate: string
  expiryDate?: string
  attachments?: string[]
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  type: "academic" | "social" | "sports" | "meeting" | "holiday"
  organizer: string
  attendees?: string[]
  capacity?: number
  registrationRequired: boolean
}

// Mock Data Generation
export const mockUsers: User[] = [
  {
    id: "admin-001",
    email: "admin@college.edu",
    firstName: "System",
    lastName: "Administrator",
    role: "admin",
    phone: "555-0101",
    isActive: true,
    createdAt: "2023-01-15T00:00:00Z"
  },
  {
    id: "faculty-001",
    email: "sarah.smith@college.edu",
    firstName: "Sarah",
    lastName: "Smith",
    role: "faculty",
    phone: "555-0102",
    isActive: true,
    createdAt: "2022-08-20T00:00:00Z"
  },
  {
    id: "student-001",
    email: "alex.johnson@college.edu",
    firstName: "Alex",
    lastName: "Johnson",
    role: "student",
    phone: "555-0103",
    isActive: true,
    createdAt: "2023-09-01T00:00:00Z"
  }
]

export const mockStudents: Student[] = [
  {
    ...mockUsers[2],
    studentId: "STU2024001",
    dateOfBirth: "2002-05-15",
    address: "123 Main St, City, State 12345",
    emergencyContact: {
      name: "Mary Johnson",
      phone: "555-0104",
      relationship: "Mother"
    },
    enrollmentDate: "2023-09-01",
    program: "Computer Science",
    department: "Computer Science",
    year: "Junior",
    gpa: 3.75,
    credits: 87,
    status: "active"
  },
  {
    id: "student-002",
    email: "emily.davis@college.edu",
    firstName: "Emily",
    lastName: "Davis",
    role: "student",
    phone: "555-0105",
    studentId: "STU2024002",
    dateOfBirth: "2003-02-20",
    address: "456 Oak Ave, City, State 12346",
    emergencyContact: {
      name: "Robert Davis",
      phone: "555-0106",
      relationship: "Father"
    },
    enrollmentDate: "2023-09-01",
    program: "Business Administration",
    department: "Business",
    year: "Sophomore",
    gpa: 3.92,
    credits: 62,
    status: "active",
    isActive: true,
    createdAt: "2023-09-01T00:00:00Z"
  },
  {
    id: "student-003",
    email: "michael.chen@college.edu",
    firstName: "Michael",
    lastName: "Chen",
    role: "student",
    phone: "555-0107",
    studentId: "STU2024003",
    dateOfBirth: "2002-11-10",
    address: "789 Pine Rd, City, State 12347",
    emergencyContact: {
      name: "Lisa Chen",
      phone: "555-0108",
      relationship: "Sister"
    },
    enrollmentDate: "2022-09-01",
    program: "Mechanical Engineering",
    department: "Engineering",
    year: "Senior",
    gpa: 3.45,
    credits: 105,
    status: "active",
    isActive: true,
    createdAt: "2022-09-01T00:00:00Z"
  }
]

export const mockFaculty: Faculty[] = [
  {
    ...mockUsers[1],
    facultyId: "FAC2021001",
    department: "Computer Science",
    title: "Associate Professor",
    office: "Room 302, Building A",
    specialization: ["Data Structures", "Machine Learning", "Algorithms"],
    hireDate: "2020-08-15",
    courses: ["CS301", "CS401", "CS201"],
    officeHours: [
      { day: "Monday", time: "9:00 AM - 11:00 AM" },
      { day: "Wednesday", time: "9:00 AM - 11:00 AM" }
    ]
  },
  {
    id: "faculty-002",
    email: "robert.wilson@college.edu",
    firstName: "Robert",
    lastName: "Wilson",
    role: "faculty",
    phone: "555-0109",
    facultyId: "FAC2019001",
    department: "Mathematics",
    title: "Professor",
    office: "Room 205, Building B",
    specialization: ["Linear Algebra", "Calculus", "Statistics"],
    hireDate: "2019-08-20",
    courses: ["MATH205", "MATH301", "MATH401"],
    officeHours: [
      { day: "Tuesday", time: "2:00 PM - 4:00 PM" },
      { day: "Thursday", time: "2:00 PM - 4:00 PM" }
    ],
    isActive: true,
    createdAt: "2019-08-20T00:00:00Z"
  },
  {
    id: "faculty-003",
    email: "jennifer.brown@college.edu",
    firstName: "Jennifer",
    lastName: "Brown",
    role: "faculty",
    phone: "555-0110",
    facultyId: "FAC2020001",
    department: "English",
    title: "Assistant Professor",
    office: "Room 108, Building C",
    specialization: ["Academic Writing", "Literature", "Composition"],
    hireDate: "2020-08-10",
    courses: ["ENG102", "ENG201", "ENG301"],
    officeHours: [
      { day: "Monday", time: "1:00 PM - 3:00 PM" },
      { day: "Wednesday", time: "1:00 PM - 3:00 PM" }
    ],
    isActive: true,
    createdAt: "2020-08-10T00:00:00Z"
  }
]

export const mockCourses: Course[] = [
  {
    id: "course-001",
    code: "CS301",
    title: "Data Structures & Algorithms",
    description: "Advanced study of data structures including trees, graphs, and algorithm analysis.",
    credits: 4,
    department: "Computer Science",
    instructor: "Dr. Sarah Smith",
    semester: "Spring",
    year: 2024,
    schedule: [
      { day: "Monday", time: "2:00 PM - 3:15 PM", room: "Room 205" },
      { day: "Wednesday", time: "2:00 PM - 3:15 PM", room: "Room 205" },
      { day: "Friday", time: "2:00 PM - 2:50 PM", room: "Room 205" }
    ],
    maxStudents: 50,
    currentEnrollment: 45,
    prerequisites: ["CS201"],
    status: "ongoing"
  },
  {
    id: "course-002",
    code: "CS401",
    title: "Machine Learning",
    description: "Introduction to machine learning algorithms, neural networks, and deep learning.",
    credits: 4,
    department: "Computer Science",
    instructor: "Dr. Sarah Smith",
    semester: "Spring",
    year: 2024,
    schedule: [
      { day: "Tuesday", time: "10:00 AM - 11:15 AM", room: "Room 301" },
      { day: "Thursday", time: "10:00 AM - 11:15 AM", room: "Room 301" }
    ],
    maxStudents: 40,
    currentEnrollment: 32,
    prerequisites: ["CS301", "MATH205"],
    status: "ongoing"
  },
  {
    id: "course-003",
    code: "MATH205",
    title: "Linear Algebra",
    description: "Matrix theory, linear transformations, eigenvalues, and applications.",
    credits: 3,
    department: "Mathematics",
    instructor: "Prof. Robert Wilson",
    semester: "Spring",
    year: 2024,
    schedule: [
      { day: "Monday", time: "10:00 AM - 10:50 AM", room: "Room 105" },
      { day: "Wednesday", time: "10:00 AM - 10:50 AM", room: "Room 105" },
      { day: "Friday", time: "10:00 AM - 10:50 AM", room: "Room 105" }
    ],
    maxStudents: 60,
    currentEnrollment: 58,
    prerequisites: ["MATH101"],
    status: "ongoing"
  },
  {
    id: "course-004",
    code: "ENG102",
    title: "Academic Writing",
    description: "Develop advanced writing skills for academic and professional contexts.",
    credits: 3,
    department: "English",
    instructor: "Dr. Jennifer Brown",
    semester: "Spring",
    year: 2024,
    schedule: [
      { day: "Tuesday", time: "9:00 AM - 10:15 AM", room: "Room 108" },
      { day: "Thursday", time: "9:00 AM - 10:15 AM", room: "Room 108" }
    ],
    maxStudents: 25,
    currentEnrollment: 22,
    prerequisites: [],
    status: "ongoing"
  }
]

export const mockDepartments: Department[] = [
  {
    id: "dept-001",
    name: "Computer Science",
    code: "CS",
    description: "Department of Computer Science and Engineering",
    head: "Dr. Sarah Smith",
    facultyCount: 15,
    studentCount: 450,
    programs: ["Computer Science", "Software Engineering", "Data Science"],
    established: "1995"
  },
  {
    id: "dept-002",
    name: "Mathematics",
    code: "MATH",
    description: "Department of Mathematical Sciences",
    head: "Prof. Robert Wilson",
    facultyCount: 12,
    studentCount: 280,
    programs: ["Mathematics", "Applied Mathematics", "Statistics"],
    established: "1980"
  },
  {
    id: "dept-003",
    name: "English",
    code: "ENG",
    description: "Department of English Literature and Composition",
    head: "Dr. Jennifer Brown",
    facultyCount: 8,
    studentCount: 195,
    programs: ["English Literature", "Creative Writing", "Professional Writing"],
    established: "1975"
  },
  {
    id: "dept-004",
    name: "Business",
    code: "BUS",
    description: "School of Business Administration",
    head: "Dr. Michael Johnson",
    facultyCount: 20,
    studentCount: 620,
    programs: ["Business Administration", "Finance", "Marketing", "Management"],
    established: "1985"
  }
]

export const mockEnrollments: Enrollment[] = [
  {
    id: "enroll-001",
    studentId: "student-001",
    courseId: "course-001",
    semester: "Spring",
    year: 2024,
    status: "registered",
    attendance: 95,
    finalScore: 88
  },
  {
    id: "enroll-002",
    studentId: "student-001",
    courseId: "course-002",
    semester: "Spring",
    year: 2024,
    status: "registered",
    attendance: 92,
    finalScore: 91
  },
  {
    id: "enroll-003",
    studentId: "student-002",
    courseId: "course-003",
    semester: "Spring",
    year: 2024,
    status: "registered",
    attendance: 98,
    finalScore: 87
  },
  {
    id: "enroll-004",
    studentId: "student-003",
    courseId: "course-001",
    semester: "Spring",
    year: 2024,
    status: "registered",
    attendance: 89,
    finalScore: 85
  }
]

export const mockGrades: Grade[] = [
  {
    id: "grade-001",
    studentId: "student-001",
    courseId: "course-001",
    assignmentType: "midterm",
    title: "Midterm Exam",
    maxPoints: 100,
    pointsEarned: 88,
    weight: 25,
    gradedDate: "2024-03-10",
    feedback: "Good understanding of algorithms, needs improvement on graph theory."
  },
  {
    id: "grade-002",
    studentId: "student-001",
    courseId: "course-002",
    assignmentType: "assignment",
    title: "Neural Network Implementation",
    maxPoints: 50,
    pointsEarned: 45,
    weight: 15,
    gradedDate: "2024-03-08",
    feedback: "Excellent implementation, well-documented code."
  },
  {
    id: "grade-003",
    studentId: "student-002",
    courseId: "course-003",
    assignmentType: "quiz",
    title: "Quiz #3 - Eigenvalues",
    maxPoints: 30,
    pointsEarned: 26,
    weight: 10,
    gradedDate: "2024-03-05",
    feedback: "Good work, review matrix multiplication rules."
  }
]

export const mockAnnouncements: Announcement[] = [
  {
    id: "announce-001",
    title: "Spring Break Schedule",
    content: "The college will be closed for spring break from March 25 to April 2. All classes will resume on April 3.",
    author: "admin@college.edu",
    category: "general",
    priority: "high",
    targetAudience: "all",
    publishDate: "2024-03-01",
    expiryDate: "2024-04-05"
  },
  {
    id: "announce-002",
    title: "Registration for Fall 2024 Opens",
    content: "Course registration for Fall 2024 semester will open on April 15. Please meet with your advisors before registering.",
    author: "registrar@college.edu",
    category: "academic",
    priority: "medium",
    targetAudience: "students",
    publishDate: "2024-03-10",
    expiryDate: "2024-04-20"
  },
  {
    id: "announce-003",
    title: "Faculty Meeting - Curriculum Review",
    content: "Monthly faculty meeting to discuss curriculum updates and assessment strategies.",
    author: "dean@college.edu",
    category: "academic",
    priority: "medium",
    targetAudience: "faculty",
    publishDate: "2024-03-12"
  }
]

export const mockEvents: Event[] = [
  {
    id: "event-001",
    title: "Career Fair 2024",
    description: "Annual career fair with over 50 companies recruiting for internships and full-time positions.",
    date: "2024-04-15",
    time: "10:00 AM - 4:00 PM",
    location: "Main Gymnasium",
    type: "academic",
    organizer: "Career Services",
    capacity: 500,
    registrationRequired: true
  },
  {
    id: "event-002",
    title: "Spring Festival",
    description: "Student organization showcase and cultural performances.",
    date: "2024-04-20",
    time: "6:00 PM - 10:00 PM",
    location: "Campus Quad",
    type: "social",
    organizer: "Student Government",
    capacity: 1000,
    registrationRequired: false
  },
  {
    id: "event-003",
    title: "Research Symposium",
    description: "Undergraduate and graduate research presentations.",
    date: "2024-04-25",
    time: "1:00 PM - 5:00 PM",
    location: "Conference Center",
    type: "academic",
    organizer: "Research Office",
    capacity: 200,
    registrationRequired: true
  }
]

// Helper functions for data manipulation
export const getStudentById = (id: string): Student | undefined => 
  mockStudents.find(student => student.id === id)

export const getFacultyById = (id: string): Faculty | undefined => 
  mockFaculty.find(faculty => faculty.id === id)

export const getCourseById = (id: string): Course | undefined => 
  mockCourses.find(course => course.id === id)

export const getDepartmentById = (id: string): Department | undefined => 
  mockDepartments.find(dept => dept.id === id)

export const getStudentCourses = (studentId: string): Course[] => {
  const enrollments = mockEnrollments.filter(e => e.studentId === studentId)
  return mockCourses.filter(course => 
    enrollments.some(e => e.courseId === course.id)
  )
}

export const getFacultyCourses = (facultyId: string): Course[] => {
  const faculty = getFacultyById(facultyId)
  if (!faculty) return []
  return mockCourses.filter(course => course.instructor.includes(faculty.firstName + " " + faculty.lastName))
}

export const getCourseStudents = (courseId: string): Student[] => {
  const enrollments = mockEnrollments.filter(e => e.courseId === courseId)
  return mockStudents.filter(student => 
    enrollments.some(e => e.studentId === student.id)
  )
}

export const getStudentGrades = (studentId: string): Grade[] => 
  mockGrades.filter(grade => grade.studentId === studentId)

export const getCourseGrades = (courseId: string): Grade[] => 
  mockGrades.filter(grade => grade.courseId === courseId)
