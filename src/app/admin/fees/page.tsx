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
  CreditCard, 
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
  Mail,
  TrendingUp,
  Users,
  IndianRupee
} from "lucide-react"
import { indianStudents } from "@/lib/indian-mock-data"
import { showNotification } from "@/lib/export-utils"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"

const initialFeeRecords = [
    {
      id: "fee-001",
      studentId: "STU2024001",
      studentName: "Rahul Patel",
      email: "rahul.patel@email.com",
      program: "B.E. Computer Science and Engineering",
      year: "3-1",
      semester: "5th Semester",
      totalFees: 85000,
      paidAmount: 85000,
      dueAmount: 0,
      status: "paid",
      paymentDate: "2024-01-15",
      paymentMethod: "Online",
      transactionId: "TXN123456789",
      dueDate: "2024-01-31",
      category: "Tuition Fees"
    },
    {
      id: "fee-002",
      studentId: "STU2024002", 
      studentName: "Ananya Reddy",
      email: "ananya.reddy@email.com",
      program: "B.E. Electronics and Communication",
      year: "3-2",
      semester: "6th Semester",
      totalFees: 85000,
      paidAmount: 42500,
      dueAmount: 42500,
      status: "partial",
      paymentDate: "2024-01-20",
      paymentMethod: "Bank Transfer",
      transactionId: "TXN987654321",
      dueDate: "2024-02-15",
      category: "Tuition Fees"
    },
    {
      id: "fee-003",
      studentId: "STU2024003",
      studentName: "Vijay Kumar", 
      email: "vijay.kumar@email.com",
      program: "B.E. Mechanical Engineering",
      year: "4-1",
      semester: "7th Semester",
      totalFees: 85000,
      paidAmount: 0,
      dueAmount: 85000,
      status: "pending",
      paymentDate: null,
      paymentMethod: null,
      transactionId: null,
      dueDate: "2024-02-28",
      category: "Tuition Fees"
    },
    {
      id: "fee-004",
      studentId: "STU2024004",
      studentName: "Priya Sharma",
      email: "priya.sharma@email.com", 
      program: "B.E. Information Technology",
      year: "2-1",
      semester: "3rd Semester",
      totalFees: 85000,
      paidAmount: 85000,
      dueAmount: 0,
      status: "paid",
      paymentDate: "2024-01-10",
      paymentMethod: "Online",
      transactionId: "TXN456789123",
      dueDate: "2024-01-31",
      category: "Tuition Fees"
    },
    {
      id: "fee-005",
      studentId: "STU2024005",
      studentName: "Amit Singh",
      email: "amit.singh@email.com",
      program: "B.E. Civil Engineering",
      year: "1-2", 
      semester: "2nd Semester",
      totalFees: 85000,
      paidAmount: 25500,
      dueAmount: 59500,
      status: "partial",
      paymentDate: "2024-01-25",
      paymentMethod: "Cash",
      transactionId: "CASH789456123",
      dueDate: "2024-02-10",
      category: "Tuition Fees"
    }
  ]

