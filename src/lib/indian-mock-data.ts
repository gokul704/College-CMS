// Indian College Management System Mock Data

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
  rollNumber: string
  dateOfBirth: string
  address: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  admissionDate: string
  program: string
  department: string
  year: "1-1" | "1-2" | "2-1" | "2-2" | "3-1" | "3-2" | "4-1" | "4-2" | "M.Tech" | "M.Sc" | "M.A" | "PhD"
  cgpa: number
  sgpa: number[]
  totalCredits: number
  backlogSubjects: string[]
  status: "active" | "inactive" | "passed out" | "suspended"
  aadhaarNumber?: string
  bloodGroup?: string
  category?: "General" | "OBC" | "SC" | "ST" | "EWS"
}

export interface Faculty extends User {
  facultyId: string
  department: string
  designation: string
  specialization: string[]
  qualification: string[]
  experience: number
  panNumber?: string
  aadhaarNumber?: string
  courses: string[]
  officeHours: {
    day: string
    time: string
  }[]
  researchArea?: string
  publications?: number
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
  academicYear: string
  type: "theory" | "lab" | "elective" | "core"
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
  creditsTheory?: number
  creditsLab?: number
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
  naacAccreditation?: string
  aicteApproval?: boolean
}

export interface Enrollment {
  id: string
  studentId: string
  courseId: string
  semester: string
  academicYear: string
  status: "registered" | "dropped" | "completed" | "failed"
  internalMarks?: number
  externalMarks?: number
  totalMarks?: number
  grade?: string
  attendance: number
}

export interface Grade {
  id: string
  studentId: string
  courseId: string
  assessmentType: "internal" | "external" | "assignment" | "quiz" | "midsem" | "endsem" | "practical" | "project"
  title: string
  maxMarks: number
  marksObtained: number
  weightage: number
  gradedDate: string
  feedback?: string
}

export interface Announcement {
  id: string
  title: string
  content: string
  author: string
  category: "general" | "academic" | "examination" | "placement" | "holiday" | "urgent"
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
  type: "academic" | "cultural" | "sports" | "technical" | "placement" | "holiday"
  organizer: string
  attendees?: string[]
  capacity?: number
  registrationRequired: boolean
}

// Indian Mock Data Generation
export const indianUsers: User[] = [
  {
    id: "admin-001",
    email: "principal@college.edu",
    firstName: "Dr. Rajesh",
    lastName: "Kumar",
    role: "admin",
    phone: "+91-9876543210",
    isActive: true,
    createdAt: "2023-01-15T00:00:00Z"
  },
  {
    id: "faculty-001",
    email: "priya.sharma@college.edu",
    firstName: "Priya",
    lastName: "Sharma",
    role: "faculty",
    phone: "+91-9876543211",
    isActive: true,
    createdAt: "2022-08-20T00:00:00Z"
  },
  {
    id: "student-001",
    email: "rahul.patel@college.edu",
    firstName: "Rahul",
    lastName: "Patel",
    role: "student",
    phone: "+91-9876543212",
    isActive: true,
    createdAt: "2023-08-01T00:00:00Z"
  }
]

