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
  Users,
  Calendar,
  Clock,
  Building,
  TrendingUp,
  Award,
  FileText,
  BarChart3
} from "lucide-react"
import { indianFaculty, indianCourses, getIndianFacultyCourses } from "@/lib/indian-mock-data"

export default function FacultyCoursesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [currentFaculty] = useState(indianFaculty[0]) // Dr. Sarah Smith

  const facultyCourses = getIndianFacultyCourses(currentFaculty.id)

  const filteredCourses = facultyCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase())
    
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

  const getEnrollmentPercentage = (current: number, max: number) => {
    return Math.round((current / max) * 100)
  }

  const getEnrollmentColor = (percentage: number) => {
    if (percentage >= 90) return "text-red-600"
    if (percentage >= 75) return "text-yellow-600"
    return "text-green-600"
  }

  const calculateAverageGrade = (courseId: string) => {
    // Mock calculation - in real app this would come from grade data
    const grades = ["A-", "B+", "A", "B", "A-"]
    return grades[Math.floor(Math.random() * grades.length)]
  }

  return (
    <MainLayout userRole="faculty" userName={currentFaculty.firstName + " " + currentFaculty.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">My Courses</h1>
              <p className="mt-2 text-blue-700">Manage your courses, assignments, and student interactions</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Schedule
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Course
              </Button>
            </div>
          </div>
        </div>

        {/* Teaching Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Active Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{facultyCourses.length}</div>
              <p className="text-xs text-blue-600">This semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Students</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {facultyCourses.reduce((sum, course) => sum + course.currentEnrollment, 0)}
              </div>
              <p className="text-xs text-blue-600">Across all courses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Avg Class Size</CardTitle>
              <BarChart3 className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round(facultyCourses.reduce((sum, course) => sum + course.currentEnrollment, 0) / facultyCourses.length)}
              </div>
              <p className="text-xs text-blue-600">Students per class</p>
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
                    placeholder="Search courses by title or code..."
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
                <CardTitle>Course List</CardTitle>
                <CardDescription>
                  {filteredCourses.length} courses found
                </CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Bulk Email
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Enrollment</TableHead>
                  <TableHead>Avg Grade</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCourses.map((course) => {
                  const enrollmentPercentage = getEnrollmentPercentage(course.currentEnrollment, course.maxStudents)
                  const avgGrade = calculateAverageGrade(course.id)
                  
                  return (
                    <TableRow key={course.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">
                            {course.code}: {course.title}
                          </div>
                          <div className="text-sm text-blue-600">{course.description}</div>
                          <div className="text-xs text-gray-400 mt-1">
                            {course.credits} credits • {course.department}
                          </div>
                        </div>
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
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span>{course.currentEnrollment}/{course.maxStudents}</span>
                            <span className={`font-medium ${getEnrollmentColor(enrollmentPercentage)}`}>
                              {enrollmentPercentage}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                enrollmentPercentage >= 90 ? 'bg-red-500' :
                                enrollmentPercentage >= 75 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${enrollmentPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 text-sm font-semibold rounded ${
                          avgGrade.startsWith('A') ? 'bg-green-100 text-green-800' :
                          avgGrade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                          avgGrade.startsWith('C') ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {avgGrade}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(course.status)}`}>
                          {course.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button variant="outline" size="sm">
                            <Users className="h-4 w-4 mr-1" />
                            Students
                          </Button>
                          <Button variant="outline" size="sm">
                            <FileText className="h-4 w-4 mr-1" />
                            Grades
                          </Button>
                          <Button variant="outline" size="sm">
                            <Calendar className="h-4 w-4 mr-1" />
                            Schedule
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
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
            <Users className="h-6 w-6 mb-2" />
            Take Attendance
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Calendar className="h-6 w-6 mb-2" />
            Update Schedule
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <BarChart3 className="h-6 w-6 mb-2" />
            Generate Reports
          </Button>
        </div>
      </div>
    </MainLayout>
  )
}