export default function AdminFeesPage() {
  const [feeRecords, setFeeRecords] = useState(initialFeeRecords)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedFees, setSelectedFees] = useState<string[]>([])
  const [showAddFeeModal, setShowAddFeeModal] = useState(false)
  const [feeForm, setFeeForm] = useState({ studentName: "", studentId: "", email: "", totalFees: 85000 })

  const filteredFees = feeRecords.filter(fee => {
    const matchesSearch = fee.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === "all" || fee.status === selectedStatus
    
    return matchesSearch && matchesStatus
  })

  const handleSelectAll = () => {
    if (selectedFees.length === filteredFees.length) {
      setSelectedFees([])
    } else {
      setSelectedFees(filteredFees.map(fee => fee.id))
    }
  }

  const handleSelectFee = (feeId: string) => {
    setSelectedFees(prev => 
      prev.includes(feeId) 
        ? prev.filter(id => id !== feeId)
        : [...prev, feeId]
    )
  }

  const handleSendReminder = (feeId: string) => {
    showNotification(`Payment reminder sent successfully!`, 'success')
  }

  const handleExport = () => {
    showNotification('Fees data exported successfully!', 'success')
  }

  const handleSubmitAddFee = (e: React.FormEvent) => {
    e.preventDefault()
    if (!feeForm.studentName.trim() || !feeForm.studentId.trim()) {
      showNotification('Please enter student name and ID', 'error')
      return
    }
    const newFee = {
      id: `fee-${Date.now()}`,
      studentId: feeForm.studentId.trim(),
      studentName: feeForm.studentName.trim(),
      email: feeForm.email.trim() || `${feeForm.studentId.toLowerCase().replace(/\s/g, ".")}@email.com`,
      program: "B.E. Computer Science and Engineering",
      year: "1-1",
      semester: "1st Semester",
      totalFees: Number(feeForm.totalFees) || 85000,
      paidAmount: 0,
      dueAmount: Number(feeForm.totalFees) || 85000,
      status: "pending" as const,
      paymentDate: null,
      paymentMethod: null,
      transactionId: null,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      category: "Tuition Fees",
    }
    setFeeRecords(prev => [...prev, newFee as (typeof prev)[number]])
    setFeeForm({ studentName: "", studentId: "", email: "", totalFees: 85000 })
    setShowAddFeeModal(false)
    showNotification('Fee structure added successfully!', 'success')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-blue-600"
      case "partial": return "bg-yellow-100 text-yellow-800"
      case "pending": return "bg-red-100 text-red-800"
      case "overdue": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-blue-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid": return <CheckCircle className="h-4 w-4" />
      case "partial": return <Clock className="h-4 w-4" />
      case "pending": return <XCircle className="h-4 w-4" />
      case "overdue": return <XCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  // Calculate statistics
  const totalFeesCollected = feeRecords.reduce((sum, fee) => sum + fee.paidAmount, 0)
  const totalFeesDue = feeRecords.reduce((sum, fee) => sum + fee.dueAmount, 0)
  const paidStudents = feeRecords.filter(fee => fee.status === 'paid').length
  const pendingStudents = feeRecords.filter(fee => fee.status === 'pending').length

  return (
    <MainLayout userRole="admin" userName="Admin User">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">Fees Management</h1>
              <p className="mt-2 text-blue-700">Manage student tuition fees and payment records</p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-2">
              <Button variant="outline" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button onClick={() => setShowAddFeeModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Fee Structure
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Total Collected</CardTitle>
              <IndianRupee className="h-4 w-4 text-blue-700" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">₹{totalFeesCollected.toLocaleString('en-IN')}</div>
              <p className="text-xs text-orange-500">This semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Pending Amount</CardTitle>
              <TrendingUp className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">₹{totalFeesDue.toLocaleString('en-IN')}</div>
              <p className="text-xs text-orange-500">Outstanding fees</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Paid Students</CardTitle>
              <CheckCircle className="h-4 w-4 text-blue-700" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{paidStudents}</div>
              <p className="text-xs text-orange-500">Fully paid</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Pending Students</CardTitle>
              <Users className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{pendingStudents}</div>
              <p className="text-xs text-orange-500">Payment pending</p>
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
                    placeholder="Search fee records by student name, email, or ID..."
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
                  <option value="paid">Paid</option>
                  <option value="partial">Partial</option>
                  <option value="pending">Pending</option>
                  <option value="overdue">Overdue</option>
                </select>
                
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fees Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <CardTitle>Fee Records</CardTitle>
                <CardDescription>
                  {filteredFees.length} fee records found
                </CardDescription>
              </div>
              {selectedFees.length > 0 && (
                <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
                  <span className="text-sm text-orange-600 w-full sm:w-auto">
                    {selectedFees.length} selected
                  </span>
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Reminders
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
                      checked={selectedFees.length === filteredFees.length}
                      onChange={handleSelectAll}
                      className="rounded"
                    />
                  </TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Semester</TableHead>
                  <TableHead>Total Fees</TableHead>
                  <TableHead>Paid</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFees.map((fee) => (
                  <TableRow key={fee.id}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedFees.includes(fee.id)}
                        onChange={() => handleSelectFee(fee.id)}
                        className="rounded"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-orange-900">
                          {fee.studentName}
                        </div>
                        <div className="text-sm text-orange-600">{fee.email}</div>
                        <div className="text-xs text-orange-500 mt-1">
                          ID: {fee.studentId}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">{fee.program}</div>
                        <div className="text-orange-600">Year: {fee.year}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-orange-600">{fee.semester}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-orange-900">
                        ₹{fee.totalFees.toLocaleString('en-IN')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`font-medium ${
                        fee.paidAmount === fee.totalFees ? 'text-blue-700' : 'text-yellow-600'
                      }`}>
                        ₹{fee.paidAmount.toLocaleString('en-IN')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`font-medium ${
                        fee.dueAmount === 0 ? 'text-blue-700' : 'text-red-600'
                      }`}>
                        ₹{fee.dueAmount.toLocaleString('en-IN')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-orange-600">
                        {new Date(fee.dueDate).toLocaleDateString('en-IN')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded ${getStatusColor(fee.status)}`}>
                        {getStatusIcon(fee.status)}
                        <span className="ml-1">{fee.status}</span>
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {fee.status === 'pending' && (
                          <Button variant="outline" size="sm" onClick={() => handleSendReminder(fee.id)}>
                            <Mail className="h-4 w-4 mr-1" />
                            Reminder
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {showAddFeeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowAddFeeModal(false)}>
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold text-blue-900">Add Fee Structure</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowAddFeeModal(false)}><X className="h-5 w-5" /></Button>
              </div>
              <form onSubmit={handleSubmitAddFee} className="p-4 space-y-4">
                <div>
                  <Label htmlFor="feeStudentName">Student Name *</Label>
                  <Input id="feeStudentName" value={feeForm.studentName} onChange={e => setFeeForm(f => ({ ...f, studentName: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="feeStudentId">Student ID *</Label>
                  <Input id="feeStudentId" value={feeForm.studentId} onChange={e => setFeeForm(f => ({ ...f, studentId: e.target.value }))} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="feeEmail">Email</Label>
                  <Input id="feeEmail" type="email" value={feeForm.email} onChange={e => setFeeForm(f => ({ ...f, email: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="feeTotal">Total Fees (₹) *</Label>
                  <Input id="feeTotal" type="number" value={feeForm.totalFees} onChange={e => setFeeForm(f => ({ ...f, totalFees: Number(e.target.value) || 0 }))} className="mt-1" min={0} />
                </div>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" className="flex-1">Add Fee Structure</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddFeeModal(false)}>Cancel</Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
