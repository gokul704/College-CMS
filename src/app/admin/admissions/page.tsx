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
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Calendar,
  Phone,
  Mail
} from "lucide-react"
import { indianStudents } from "@/lib/indian-mock-data"
import { showNotification } from "@/lib/export-utils"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"

const initialApplications = [
    {
      id: "adm-001",
      studentId: "STU2024001",
      name: "Rahul Patel",
      email: "rahul.patel@email.com",
      phone: "+91-9876543212",
      program: "B.E. Computer Science and Engineering",
      category: "General",
      status: "pending",
      applicationDate: "2024-01-15",
      marks: { "12th": 85, "JEE": 92 },
      documents: ["marksheet", "jee-score", "photo", "signature"]
    },
    {
      id: "adm-002", 
      studentId: "STU2024002",
      name: "Ananya Reddy",
      email: "ananya.reddy@email.com", 
      phone: "+91-9876543214",
      program: "B.E. Electronics and Communication",
      category: "OBC",
      status: "approved",
      applicationDate: "2024-01-20",
      marks: { "12th": 90, "JEE": 88 },
      documents: ["marksheet", "jee-score", "photo", "signature"]
    },
    {
      id: "adm-003",
      studentId: "STU2024003", 
      name: "Vijay Kumar",
      email: "vijay.kumar@email.com",
      phone: "+91-9876543216",
      program: "B.E. Mechanical Engineering",
      category: "General",
      status: "rejected",
      applicationDate: "2024-01-25",
      marks: { "12th": 78, "JEE": 75 },
      documents: ["marksheet", "jee-score", "photo", "signature"]
    },
    {
      id: "adm-004",
      studentId: "STU2024004",
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91-9876543218",
      program: "B.E. Information Technology",
      category: "SC",
      status: "pending",
      applicationDate: "2024-02-01",
      marks: { "12th": 82, "JEE": 85 },
      documents: ["marksheet", "jee-score", "photo", "signature"]
    }
  ]

