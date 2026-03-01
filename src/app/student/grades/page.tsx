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
  Award, 
  Search, 
  Filter, 
  Download,
  TrendingUp,
  Calendar,
  FileText,
  BarChart3,
  Target
} from "lucide-react"
import { indianStudents, indianGrades, indianCourses, getIndianStudentGrades } from "@/lib/indian-mock-data"

export default function StudentGradesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSemester, setFilterSemester] = useState("all")
  const [filterCourse, setFilterCourse] = useState("all")
  const [currentStudent] = useState(indianStudents[0]) // Rahul Patel

  const studentGrades = getIndianStudentGrades(currentStudent.id)
  const studentCourses = indianCourses.filter(course => 
    studentGrades.some(grade => grade.courseId === course.id)
  )

  const filteredGrades = studentGrades.filter(grade => {
    const matchesSearch = grade.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grade.assessmentType.toLowerCase().includes(searchTerm.toLowerCase())
    
    // Get course info for semester filtering
    const course = studentCourses.find(c => c.id === grade.courseId)
    const matchesCourse = filterCourse === "all" || grade.courseId === filterCourse
    
    return matchesSearch && matchesCourse
  })

  // Calculate statistics
  const calculateGPA = (grades: any[]) => {
    const gradePoints: { [key: string]: number } = {
      'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0
    }
    
    const totalPoints = grades.reduce((sum, grade) => {
      const letterGrade = "A-" // Mock grade - in real app this would come from data
      return sum + (gradePoints[letterGrade] || 0) * grade.weightage
    }, 0)
    
    const totalWeight = grades.reduce((sum, grade) => sum + grade.weightage, 0)
    
    return totalWeight > 0 ? (totalPoints / totalWeight).toFixed(2) : "0.00"
  }

  const getGradeColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    if (score >= 60) return "text-orange-600"
    return "text-red-600"
  }

  const getAssignmentTypeColor = (type: string) => {
    switch (type) {
      case "assignment": return "bg-blue-100 text-blue-800"
      case "quiz": return "bg-green-100 text-green-800"
      case "midterm": return "bg-purple-100 text-purple-800"
      case "final": return "bg-red-100 text-red-800"
      case "project": return "bg-orange-100 text-orange-800"
      case "participation": return "bg-gray-100 text-blue-800"
      default: return "bg-gray-100 text-blue-800"
    }
  }

  const getLetterGrade = (score: number) => {
    if (score >= 97) return "A+"
    if (score >= 93) return "A"
    if (score >= 90) return "A-"
    if (score >= 87) return "B+"
    if (score >= 83) return "B"
    if (score >= 80) return "B-"
    if (score >= 77) return "C+"
    if (score >= 73) return "C"
    if (score >= 70) return "C-"
    if (score >= 67) return "D+"
    if (score >= 63) return "D"
    return "F"
  }

  return (
    <MainLayout userRole="student" userName={currentStudent.firstName + " " + currentStudent.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Academic Grades</h1>
              <p className="mt-2 text-blue-700">View your grades, GPA, and academic performance</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Transcript
              </Button>
              <Button>
                <FileText className="h-4 w-4 mr-2" />
                Request Transcript
              </Button>
            </div>
          </div>
        </div>

        {/* Academic Summary */}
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
              <CardTitle className="text-sm font-medium text-blue-700">Total Credits</CardTitle>
              <Target className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentStudent.totalCredits}</div>
              <p className="text-xs text-blue-600">of 120 total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Average Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {filteredGrades.length > 0 
                  ? Math.round(filteredGrades.reduce((sum, g) => sum + (g.marksObtained / g.maxMarks * 100), 0) / filteredGrades.length)
                  : 0
                }%
              </div>
              <p className="text-xs text-blue-600">Across all assignments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Assignments</CardTitle>
              <FileText className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredGrades.length}</div>
              <p className="text-xs text-blue-600">Total graded</p>
            </CardContent>
          </Card>
        </div>

        {/* Grade Distribution Chart */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Grade Distribution
            </CardTitle>
            <CardDescription>
              Overview of your performance across different assignment types
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {["assignment", "quiz", "midsem", "endsem", "project", "practical"].map(type => {
                const typeGrades = filteredGrades.filter(g => g.assessmentType === type)
                const avgScore = typeGrades.length > 0 
                  ? Math.round(typeGrades.reduce((sum, g) => sum + (g.marksObtained / g.maxMarks * 100), 0) / typeGrades.length)
                  : 0
                
                return (
                  <div key={type} className="text-center p-4 border rounded-lg">
                    <div className="text-lg font-bold text-gray-900 capitalize">{type}</div>
                    <div className={`text-2xl font-bold mt-2 ${getGradeColor(avgScore)}`}>
                      {avgScore}%
                    </div>
                    <div className="text-sm text-blue-600 mt-1">
                      {typeGrades.length} items
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search assignments by title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex gap-2">
                <select
                  value={filterCourse}
                  onChange={(e) => setFilterCourse(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="all">All Courses</option>
                  {studentCourses.map(course => (
                    <option key={course.id} value={course.id}>{course.code}</option>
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

        {/* Grades Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Grade Details</CardTitle>
                <CardDescription>
                  {filteredGrades.length} assignments found
                </CardDescription>
              </div>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Grades
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Graded Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredGrades.map((grade) => {
                  const course = studentCourses.find(c => c.id === grade.courseId)
                  const percentage = Math.round((grade.marksObtained / grade.maxMarks) * 100)
                  const letterGrade = getLetterGrade(percentage)
                  
                  return (
                    <TableRow key={grade.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">{grade.title}</div>
                          {grade.feedback && (
                            <div className="text-sm text-blue-600 mt-1">
                              {grade.feedback}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{course?.code}</div>
                        <div className="text-sm text-blue-600">{course?.title}</div>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${getAssignmentTypeColor(grade.assessmentType)}`}>
                          {grade.assessmentType}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className={`font-bold ${getGradeColor(percentage)}`}>
                              {grade.marksObtained}/{grade.maxMarks}
                            </span>
                            <span className={`font-medium ${getGradeColor(percentage)}`}>
                              {percentage}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                percentage >= 90 ? 'bg-green-500' :
                                percentage >= 80 ? 'bg-blue-500' :
                                percentage >= 70 ? 'bg-yellow-500' :
                                percentage >= 60 ? 'bg-orange-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 text-sm font-bold rounded ${getGradeColor(percentage)}`}>
                          {letterGrade}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">{grade.weightage}%</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1 text-sm">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span>{new Date(grade.gradedDate).toLocaleDateString()}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            Appeal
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
      </div>
    </MainLayout>
  )
}
