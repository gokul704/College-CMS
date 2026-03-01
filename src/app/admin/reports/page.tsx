"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  BookOpen, 
  DollarSign,
  Calendar,
  Download,
  Filter,
  FileText,
  PieChart,
  Activity,
  Award,
  Clock,
  Search,
  Eye
} from "lucide-react"
import { showNotification } from "@/lib/export-utils"

export default function AdminReportsPage() {
  const [selectedReport, setSelectedReport] = useState("")
  const [dateRange, setDateRange] = useState("current-semester")
  const [isGenerating, setIsGenerating] = useState(false)

  const reportTypes = [
    {
      id: "enrollment",
      title: "Enrollment Report",
      description: "Student enrollment statistics and trends",
      icon: Users,
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: "academic",
      title: "Academic Performance",
      description: "Student grades and CGPA analysis",
      icon: Award,
      color: "bg-blue-100 text-blue-700"
    },
    {
      id: "financial",
      title: "Financial Report",
      description: "Fee collection and revenue analysis",
      icon: DollarSign,
      color: "bg-blue-100 text-blue-700"
    },
    {
      id: "faculty",
      title: "Faculty Report",
      description: "Faculty workload and performance metrics",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-700"
    },
    {
      id: "attendance",
      title: "Attendance Report",
      description: "Student and faculty attendance statistics",
      icon: Clock,
      color: "bg-blue-100 text-blue-700"
    },
    {
      id: "infrastructure",
      title: "Infrastructure Report",
      description: "Classroom and lab utilization metrics",
      icon: Activity,
      color: "bg-blue-100 text-blue-700"
    }
  ]

  const handleGenerateReport = (reportId: string) => {
    setSelectedReport(reportId)
    setIsGenerating(true)
    
    // Simulate report generation
    setTimeout(() => {
      setIsGenerating(false)
      showNotification(`${reportTypes.find(r => r.id === reportId)?.title} generated successfully!`, 'success')
    }, 2000)
  }

  const handleDownloadReport = (reportId: string) => {
    showNotification(`Report downloaded successfully!`, 'success')
  }

  const handleScheduleReport = (reportId: string) => {
    showNotification(`Report scheduled for monthly generation!`, 'success')
  }

  // Mock statistics
  const stats = {
    totalStudents: 2847,
    totalFaculty: 186,
    totalCourses: 342,
    avgCGPA: 8.45,
    feeCollection: 24500000,
    attendanceRate: 92.5
  }

  return (
    <MainLayout userRole="admin" userName="Admin User">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">Reports & Analytics</h1>
              <p className="mt-2 text-blue-700">Generate and analyze institutional reports</p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-2">
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Reports
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export All
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-900">{stats.totalStudents}</div>
                  <div className="text-xs text-blue-600">Students</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-blue-700" />
                <div>
                  <div className="text-2xl font-bold text-blue-900">{stats.totalFaculty}</div>
                  <div className="text-xs text-blue-600">Faculty</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <FileText className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-900">{stats.totalCourses}</div>
                  <div className="text-xs text-blue-600">Courses</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Award className="h-8 w-8 text-blue-700" />
                <div>
                  <div className="text-2xl font-bold text-blue-900">{stats.avgCGPA}</div>
                  <div className="text-xs text-blue-600">Avg CGPA</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-8 w-8 text-blue-700" />
                <div>
                  <div className="text-2xl font-bold text-blue-900">₹{(stats.feeCollection/100000).toFixed(1)}L</div>
                  <div className="text-xs text-blue-600">Fees Collected</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-900">{stats.attendanceRate}%</div>
                  <div className="text-xs text-blue-600">Attendance</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-blue-400" />
                  <Input
                    placeholder="Search reports..."
                    className="pl-10 border-blue-200 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-3 py-2 border border-blue-300 rounded-md text-sm bg-white"
                >
                  <option value="current-semester">Current Semester</option>
                  <option value="last-semester">Last Semester</option>
                  <option value="current-year">Current Year</option>
                  <option value="custom">Custom Range</option>
                </select>
                
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {reportTypes.map((report) => (
            <Card key={report.id} className="hover:shadow-lg transition-shadow border-orange-200">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${report.color} rounded-lg flex items-center justify-center`}>
                    <report.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {report.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-2">
                  <Button 
                    className="w-full" 
                    onClick={() => handleGenerateReport(report.id)}
                    disabled={isGenerating && selectedReport === report.id}
                  >
                    {isGenerating && selectedReport === report.id ? (
                      <>
                        <Clock className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Generate Report
                      </>
                    )}
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDownloadReport(report.id)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleScheduleReport(report.id)}
                    >
                      <Calendar className="h-4 w-4 mr-1" />
                      Schedule
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <CardTitle>Recent Reports</CardTitle>
                <CardDescription>
                  Previously generated reports
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="flex-shrink-0">
                <FileText className="h-4 w-4 mr-2" />
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  name: "Enrollment Report - Current Semester",
                  date: "2024-02-15",
                  type: "enrollment",
                  size: "2.4 MB"
                },
                {
                  name: "Academic Performance - Current Semester",
                  date: "2024-02-10",
                  type: "academic",
                  size: "1.8 MB"
                },
                {
                  name: "Financial Report - January 2024",
                  date: "2024-02-01",
                  type: "financial",
                  size: "3.1 MB"
                },
                {
                  name: "Faculty Workload - Current Semester",
                  date: "2024-01-28",
                  type: "faculty",
                  size: "1.5 MB"
                }
              ].map((report, index) => (
                <div key={index} className="flex flex-col gap-3 p-4 border border-orange-200 rounded-lg sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-1 items-center space-x-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-orange-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-orange-900 truncate">{report.name}</div>
                      <div className="text-sm text-orange-600">
                        Generated on {report.date} • {report.size}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                Enrollment Trends
              </CardTitle>
              <CardDescription>
                Student enrollment over the past 6 semesters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-orange-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-orange-300 mx-auto mb-4" />
                  <p className="text-orange-600">Chart visualization would go here</p>
                  <p className="text-sm text-orange-500">Integration with charting library needed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="h-5 w-5" />
                Department Distribution
              </CardTitle>
              <CardDescription>
                Students across different departments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-orange-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-orange-300 mx-auto mb-4" />
                  <p className="text-orange-600">Pie chart visualization would go here</p>
                  <p className="text-sm text-orange-500">Integration with charting library needed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