export default function AdminAdmissionsPage() {
  const [admissionApplications, setAdmissionApplications] = useState(initialApplications)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedAdmissions, setSelectedAdmissions] = useState<string[]>([])
  const [showManualAdmission, setShowManualAdmission] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", program: "B.E. Computer Science and Engineering" })

  const handleSubmitManualAdmission = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      showNotification('Please enter applicant name and email', 'error')
      return
    }
    setAdmissionApplications(prev => {
      const newId = `adm-${String(prev.length + 1).padStart(3, "0")}`
      const newStudentId = `STU2024${String(prev.length + 1).padStart(3, "0")}`
      return [...prev, {
      id: newId,
      studentId: newStudentId,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: "+91-0000000000",
      program: form.program,
      category: "General",
      status: "pending",
      applicationDate: new Date().toISOString().slice(0, 10),
      marks: { "12th": 0, "JEE": 0 },
      documents: ["marksheet", "jee-score", "photo", "signature"],
    }]
    })
    setForm({ name: "", email: "", program: "B.E. Computer Science and Engineering" })
    setShowManualAdmission(false)
    showNotification('Manual admission application added!', 'success')
  }

  const filteredApplications = admissionApplications.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === "all" || app.status === selectedStatus
    
    return matchesSearch && matchesStatus
  })

  const handleSelectAll = () => {
    if (selectedAdmissions.length === filteredApplications.length) {
      setSelectedAdmissions([])
    } else {
      setSelectedAdmissions(filteredApplications.map(app => app.id))
    }
  }

  const handleSelectApplication = (appId: string) => {
    setSelectedAdmissions(prev => 
      prev.includes(appId) 
        ? prev.filter(id => id !== appId)
        : [...prev, appId]
    )
  }

  const handleApprove = (appId: string) => {
    showNotification(`Application ${appId} approved successfully!`, 'success')
  }

  const handleReject = (appId: string) => {
    showNotification(`Application ${appId} rejected!`, 'error')
  }

  const handleExport = () => {
    showNotification('Admissions data exported successfully!', 'success')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-blue-600"
      case "rejected": return "bg-red-100 text-red-800"
      case "pending": return "bg-yellow-100 text-yellow-800"
      default: return "bg-gray-100 text-blue-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4" />
      case "rejected": return <XCircle className="h-4 w-4" />
      case "pending": return <Clock className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  // Calculate statistics
  const totalApplications = admissionApplications.length
  const pendingApplications = admissionApplications.filter(app => app.status === 'pending').length
  const approvedApplications = admissionApplications.filter(app => app.status === 'approved').length
  const rejectedApplications = admissionApplications.filter(app => app.status === 'rejected').length

  return (
    <MainLayout userRole="admin" userName="Admin User">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">Admissions Management</h1>
              <p className="mt-2 text-blue-700">Manage student admission applications and approvals</p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-2">
              <Button variant="outline" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setShowManualAdmission(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Manual Admission
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Total Applications</CardTitle>
              <Users className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{totalApplications}</div>
              <p className="text-xs text-orange-500">This admission cycle</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Pending Review</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{pendingApplications}</div>
              <p className="text-xs text-orange-500">Awaiting decision</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Approved</CardTitle>
              <CheckCircle className="h-4 w-4 text-blue-700" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{approvedApplications}</div>
              <p className="text-xs text-orange-500">Confirmed admissions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Rejected</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{rejectedApplications}</div>
              <p className="text-xs text-orange-500">Not admitted</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-orange-400" />
                  <Input
                    placeholder="Search applications by name, email, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-orange-200 focus:border-orange-500"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 border border-blue-300 rounded-md text-sm bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Applications Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <CardTitle>Admission Applications</CardTitle>
                <CardDescription>
                  {filteredApplications.length} applications found
                </CardDescription>
              </div>
              {selectedAdmissions.length > 0 && (
                <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
                  <span className="text-sm text-orange-600 w-full sm:w-auto">
                    {selectedAdmissions.length} selected
                  </span>
                  <Button variant="outline" size="sm">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve Selected
                  </Button>
                  <Button variant="outline" size="sm">
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject Selected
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
                      checked={selectedAdmissions.length === filteredApplications.length}
                      onChange={handleSelectAll}
                      className="rounded"
                    />
                  </TableHead>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Marks</TableHead>
                  <TableHead>Applied</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedAdmissions.includes(application.id)}
                        onChange={() => handleSelectApplication(application.id)}
                        className="rounded"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-orange-900">
                          {application.name}
                        </div>
                        <div className="text-sm text-orange-600">{application.email}</div>
                        <div className="text-xs text-orange-500 mt-1">
                          <Phone className="h-3 w-3 inline mr-1" />
                          {application.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{application.program}</div>
                        <div className="text-sm text-orange-600">ID: {application.studentId}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 text-xs font-semibold rounded bg-orange-100 text-orange-800">
                        {application.category}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>12th: {application.marks["12th"]}%</div>
                        <div>JEE: {application.marks["JEE"]}%</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-orange-600">
                        {new Date(application.applicationDate).toLocaleDateString('en-IN')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded ${getStatusColor(application.status)}`}>
                        {getStatusIcon(application.status)}
                        <span className="ml-1">{application.status}</span>
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {application.status === 'pending' && (
                          <>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleApprove(application.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleReject(application.id)}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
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

        {showManualAdmission && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowManualAdmission(false)}>
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold text-blue-900">Manual Admission</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowManualAdmission(false)}><X className="h-5 w-5" /></Button>
              </div>
              <form onSubmit={handleSubmitManualAdmission} className="p-4 space-y-4">
                <div>
                  <Label htmlFor="aName">Applicant Name *</Label>
                  <Input id="aName" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="aEmail">Email *</Label>
                  <Input id="aEmail" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="aProgram">Program</Label>
                  <select id="aProgram" value={form.program} onChange={e => setForm(f => ({ ...f, program: e.target.value }))} className="mt-1 w-full rounded-md border border-blue-300 px-3 py-2 text-sm">
                    <option>B.E. Computer Science and Engineering</option>
                    <option>B.E. Electronics and Communication</option>
                    <option>B.E. Mechanical Engineering</option>
                    <option>B.E. Information Technology</option>
                  </select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" className="flex-1">Add Application</Button>
                  <Button type="button" variant="outline" onClick={() => setShowManualAdmission(false)}>Cancel</Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