export const indianStudents: Student[] = [
  {
    ...indianUsers[2],
    studentId: "STU2024001",
    rollNumber: "21CS001",
    dateOfBirth: "2003-05-15",
    address: "123, MG Road, Bangalore, Karnataka - 560001",
    emergencyContact: {
      name: "Amit Patel",
      phone: "+91-9876543213",
      relationship: "Father"
    },
    admissionDate: "2021-08-01",
    program: "B.E. Computer Science and Engineering",
    department: "Computer Science and Engineering",
    year: "3-1",
    cgpa: 8.75,
    sgpa: [8.2, 8.5, 8.8, 9.1],
    totalCredits: 120,
    backlogSubjects: [],
    status: "active",
    aadhaarNumber: "123456789012",
    bloodGroup: "O+",
    category: "General"
  },
  {
    id: "student-002",
    email: "ananya.reddy@college.edu",
    firstName: "Ananya",
    lastName: "Reddy",
    role: "student",
    phone: "+91-9876543214",
    studentId: "STU2024002",
    rollNumber: "21EC002",
    dateOfBirth: "2004-02-20",
    address: "456, Brigade Road, Bangalore, Karnataka - 560025",
    emergencyContact: {
      name: "Suresh Reddy",
      phone: "+91-9876543215",
      relationship: "Father"
    },
    admissionDate: "2021-08-01",
    program: "B.E. Electronics and Communication",
    department: "Electronics and Communication Engineering",
    year: "3-2",
    cgpa: 9.12,
    sgpa: [8.8, 9.0, 9.2, 9.5],
    totalCredits: 118,
    backlogSubjects: [],
    status: "active",
    aadhaarNumber: "234567890123",
    bloodGroup: "B+",
    category: "OBC",
    isActive: true,
    createdAt: "2021-08-01T00:00:00Z"
  },
  {
    id: "student-003",
    email: "vijay.kumar@college.edu",
    firstName: "Vijay",
    lastName: "Kumar",
    role: "student",
    phone: "+91-9876543216",
    studentId: "STU2024003",
    rollNumber: "20ME003",
    dateOfBirth: "2002-11-10",
    address: "789, CMH Road, Bangalore, Karnataka - 560038",
    emergencyContact: {
      name: "Ramesh Kumar",
      phone: "+91-9876543217",
      relationship: "Father"
    },
    admissionDate: "2020-08-01",
    program: "B.E. Mechanical Engineering",
    department: "Mechanical Engineering",
    year: "4-1",
    cgpa: 8.45,
    sgpa: [8.0, 8.3, 8.5, 8.8, 8.6],
    totalCredits: 160,
    backlogSubjects: ["Applied Thermodynamics"],
    status: "active",
    aadhaarNumber: "345678901234",
    bloodGroup: "A+",
    category: "General",
    isActive: true,
    createdAt: "2020-08-01T00:00:00Z"
  }
]

export const indianFaculty: Faculty[] = [
  {
    ...indianUsers[1],
    facultyId: "FAC2021001",
    department: "Computer Science and Engineering",
    designation: "Associate Professor",
    specialization: ["Data Structures", "Machine Learning", "Algorithms", "Database Systems"],
    qualification: ["B.E.", "M.Tech", "PhD"],
    experience: 12,
    courses: ["CS301", "CS401", "CS201"],
    officeHours: [
      { day: "Monday", time: "9:00 AM - 11:00 AM" },
      { day: "Wednesday", time: "9:00 AM - 11:00 AM" }
    ],
    researchArea: "Artificial Intelligence and Machine Learning",
    publications: 25
  },
  {
    id: "faculty-002",
    email: "suresh.iyer@college.edu",
    firstName: "Suresh",
    lastName: "Iyer",
    role: "faculty",
    phone: "+91-9876543218",
    facultyId: "FAC2019001",
    department: "Mathematics",
    designation: "Professor",
    specialization: ["Linear Algebra", "Calculus", "Statistics", "Numerical Methods"],
    qualification: ["M.Sc", "M.Phil", "PhD"],
    experience: 18,
    courses: ["MATH205", "MATH301", "MATH401"],
    officeHours: [
      { day: "Tuesday", time: "2:00 PM - 4:00 PM" },
      { day: "Thursday", time: "2:00 PM - 4:00 PM" }
    ],
    researchArea: "Applied Mathematics",
    publications: 32,
    isActive: true,
    createdAt: "2019-08-20T00:00:00Z"
  },
  {
    id: "faculty-003",
    email: "deepa.nair@college.edu",
    firstName: "Deepa",
    lastName: "Nair",
    role: "faculty",
    phone: "+91-9876543219",
    facultyId: "FAC2020001",
    department: "Electronics and Communication",
    designation: "Assistant Professor",
    specialization: ["Digital Electronics", "VLSI Design", "Embedded Systems", "Signal Processing"],
    qualification: ["B.E.", "M.Tech"],
    experience: 6,
    courses: ["EC301", "EC401", "EC201"],
    officeHours: [
      { day: "Monday", time: "1:00 PM - 3:00 PM" },
      { day: "Wednesday", time: "1:00 PM - 3:00 PM" }
    ],
    researchArea: "VLSI Design",
    publications: 8,
    isActive: true,
    createdAt: "2020-08-10T00:00:00Z"
  }
]

