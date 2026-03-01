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
  Eye,
  Edit,
  Trash2,
  Users,
  Calendar,
  Clock,
  Award
} from "lucide-react"
import { indianCourses, indianDepartments } from "@/lib/indian-mock-data"
import type { Course } from "@/lib/indian-mock-data"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import { showNotification } from "@/lib/export-utils"

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([...indianCourses])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourses, setSelectedCourses] = useState<string[]>([])
  const [filterDepartment, setFilterDepartment] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState({ code: "", title: "", department: "Computer Science and Engineering", instructor: "" })

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = filterDepartment === "all" || course.department === filterDepartment
    const matchesStatus = filterStatus === "all" || course.status === filterStatus
    
    return matchesSearch && matchesDepartment && matchesStatus
  })

  const handleSelectAll = () => {
    if (selectedCourses.length === filteredCourses.length) {
      setSelectedCourses([])
    } else {
      setSelectedCourses(filteredCourses.map(c => c.id))
    }
  }

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourses(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    )
  }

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

  const handleSubmitAddCourse = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.code.trim() || !form.title.trim()) {
      showNotification('Please enter course code and title', 'error')
      return
    }
    const newCourse: Course = {
      ...indianCourses[0],
      id: `course-${Date.now()}`,
      code: form.code.trim(),
      title: form.title.trim(),
      department: form.department,
      instructor: form.instructor.trim() || "TBA",
      currentEnrollment: 0,
    }
    setCourses(prev => [...prev, newCourse])
    setForm({ code: "", title: "", department: "Computer Science and Engineering", instructor: "" })
    setShowAddModal(false)
    showNotification('Course added successfully!', 'success')
  }

  return (
    <MainLayout userRole="admin" userName="Admin User">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">Course Management</h1>
              <p className="mt-2 text-blue-700">Manage course offerings, scheduling, and enrollment</p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setShowAddModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Course
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{courses.length}</div>
              <p className="text-xs text-blue-600">Active offerings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Ongoing</CardTitle>
              <Clock className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {courses.filter(c => c.status === "ongoing").length}
              </div>
              <p className="text-xs text-blue-600">Currently running</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Enrollment</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {courses.reduce((sum, c) => sum + c.currentEnrollment, 0)}
              </div>
              <p className="text-xs text-blue-600">Students enrolled</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Departments</CardTitle>
              <Award className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{indianDepartments.length}</div>
              <p className="text-xs text-blue-600">Active departments</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-blue-400" />
                  <Input
                    placeholder="Search courses by title, code, or instructor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="px-3 py-2 border border-blue-300 rounded-md text-sm bg-white text-blue-900"
                >
                  <option value="all">All Departments</option>
                  {indianDepartments.map(dept => (
                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                  ))}
                </select>
                
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-blue-300 rounded-md text-sm bg-white text-blue-900"
                >
                  <option value="all">All Status</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Courses Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <CardTitle>Course Offerings</CardTitle>
                <CardDescription>
                  {filteredCourses.length} courses found
                </CardDescription>
              </div>
              {selectedCourses.length > 0 && (
                <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
                  <span className="text-sm text-blue-600 w-full sm:w-auto">
                    {selectedCourses.length} selected
                  </span>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export Selected
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Bulk Schedule
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <input
                      type="checkbox"
                      checked={selectedCourses.length === filteredCourses.length}
                      onChange={handleSelectAll}
                      className="rounded"
                    />
                  </TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Instructor</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Enrollment</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCourses.map((course) => {
                  const enrollmentPercentage = getEnrollmentPercentage(course.currentEnrollment, course.maxStudents)
                  
                  return (
                    <TableRow key={course.id}>
                      <TableCell>
                        <input
                          type="checkbox"
                          checked={selectedCourses.includes(course.id)}
                          onChange={() => handleSelectCourse(course.id)}
                          className="rounded"
                        />
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">
                            {course.code}: {course.title}
                          </div>
                          <div className="text-sm text-blue-600">{course.description}</div>
                          {course.prerequisites.length > 0 && (
                            <div className="text-xs text-blue-400 mt-1">
                              Prereqs: {course.prerequisites.join(", ")}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{course.instructor}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{course.department}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {course.schedule.map((sched, index) => (
                            <div key={index} className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3 text-blue-400" />
                              <span>{sched.day}</span>
                              <Clock className="h-3 w-3 text-blue-400" />
                              <span>{sched.time}</span>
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
                        <span className="font-medium">{course.credits}</span>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(course.status)}`}>
                          {course.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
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

        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowAddModal(false)}>
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold text-blue-900">Add Course</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}><X className="h-5 w-5" /></Button>
              </div>
              <form onSubmit={handleSubmitAddCourse} className="p-4 space-y-4">
                <div>
                  <Label htmlFor="cCode">Course Code *</Label>
                  <Input id="cCode" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="cTitle">Course Title *</Label>
                  <Input id="cTitle" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="cDept">Department</Label>
                  <select id="cDept" value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))} className="mt-1 w-full rounded-md border border-blue-300 px-3 py-2 text-sm">
                    {indianDepartments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="cInstructor">Instructor</Label>
                  <Input id="cInstructor" value={form.instructor} onChange={e => setForm(f => ({ ...f, instructor: e.target.value }))} className="mt-1" />
                </div>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" className="flex-1">Add Course</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
