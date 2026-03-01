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
  FileText, 
  Search, 
  Download,
  Users,
  BookOpen,
  Save,
  Filter
} from "lucide-react"
import { indianFaculty, getIndianFacultyCourses } from "@/lib/indian-mock-data"
import { showNotification } from "@/lib/export-utils"

export default function FacultyGradesPage() {
  const [currentFaculty] = useState(indianFaculty[0])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)

  const facultyCourses = getIndianFacultyCourses(currentFaculty.id)
  const filteredCourses = facultyCourses.filter(c =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Mock grade entries for first course
  const gradeEntries = [
    { id: "g1", studentId: "STU2024001", studentName: "Rahul Patel", assessmentType: "Internal 1", maxMarks: 20, marksObtained: 17 },
    { id: "g2", studentId: "STU2024002", studentName: "Ananya Reddy", assessmentType: "Internal 1", maxMarks: 20, marksObtained: 19 },
    { id: "g3", studentId: "STU2024003", studentName: "Vijay Kumar", assessmentType: "Internal 1", maxMarks: 20, marksObtained: 14 },
    { id: "g4", studentId: "STU2024004", studentName: "Priya Sharma", assessmentType: "Internal 1", maxMarks: 20, marksObtained: 18 },
  ]

  const handleSaveGrades = () => {
    showNotification("Grades saved successfully!", "success")
  }

  const getGradeColor = (obtained: number, max: number) => {
    const pct = (obtained / max) * 100
    if (pct >= 90) return "text-green-600"
    if (pct >= 75) return "text-blue-600"
    if (pct >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <MainLayout userRole="faculty" userName={currentFaculty.firstName + " " + currentFaculty.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900">Grading</h1>
          <p className="mt-2 text-blue-700">Enter and manage student grades for your courses</p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-blue-400" />
              <Input
                placeholder="Search by course code or title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                My Courses
              </CardTitle>
              <CardDescription>Select a course to enter grades</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredCourses.map((course) => (
                  <button
                    key={course.id}
                    onClick={() => setSelectedCourse(selectedCourse === course.id ? null : course.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                      selectedCourse === course.id ? "bg-blue-100 border-blue-400 text-blue-900" : "hover:bg-blue-50 border-blue-200"
                    }`}
                  >
                    <div className="font-medium">{course.code}</div>
                    <div className="text-sm text-blue-600 truncate">{course.title}</div>
                    <div className="text-xs text-blue-500 mt-1">{course.currentEnrollment} students</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-2">
            {selectedCourse ? (
              <Card>
                <CardHeader>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle>Grade Sheet</CardTitle>
                      <CardDescription>
                        {facultyCourses.find(c => c.id === selectedCourse)?.code} – Enter marks
                      </CardDescription>
                    </div>
                    <Button onClick={handleSaveGrades}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Grades
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student ID</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Assessment</TableHead>
                        <TableHead>Marks</TableHead>
                        <TableHead>Percentage</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {gradeEntries.map((row) => {
                        const pct = Math.round((row.marksObtained / row.maxMarks) * 100)
                        return (
                          <TableRow key={row.id}>
                            <TableCell className="font-medium">{row.studentId}</TableCell>
                            <TableCell>{row.studentName}</TableCell>
                            <TableCell>{row.assessmentType}</TableCell>
                            <TableCell>
                              <span className={getGradeColor(row.marksObtained, row.maxMarks)}>
                                {row.marksObtained} / {row.maxMarks}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className={`font-medium ${getGradeColor(row.marksObtained, row.maxMarks)}`}>
                                {pct}%
                              </span>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-12 text-center text-blue-600">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="font-medium">Select a course</p>
                  <p className="text-sm mt-1">Choose a course from the list to enter or view grades.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