export const indianCourses: Course[] = [
  {
    id: "course-001",
    code: "CS301",
    title: "Data Structures and Algorithms",
    description: "Study of fundamental data structures including arrays, linked lists, trees, graphs and algorithm analysis techniques.",
    credits: 4,
    creditsTheory: 3,
    creditsLab: 1,
    department: "Computer Science and Engineering",
    instructor: "Dr. Priya Sharma",
    semester: "5th Semester",
    academicYear: "2023-24",
    type: "core",
    schedule: [
      { day: "Monday", time: "10:00 AM - 11:00 AM", room: "CS Lab-1" },
      { day: "Monday", time: "2:00 PM - 3:30 PM", room: "Classroom-205" },
      { day: "Wednesday", time: "2:00 PM - 3:30 PM", room: "Classroom-205" },
      { day: "Friday", time: "2:00 PM - 3:00 PM", room: "CS Lab-1" }
    ],
    maxStudents: 60,
    currentEnrollment: 58,
    prerequisites: ["CS201"],
    status: "ongoing"
  },
  {
    id: "course-002",
    code: "CS401",
    title: "Machine Learning and AI",
    description: "Introduction to machine learning algorithms, neural networks, deep learning and artificial intelligence applications.",
    credits: 4,
    creditsTheory: 3,
    creditsLab: 1,
    department: "Computer Science and Engineering",
    instructor: "Dr. Priya Sharma",
    semester: "7th Semester",
    academicYear: "2023-24",
    type: "elective",
    schedule: [
      { day: "Tuesday", time: "10:00 AM - 11:00 AM", room: "AI Lab" },
      { day: "Tuesday", time: "2:00 PM - 3:30 PM", room: "Classroom-301" },
      { day: "Thursday", time: "2:00 PM - 3:30 PM", room: "Classroom-301" }
    ],
    maxStudents: 40,
    currentEnrollment: 38,
    prerequisites: ["CS301", "MATH205"],
    status: "ongoing"
  },
  {
    id: "course-003",
    code: "MATH205",
    title: "Discrete Mathematics",
    description: "Mathematical logic, set theory, combinatorics, graph theory and their applications in computer science.",
    credits: 4,
    creditsTheory: 4,
    creditsLab: 0,
    department: "Mathematics",
    instructor: "Prof. Suresh Iyer",
    semester: "3rd Semester",
    academicYear: "2023-24",
    type: "core",
    schedule: [
      { day: "Monday", time: "9:00 AM - 10:00 AM", room: "Classroom-105" },
      { day: "Wednesday", time: "9:00 AM - 10:00 AM", room: "Classroom-105" },
      { day: "Friday", time: "9:00 AM - 10:00 AM", room: "Classroom-105" }
    ],
    maxStudents: 120,
    currentEnrollment: 115,
    prerequisites: [],
    status: "ongoing"
  },
  {
    id: "course-004",
    code: "EC301",
    title: "Digital Signal Processing",
    description: "Fundamentals of digital signal processing, Fourier transforms, digital filters and signal analysis.",
    credits: 4,
    creditsTheory: 3,
    creditsLab: 1,
    department: "Electronics and Communication",
    instructor: "Dr. Deepa Nair",
    semester: "5th Semester",
    academicYear: "2023-24",
    type: "core",
    schedule: [
      { day: "Tuesday", time: "9:00 AM - 10:00 AM", room: "DSP Lab" },
      { day: "Tuesday", time: "11:00 AM - 12:30 PM", room: "Classroom-108" },
      { day: "Thursday", time: "11:00 AM - 12:30 PM", room: "Classroom-108" }
    ],
    maxStudents: 60,
    currentEnrollment: 56,
    prerequisites: ["EC201"],
    status: "ongoing"
  }
]

