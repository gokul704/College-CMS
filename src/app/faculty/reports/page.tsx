"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BarChart3, 
  Download, 
  FileText,
  Users,
  BookOpen,
  TrendingUp,
  Award
} from "lucide-react"
import { indianFaculty, getIndianFacultyCourses } from "@/lib/indian-mock-data"
import { showNotification } from "@/lib/export-utils"

const reportTypes = [
  { id: "course-performance", title: "Course Performance", description: "Grades and attendance by course", color: "bg-blue-100 text-blue-800", icon: BookOpen },
  { id: "enrollment", title: "Enrollment Summary", description: "Student enrollment across your courses", color: "bg-green-100 text-green-800", icon: Users },
  { id: "grades-distribution", title: "Grades Distribution", description: "Grade distribution and statistics", color: "bg-purple-100 text-purple-800", icon: BarChart3 },
  { id: "attendance", title: "Attendance Report", description: "Attendance summary by course", color: "bg-amber-100 text-amber-800", icon: TrendingUp },
]

export default function FacultyReportsPage() {
  const [currentFaculty] = useState(indianFaculty[0])
  const facultyCourses = getIndianFacultyCourses(currentFaculty.id)

  const stats = {
    totalStudents: facultyCourses.reduce((sum, c) => sum + c.currentEnrollment, 0),
    avgEnrollment: Math.round(facultyCourses.reduce((sum, c) => sum + c.currentEnrollment, 0) / facultyCourses.length) || 0,
    coursesCount: facultyCourses.length,
  }

  const handleGenerateReport = (reportId: string) => {
    const report = reportTypes.find(r => r.id === reportId)
    showNotification(`${report?.title || reportId} generated successfully!`, "success")
  }

  return (
    <MainLayout userRole="faculty" userName={currentFaculty.firstName + " " + currentFaculty.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Reports</h1>
              <p className="mt-2 text-blue-700">Generate and download teaching reports</p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{stats.coursesCount}</div>
              <p className="text-xs text-blue-600">This semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{stats.totalStudents}</div>
              <p className="text-xs text-blue-600">Across all courses</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Avg Class Size</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{stats.avgEnrollment}</div>
              <p className="text-xs text-blue-600">Students per course</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Department</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-blue-900">{currentFaculty.department}</div>
              <p className="text-xs text-blue-600">Your department</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Available Reports
            </CardTitle>
            <CardDescription>
              Generate reports for your courses and students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reportTypes.map((report) => {
                const Icon = report.icon
                return (
                  <div
                    key={report.id}
                    className="flex items-start gap-4 p-4 border rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${report.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-blue-900">{report.title}</h3>
                      <p className="text-sm text-blue-600 mt-1">{report.description}</p>
                      <Button
                        className="mt-3"
                        size="sm"
                        onClick={() => handleGenerateReport(report.id)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Generate
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
