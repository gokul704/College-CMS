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
  UserCheck, 
  Search, 
  Filter, 
  Plus, 
  Download,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Building,
  Users,
  BookOpen,
  Award
} from "lucide-react"
import { indianFaculty, indianDepartments } from "@/lib/indian-mock-data"
import type { Faculty } from "@/lib/indian-mock-data"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import { showNotification } from "@/lib/export-utils"

const emptyFacultyForm = { firstName: "", lastName: "", email: "", facultyId: "", department: "Computer Science and Engineering", designation: "Assistant Professor", phone: "" }

export default function AdminFacultyPage() {
  const [facultyList, setFacultyList] = useState<Faculty[]>([...indianFaculty])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFaculty, setSelectedFaculty] = useState<string[]>([])
  const [filterDepartment, setFilterDepartment] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState(emptyFacultyForm)

  const filteredFaculty = facultyList.filter(faculty => {
    const matchesSearch = faculty.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.facultyId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = filterDepartment === "all" || faculty.department === filterDepartment
    
    return matchesSearch && matchesDepartment
  })

  const handleSelectAll = () => {
    if (selectedFaculty.length === filteredFaculty.length) {
      setSelectedFaculty([])
    } else {
      setSelectedFaculty(filteredFaculty.map(f => f.id))
    }
  }

  const handleSelectFaculty = (facultyId: string) => {
    setSelectedFaculty(prev => 
      prev.includes(facultyId) 
        ? prev.filter(id => id !== facultyId)
        : [...prev, facultyId]
    )
  }

  const handleSubmitAddFaculty = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.facultyId.trim()) {
      showNotification('Please fill required fields: First name, Last name, Email, Faculty ID', 'error')
      return
    }
    const newFaculty: Faculty = {
      ...indianFaculty[0],
      id: `faculty-${Date.now()}`,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      facultyId: form.facultyId.trim(),
      department: form.department,
      designation: form.designation,
      phone: form.phone || "+91-0000000000",
      courses: [],
      officeHours: [],
    }
    setFacultyList(prev => [...prev, newFaculty])
    setForm(emptyFacultyForm)
    setShowAddModal(false)
    showNotification('Faculty added successfully!', 'success')
  }

  const getTitleColor = (title: string) => {
    switch (title) {
      case "Professor": return "bg-purple-100 text-purple-800"
      case "Associate Professor": return "bg-blue-100 text-blue-800"
      case "Assistant Professor": return "bg-green-100 text-green-800"
      case "Lecturer": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <MainLayout userRole="admin" userName="Admin User">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">Faculty Management</h1>
              <p className="mt-2 text-blue-700">Manage faculty profiles, assignments, and academic information</p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setShowAddModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Faculty
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-600">Total Faculty</CardTitle>
              <UserCheck className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{facultyList.length}</div>
              <p className="text-xs text-blue-500">Active faculty members</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-600">Departments</CardTitle>
              <Building className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{indianDepartments.length}</div>
              <p className="text-xs text-blue-500">Academic departments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-600">Avg Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">
                {Math.round(facultyList.reduce((sum, f) => sum + f.courses.length, 0) / facultyList.length)}
              </div>
              <p className="text-xs text-blue-500">Per faculty member</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-600">Professors</CardTitle>
              <Award className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">
                {facultyList.filter(f => f.designation === "Professor").length}
              </div>
              <p className="text-xs text-blue-500">Senior faculty</p>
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
                    placeholder="Search faculty by name, email, or ID..."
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
                
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Faculty Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <CardTitle>Faculty Records</CardTitle>
                <CardDescription className="text-blue-600">
                  {filteredFaculty.length} faculty members found
                </CardDescription>
              </div>
              {selectedFaculty.length > 0 && (
                <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
                  <span className="text-sm text-blue-600 w-full sm:w-auto">
                    {selectedFaculty.length} selected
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
                      checked={selectedFaculty.length === filteredFaculty.length}
                      onChange={handleSelectAll}
                      className="rounded"
                    />
                  </TableHead>
                  <TableHead>Faculty Member</TableHead>
                  <TableHead>Faculty ID</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Courses</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFaculty.map((faculty) => (
                  <TableRow key={faculty.id}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedFaculty.includes(faculty.id)}
                        onChange={() => handleSelectFaculty(faculty.id)}
                        className="rounded"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-blue-900">
                          {faculty.firstName} {faculty.lastName}
                        </div>
                        <div className="text-sm text-blue-600">{faculty.email}</div>
                        <div className="flex items-center space-x-2 text-xs text-blue-500 mt-1">
                          <Phone className="h-3 w-3" />
                          <span>{faculty.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-blue-800">{faculty.facultyId}</TableCell>
                    <TableCell>
                      <div className="font-medium text-blue-900">{faculty.department}</div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getTitleColor(faculty.designation)}`}>
                        {faculty.designation}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-blue-900">{faculty.courses.length} courses</div>
                        <div className="text-xs text-blue-600">
                          {faculty.courses.slice(0, 2).join(", ")}
                          {faculty.courses.length > 2 && "..."}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1 text-sm">
                          <Building className="h-3 w-3 text-blue-400" />
                          <span className="text-blue-800">{faculty.department}</span>
                        </div>
                        <div className="text-xs text-blue-600">
                          Joined {faculty.createdAt.slice(0, 4)}
                        </div>
                      </div>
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
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowAddModal(false)}>
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold text-blue-900">Add Faculty</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}><X className="h-5 w-5" /></Button>
              </div>
              <form onSubmit={handleSubmitAddFaculty} className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fFirstName">First Name *</Label>
                    <Input id="fFirstName" value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} className="mt-1" required />
                  </div>
                  <div>
                    <Label htmlFor="fLastName">Last Name *</Label>
                    <Input id="fLastName" value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} className="mt-1" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="fEmail">Email *</Label>
                  <Input id="fEmail" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="fFacultyId">Faculty ID *</Label>
                  <Input id="fFacultyId" value={form.facultyId} onChange={e => setForm(f => ({ ...f, facultyId: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="fPhone">Phone</Label>
                  <Input id="fPhone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="mt-1" placeholder="+91-" />
                </div>
                <div>
                  <Label htmlFor="fDepartment">Department</Label>
                  <select id="fDepartment" value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))} className="mt-1 w-full rounded-md border border-blue-300 px-3 py-2 text-sm">
                    {indianDepartments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="fDesignation">Designation</Label>
                  <select id="fDesignation" value={form.designation} onChange={e => setForm(f => ({ ...f, designation: e.target.value }))} className="mt-1 w-full rounded-md border border-blue-300 px-3 py-2 text-sm">
                    <option>Professor</option>
                    <option>Associate Professor</option>
                    <option>Assistant Professor</option>
                    <option>Lecturer</option>
                  </select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" className="flex-1">Add Faculty</Button>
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