export const indianDepartments: Department[] = [
  {
    id: "dept-001",
    name: "Computer Science and Engineering",
    code: "CSE",
    description: "Department of Computer Science and Engineering offering B.E. and M.Tech programs.",
    head: "Dr. Priya Sharma",
    facultyCount: 25,
    studentCount: 480,
    programs: ["B.E. CSE", "M.Tech CSE", "PhD CSE"],
    established: "1998",
    naacAccreditation: "A+",
    aicteApproval: true
  },
  {
    id: "dept-002",
    name: "Electronics and Communication Engineering",
    code: "ECE",
    description: "Department of Electronics and Communication Engineering with modern laboratories.",
    head: "Dr. Deepa Nair",
    facultyCount: 20,
    studentCount: 360,
    programs: ["B.E. ECE", "M.Tech VLSI", "PhD ECE"],
    established: "2000",
    naacAccreditation: "A",
    aicteApproval: true
  },
  {
    id: "dept-003",
    name: "Mechanical Engineering",
    code: "ME",
    description: "Department of Mechanical Engineering with workshop and modern labs.",
    head: "Dr. R. Venkatesh",
    facultyCount: 22,
    studentCount: 420,
    programs: ["B.E. ME", "M.Tech ME", "PhD ME"],
    established: "1995",
    naacAccreditation: "A",
    aicteApproval: true
  },
  {
    id: "dept-004",
    name: "Mathematics",
    code: "MATH",
    description: "Department of Mathematics supporting all engineering programs.",
    head: "Prof. Suresh Iyer",
    facultyCount: 15,
    studentCount: 1260,
    programs: ["PhD Mathematics"],
    established: "1998",
    naacAccreditation: "A+",
    aicteApproval: true
  }
]

export const indianEnrollments: Enrollment[] = [
  {
    id: "enroll-001",
    studentId: "student-001",
    courseId: "course-001",
    semester: "5th Semester",
    academicYear: "2023-24",
    status: "registered",
    internalMarks: 42,
    externalMarks: 58,
    totalMarks: 100,
    grade: "O",
    attendance: 95
  },
  {
    id: "enroll-002",
    studentId: "student-001",
    courseId: "course-002",
    semester: "7th Semester",
    academicYear: "2023-24",
    status: "registered",
    internalMarks: 45,
    externalMarks: 55,
    totalMarks: 100,
    grade: "O",
    attendance: 92
  },
  {
    id: "enroll-003",
    studentId: "student-002",
    courseId: "course-003",
    semester: "3rd Semester",
    academicYear: "2023-24",
    status: "registered",
    internalMarks: 38,
    externalMarks: 52,
    totalMarks: 90,
    grade: "A+",
    attendance: 98
  },
  {
    id: "enroll-004",
    studentId: "student-003",
    courseId: "course-001",
    semester: "5th Semester",
    academicYear: "2023-24",
    status: "registered",
    internalMarks: 35,
    externalMarks: 50,
    totalMarks: 85,
    grade: "A",
    attendance: 89
  }
]

export const indianGrades: Grade[] = [
  {
    id: "grade-001",
    studentId: "student-001",
    courseId: "course-001",
    assessmentType: "midsem",
    title: "Mid-Semester Examination",
    maxMarks: 40,
    marksObtained: 38,
    weightage: 40,
    gradedDate: "2024-03-10",
    feedback: "Excellent understanding of algorithms and data structures."
  },
  {
    id: "grade-002",
    studentId: "student-001",
    courseId: "course-002",
    assessmentType: "assignment",
    title: "ML Project Implementation",
    maxMarks: 30,
    marksObtained: 28,
    weightage: 15,
    gradedDate: "2024-03-08",
    feedback: "Very good implementation with proper documentation."
  },
  {
    id: "grade-003",
    studentId: "student-002",
    courseId: "course-003",
    assessmentType: "quiz",
    title: "Quiz on Graph Theory",
    maxMarks: 20,
    marksObtained: 19,
    weightage: 10,
    gradedDate: "2024-03-05",
    feedback: "Outstanding performance in graph theory concepts."
  }
]

