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
  Plus, 
  Download,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Award,
  X
} from "lucide-react"
import { indianStudents } from "@/lib/indian-mock-data"
import type { Student } from "@/lib/indian-mock-data"
import { exportStudentsData, handleExport, showNotification } from "@/lib/export-utils"
import { getStatusColor, getYearColor } from "@/lib/theme-constants"
import { Label } from "@/components/ui/label"

const emptyForm = { firstName: "", lastName: "", email: "", studentId: "", program: "B.E. Computer Science and Engineering", year: "1-1" as const, phone: "", status: "active" as const }

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<Student[]>([...indianStudents])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [filterStatus, setFilterStatus] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const filteredStudents = students.filter((student: Student) => {
    const matchesSearch = student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterStatus === "all" || student.status === filterStatus
    
    return matchesSearch && matchesFilter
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

  const handleExportClick = () => {
    const exportData = exportStudentsData(filteredStudents)
    handleExport('csv', exportData)
    showNotification('Students data exported successfully!', 'success')
  }

  const handleAddStudent = () => setShowAddModal(true)

  const handleSubmitAddStudent = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.studentId.trim()) {
      showNotification('Please fill required fields: First name, Last name, Email, Student ID', 'error')
      return
    }
    const newStudent: Student = {
      ...indianStudents[0],
      id: `student-${Date.now()}`,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      studentId: form.studentId.trim(),
      program: form.program,
      year: form.year,
      phone: form.phone || "+91-0000000000",
      status: form.status,
      cgpa: 0,
      totalCredits: 0,
      admissionDate: new Date().toISOString().slice(0, 10),
    }
    setStudents(prev => [...prev, newStudent])
    setForm(emptyForm)
    setShowAddModal(false)
    showNotification('Student added successfully!', 'success')
  }

  const totalStudents = students.length
  const activeStudents = students.filter((s: Student) => s.status === 'active').length
  const avgCGPA = students.length ? (students.reduce((sum: number, s: Student) => sum + s.cgpa, 0) / students.length) : 0

  
  return (
    <MainLayout userRole="admin" userName="Admin User">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">Student Management</h1>
              <p className="mt-2 text-blue-700">Manage student records, enrollment, and academic information</p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-2">
              <Button variant="outline" onClick={handleExportClick}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={handleAddStudent}>
                <Plus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-semibold text-blue-900">Total Students</CardTitle>
              <CardDescription className="text-blue-600">Active enrollments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{students.length}</div>
              <p className="text-xs text-blue-500">Active enrollments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-600">Active Students</CardTitle>
              <Award className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {students.filter((s: Student) => s.status === "active").length}
              </div>
              <p className="text-xs text-blue-500">Currently enrolled</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-600">Graduated</CardTitle>
              <Award className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {students.filter((s: Student) => s.status === "passed out").length}
              </div>
              <p className="text-xs text-blue-500">Completed programs</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-600">Avg CGPA</CardTitle>
              <Award className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(students.reduce((sum: number, s: Student) => sum + s.cgpa, 0) / students.length).toFixed(2)}
              </div>
              <p className="text-xs text-blue-500">Across all students</p>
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
                    placeholder="Search students by name, email, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-blue-300 rounded-md text-sm bg-white text-blue-900"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="passed out">Graduated</option>
                  <option value="suspended">Suspended</option>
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
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <CardTitle>Student Records</CardTitle>
                <CardDescription className="text-blue-600">
                  {filteredStudents.length} students found
                </CardDescription>
              </div>
              {selectedStudents.length > 0 && (
                <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
                  <span className="text-sm text-blue-600 w-full sm:w-auto">
                    {selectedStudents.length} selected
                  </span>
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Selected
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export Selected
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
                      checked={selectedStudents.length === filteredStudents.length}
                      onChange={handleSelectAll}
                      className="rounded"
                    />
                  </TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>GPA</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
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
                        <div className="font-medium text-blue-900">
                          {student.firstName} {student.lastName}
                        </div>
                        <div className="text-sm text-blue-600">
                          {new Date(student.admissionDate).toLocaleDateString('en-IN')}
                        </div>
                        <div className="text-sm text-blue-600">{student.email}</div>
                        <div className="text-xs text-blue-500 mt-1">
                          <Phone className="h-3 w-3 inline mr-1" />
                          {student.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-blue-800">{student.studentId}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-blue-900">{student.program}</div>
                        <div className="text-sm text-blue-600">Year: {student.year}</div>
                      </div>
                    </TableCell>
                    <TableCell className="align-middle">
                      <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap ${getYearColor(student.year)}`}>
                        {student.year}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <span className={`font-medium text-blue-800 ${
                          student.cgpa >= 8 ? 'text-green-600' : student.cgpa >= 6 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {student.cgpa.toFixed(2)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-blue-600">
                        {student.totalCredits} / 160 credits
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(student.status)}`}>
                        {student.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-100">
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add Student Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowAddModal(false)}>
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold text-blue-900">Add Student</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}><X className="h-5 w-5" /></Button>
              </div>
              <form onSubmit={handleSubmitAddStudent} className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} className="mt-1" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} className="mt-1" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="studentId">Student ID *</Label>
                  <Input id="studentId" value={form.studentId} onChange={e => setForm(f => ({ ...f, studentId: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="mt-1" placeholder="+91-" />
                </div>
                <div>
                  <Label htmlFor="program">Program</Label>
                  <select id="program" value={form.program} onChange={e => setForm(f => ({ ...f, program: e.target.value }))} className="mt-1 w-full rounded-md border border-blue-300 px-3 py-2 text-sm">
                    <option>B.E. Computer Science and Engineering</option>
                    <option>B.E. Electronics and Communication</option>
                    <option>B.E. Mechanical Engineering</option>
                    <option>B.E. Information Technology</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="year">Year</Label>
                  <select id="year" value={form.year} onChange={e => setForm(f => ({ ...f, year: e.target.value as any }))} className="mt-1 w-full rounded-md border border-blue-300 px-3 py-2 text-sm">
                    <option value="1-1">1-1</option>
                    <option value="1-2">1-2</option>
                    <option value="2-1">2-1</option>
                    <option value="2-2">2-2</option>
                    <option value="3-1">3-1</option>
                    <option value="3-2">3-2</option>
                    <option value="4-1">4-1</option>
                    <option value="4-2">4-2</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <select id="status" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as any }))} className="mt-1 w-full rounded-md border border-blue-300 px-3 py-2 text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="passed out">Graduated</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" className="flex-1">Add Student</Button>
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
