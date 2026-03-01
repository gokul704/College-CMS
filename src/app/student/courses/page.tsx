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
  BookOpen, 
  Search, 
  Filter, 
  Plus, 
  Download,
  Calendar,
  Clock,
  Users,
  Award,
  Building,
  TrendingUp
} from "lucide-react"
import { indianStudents, indianCourses, getIndianStudentCourses } from "@/lib/indian-mock-data"

export default function StudentCoursesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [currentStudent] = useState(indianStudents[0]) // Rahul Patel

  const enrolledCourses = getIndianStudentCourses(currentStudent.id)
  const availableCourses = indianCourses.filter(course => 
    !enrolledCourses.some(enrolled => enrolled.id === course.id)
  )

  const filteredCourses = filterStatus === "enrolled" ? enrolledCourses : availableCourses

  const displayCourses = filteredCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "bg-blue-100 text-blue-800"
      case "ongoing": return "bg-green-100 text-green-800"
      case "completed": return "bg-gray-100 text-blue-800"
      case "cancelled": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-blue-800"
    }
  }

  const getGradeColor = (grade: string) => {
    if (!grade) return "bg-gray-100 text-blue-800"
    
    const gradeValue = grade.charAt(0)
    switch (gradeValue) {
      case "A": return "bg-green-100 text-green-800"
      case "B": return "bg-blue-100 text-blue-800"
      case "C": return "bg-yellow-100 text-yellow-800"
      case "D": return "bg-orange-100 text-orange-800"
      case "F": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-blue-800"
    }
  }

  return (
    <MainLayout userRole="student" userName={currentStudent.firstName + " " + currentStudent.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">My Courses</h1>
              <p className="mt-2 text-blue-700">Manage your course enrollment and academic progress</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Schedule
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Register for Courses
              </Button>
            </div>
          </div>
        </div>

        {/* Academic Progress */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Current GPA</CardTitle>
              <Award className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{currentStudent.cgpa.toFixed(2)}</div>
              <p className="text-xs text-blue-600">Excellent performance</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Credits</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentStudent.totalCredits}</div>
              <p className="text-xs text-blue-600">of 120 total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Enrolled Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{enrolledCourses.length}</div>
              <p className="text-xs text-blue-600">This semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Current Year</CardTitle>
              <Calendar className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentStudent.year}</div>
              <p className="text-xs text-blue-600">{currentStudent.program}</p>
            </CardContent>
          </Card>
        </div>

        {/* Course Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setFilterStatus("enrolled")}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filterStatus === "enrolled"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-blue-600 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Enrolled Courses ({enrolledCourses.length})
              </button>
              <button
                onClick={() => setFilterStatus("available")}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filterStatus === "available"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-blue-600 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Available Courses ({availableCourses.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search courses by title, code, or instructor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Courses Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  {filterStatus === "enrolled" ? "Enrolled Courses" : "Available Courses"}
                </CardTitle>
                <CardDescription>
                  {displayCourses.length} courses found
                </CardDescription>
              </div>
              {filterStatus === "available" && (
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Bulk Register
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Instructor</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Enrollment</TableHead>
                  {filterStatus === "enrolled" && <TableHead>Grade</TableHead>}
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayCourses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900">
                          {course.code}: {course.title}
                        </div>
                        <div className="text-sm text-blue-600">{course.description}</div>
                        {course.prerequisites.length > 0 && (
                          <div className="text-xs text-gray-400 mt-1">
                            Prereqs: {course.prerequisites.join(", ")}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{course.instructor}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {course.schedule.map((sched, index) => (
                          <div key={index} className="flex items-center space-x-1 mb-1">
                            <Calendar className="h-3 w-3 text-gray-400" />
                            <span>{sched.day}</span>
                            <Clock className="h-3 w-3 text-gray-400" />
                            <span>{sched.time}</span>
                            <Building className="h-3 w-3 text-gray-400" />
                            <span className="text-blue-600">{sched.room}</span>
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{course.credits}</span>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span>{course.currentEnrollment}/{course.maxStudents}</span>
                          <span className={`font-medium ${
                            course.currentEnrollment >= course.maxStudents ? 'text-red-600' :
                            course.currentEnrollment >= course.maxStudents * 0.8 ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {Math.round((course.currentEnrollment / course.maxStudents) * 100)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              course.currentEnrollment >= course.maxStudents ? 'bg-red-500' :
                              course.currentEnrollment >= course.maxStudents * 0.8 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${Math.min((course.currentEnrollment / course.maxStudents) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </TableCell>
                    {filterStatus === "enrolled" && (
                      <TableCell>
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${getGradeColor("A-")}`}>
                          A-
                        </span>
                      </TableCell>
                    )}
                    <TableCell>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(course.status)}`}>
                        {course.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {filterStatus === "available" ? (
                          <>
                            <Button size="sm" disabled={course.currentEnrollment >= course.maxStudents}>
                              Register
                            </Button>
                            <Button variant="outline" size="sm">
                              Details
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            <Button variant="outline" size="sm">
                              Drop Course
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
