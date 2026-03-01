"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Users, 
  Search, 
  Filter, 
  Download,
  Mail,
  Phone,
  Calendar,
  Award,
  TrendingUp,
  MessageSquare,
  FileText,
  BarChart3
} from "lucide-react"
import { indianFaculty, indianCourses, indianStudents, getIndianCourseStudents, getIndianFacultyCourses } from "@/lib/indian-mock-data"

export default function FacultyStudentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("all")
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [currentFaculty] = useState(indianFaculty[0]) // Dr. Priya Sharma

  const facultyCourses = getIndianFacultyCourses(currentFaculty.id)
  
  // Get all students from faculty's courses
  const allStudents = facultyCourses.reduce((students: any[], course: any) => {
    const courseStudents = getIndianCourseStudents(course.id)
    return [...students, ...courseStudents.map((student: any) => ({
      ...student,
      courseId: course.id,
      courseCode: course.code,
      courseTitle: course.title
    }))]
  }, [] as any[])

  const filteredStudents = allStudents.filter((student: any) => {
    const matchesSearch = student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCourse = selectedCourse === "all" || student.courseId === selectedCourse
    
    return matchesSearch && matchesCourse
  })

  const handleSelectAll = () => {
    if (selectedStudents.length === filteredStudents.length) {
      setSelectedStudents([])
    } else {
      setSelectedStudents(filteredStudents.map((s: any) => s.id))
    }
  }

  const handleSelectStudent = (studentId: string) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    )
  }

  const getYearColor = (year: string) => {
    switch (year) {
      case "Freshman": return "bg-purple-100 text-purple-800"
      case "Sophomore": return "bg-indigo-100 text-indigo-800"
      case "Junior": return "bg-blue-100 text-blue-800"
      case "Senior": return "bg-green-100 text-green-800"
      case "Graduate": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-blue-800"
    }
  }

  const getGpaColor = (gpa: number) => {
    if (gpa >= 3.5) return "text-green-600"
    if (gpa >= 3.0) return "text-blue-600"
    if (gpa >= 2.5) return "text-yellow-600"
    return "text-red-600"
  }

  // Calculate statistics
  const totalStudents = allStudents.length
  const uniqueStudents = [...new Set(allStudents.map((s: any) => s.id))].length
  const avgGpa = allStudents.reduce((sum: number, s: any) => sum + (s.cgpa ?? 0), 0) / allStudents.length
  const avgAttendance = 92 // Mock data

  return (
    <MainLayout userRole="faculty" userName={currentFaculty.firstName + " " + currentFaculty.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">My Students</h1>
              <p className="mt-2 text-blue-700">View and manage students enrolled in your courses</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export List
              </Button>
              <Button>
                <Mail className="h-4 w-4 mr-2" />
                Email Students
              </Button>
            </div>
          </div>
        </div>

        {/* Teaching Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Students</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{uniqueStudents}</div>
              <p className="text-xs text-blue-600">Unique students</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Enrollments</CardTitle>
              <BarChart3 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStudents}</div>
              <p className="text-xs text-blue-600">Total enrollments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Average GPA</CardTitle>
              <Award className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgGpa.toFixed(2)}</div>
              <p className="text-xs text-blue-600">Across all courses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Avg Attendance</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgAttendance}%</div>
              <p className="text-xs text-blue-600">This semester</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search students by name, email, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex gap-2">
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="all">All Courses</option>
                  {facultyCourses.map((course: any) => (
                    <option key={course.id} value={course.id}>{course.code}: {course.title}</option>
                  ))}
                </select>
                
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Student Roster</CardTitle>
                <CardDescription>
                  {filteredStudents.length} student enrollments found
                </CardDescription>
              </div>
              {selectedStudents.length > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-blue-600">
                    {selectedStudents.length} selected
                  </span>
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Selected
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <input
                      type="checkbox"
                      checked={selectedStudents.length === filteredStudents.length}
                      onChange={handleSelectAll}
                      className="rounded"
                    />
                  </TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>GPA</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student: any) => (
                  <TableRow key={`${student.id}-${student.courseId}`}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => handleSelectStudent(student.id)}
                        className="rounded"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900">
                          {student.firstName} {student.lastName}
                        </div>
                        <div className="text-sm text-blue-600">{student.email}</div>
                        <div className="flex items-center space-x-2 text-xs text-blue-600 mt-1">
                          <Phone className="h-3 w-3" />
                          <span>{student.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{student.studentId}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{student.courseCode}</div>
                        <div className="text-sm text-blue-600">{student.courseTitle}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getYearColor(student.year)}`}>
                        {student.year}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className={`font-medium ${getGpaColor(student.cgpa)}`}>
                        {student.cgpa.toFixed(2)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-green-500"
                              style={{ width: `${avgAttendance}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-medium">{avgAttendance}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-1" />
                          Grades
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Message
                        </Button>
                        <Button variant="outline" size="sm">
                          <Calendar className="h-4 w-4 mr-1" />
                          Attendance
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <Button variant="outline" className="h-20 flex-col">
            <FileText className="h-6 w-6 mb-2" />
            Grade Assignments
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Calendar className="h-6 w-6 mb-2" />
            Take Attendance
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Mail className="h-6 w-6 mb-2" />
            Send Announcement
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <BarChart3 className="h-6 w-6 mb-2" />
            Class Analytics
          </Button>
        </div>
      </div>
    </MainLayout>
  )
}