export const indianAnnouncements: Announcement[] = [
  {
    id: "announce-001",
    title: "End Semester Examination Schedule",
    content: "The end semester examinations will commence from 15th April 2024. Students are requested to check their seat numbers and exam centers.",
    author: "principal@college.edu",
    category: "examination",
    priority: "high",
    targetAudience: "students",
    publishDate: "2024-03-01",
    expiryDate: "2024-04-30"
  },
  {
    id: "announce-002",
    title: "Placement Drive - Infosys",
    content: "Infosys will be conducting campus placement drive on 20th April 2024. Eligible students should register immediately.",
    author: "placement@college.edu",
    category: "placement",
    priority: "medium",
    targetAudience: "students",
    publishDate: "2024-03-10",
    expiryDate: "2024-04-20"
  },
  {
    id: "announce-003",
    title: "Faculty Development Program",
    content: "A week-long FDP on Research Methodology will be organized from 25th March to 1st April 2024.",
    author: "principal@college.edu",
    category: "academic",
    priority: "medium",
    targetAudience: "faculty",
    publishDate: "2024-03-12"
  }
]

export const indianEvents: Event[] = [
  {
    id: "event-001",
    title: "Annual Technical Fest - TechFest 2024",
    description: "Annual inter-college technical symposium with various competitions and workshops.",
    date: "2024-04-15",
    time: "9:00 AM - 6:00 PM",
    location: "Main Auditorium",
    type: "technical",
    organizer: "Student Council",
    capacity: 1000,
    registrationRequired: true
  },
  {
    id: "event-002",
    title: "Cultural Festival - Sambhrama 2024",
    description: "Annual cultural festival with music, dance, drama and various cultural events.",
    date: "2024-03-20",
    time: "6:00 PM - 10:00 PM",
    location: "College Ground",
    type: "cultural",
    organizer: "Cultural Committee",
    capacity: 2000,
    registrationRequired: false
  },
  {
    id: "event-003",
    title: "Research Symposium",
    description: "National level research symposium for presenting innovative research work.",
    date: "2024-04-25",
    time: "9:00 AM - 5:00 PM",
    location: "Conference Hall",
    type: "academic",
    organizer: "Research Department",
    capacity: 200,
    registrationRequired: true
  }
]

// Helper functions for data manipulation
export const getIndianStudentById = (id: string): Student | undefined => 
  indianStudents.find(student => student.id === id)

export const getIndianFacultyById = (id: string): Faculty | undefined => 
  indianFaculty.find(faculty => faculty.id === id)

export const getIndianCourseById = (id: string): Course | undefined => 
  indianCourses.find(course => course.id === id)

export const getIndianDepartmentById = (id: string): Department | undefined => 
  indianDepartments.find(dept => dept.id === id)

export const getIndianStudentCourses = (studentId: string): Course[] => {
  const enrollments = indianEnrollments.filter(e => e.studentId === studentId)
  return indianCourses.filter(course => 
    enrollments.some(e => e.courseId === course.id)
  )
}

export const getIndianFacultyCourses = (facultyId: string): Course[] => {
  const faculty = getIndianFacultyById(facultyId)
  if (!faculty) return []
  return indianCourses.filter(course => course.instructor.includes(faculty.firstName + " " + faculty.lastName))
}

export const getIndianCourseStudents = (courseId: string): Student[] => {
  const enrollments = indianEnrollments.filter(e => e.courseId === courseId)
  return indianStudents.filter(student => 
    enrollments.some(e => e.studentId === student.id)
  )
}

export const getIndianStudentGrades = (studentId: string): Grade[] => 
  indianGrades.filter(grade => grade.studentId === studentId)

export const getIndianCourseGrades = (courseId: string): Grade[] => 
  indianGrades.filter(grade => grade.courseId === courseId)

// Indian grading system helper
export const getIndianGradeFromMarks = (marks: number): string => {
  if (marks >= 90) return "O"
  if (marks >= 80) return "A+"
  if (marks >= 70) return "A"
  if (marks >= 60) return "B+"
  if (marks >= 55) return "B"
  if (marks >= 50) return "C+"
  if (marks >= 45) return "C"
  if (marks >= 40) return "D"
  return "F"
}

export const getIndianGradePoints = (grade: string): number => {
  const gradePoints: { [key: string]: number } = {
    'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6,
    'C+': 5, 'C': 4, 'D': 2, 'F': 0
  }
  return gradePoints[grade] || 0
}
