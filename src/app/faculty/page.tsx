"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  Users, 
  Calendar, 
  FileText,
  Clock,
  TrendingUp,
  Award,
  MessageSquare,
  BarChart3,
  Settings
} from "lucide-react"

export default function FacultyDashboard() {
  const facultyInfo = {
    name: "Dr. Sarah Smith",
    department: "Computer Science",
    title: "Associate Professor",
    email: "sarah.smith@college.edu",
    office: "Room 302, Building A"
  }

  const myCourses = [
    {
      code: "CS301",
      name: "Data Structures & Algorithms",
      students: 45,
      credits: 4,
      nextClass: "Today, 2:00 PM",
      room: "Room 205",
      averageGrade: "B+"
    },
    {
      code: "CS401",
      name: "Machine Learning",
      students: 32,
      credits: 4,
      nextClass: "Tomorrow, 10:00 AM",
      room: "Room 301",
      averageGrade: "A-"
    },
    {
      code: "CS201",
      name: "Introduction to Programming",
      students: 58,
      credits: 3,
      nextClass: "Friday, 9:00 AM",
      room: "Room 105",
      averageGrade: "B"
    }
  ]

  const todaySchedule = [
    {
      time: "9:00 AM",
      course: "Office Hours",
      type: "office",
      location: "Room 302"
    },
    {
      time: "10:00 AM",
      course: "Department Meeting",
      type: "meeting",
      location: "Conference Room"
    },
    {
      time: "2:00 PM",
      course: "CS301 - Data Structures",
      type: "class",
      location: "Room 205"
    },
    {
      time: "4:00 PM",
      course: "Faculty Research Group",
      type: "research",
      location: "Lab 401"
    }
  ]

  const pendingTasks = [
    {
      title: "Grade Midterm Exams - CS301",
      due: "Tomorrow",
      priority: "high",
      type: "grading"
    },
    {
      title: "Update Syllabus - CS401",
      due: "March 20",
      priority: "medium",
      type: "admin"
    },
    {
      title: "Submit Research Proposal",
      due: "March 25",
      priority: "high",
      type: "research"
    },
    {
      title: "Review Student Papers",
      due: "March 22",
      priority: "medium",
      type: "review"
    }
  ]

  const studentMessages = [
    {
      student: "Alex Johnson",
      subject: "Question about Assignment 3",
      course: "CS301",
      time: "2 hours ago",
      unread: true
    },
    {
      student: "Emily Davis",
      subject: "Office Hours Appointment",
      course: "CS401",
      time: "5 hours ago",
      unread: true
    },
    {
      student: "Michael Chen",
      subject: "Project Proposal Feedback",
      course: "CS301",
      time: "1 day ago",
      unread: false
    }
  ]

  return (
    <MainLayout userRole="faculty" userName={facultyInfo.name}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Welcome back, {facultyInfo.name}!</h1>
              <p className="mt-2 text-blue-700">{facultyInfo.title} • {facultyInfo.department}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-blue-600">Total Students</p>
                <p className="font-semibold">135</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-blue-600">Office Hours</p>
                <p className="font-semibold">Mon/Wed 9-11AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Faculty Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Active Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-blue-600">this semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Students</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">135</div>
              <p className="text-xs text-blue-600">across all courses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Avg Class Size</CardTitle>
              <BarChart3 className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-blue-600">students per class</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Pending Tasks</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-blue-600">require attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* My Courses */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                My Courses
              </CardTitle>
              <CardDescription>
                Courses you're teaching this semester
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myCourses.map((course, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <BookOpen className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-blue-800">{course.code}: {course.name}</p>
                          <p className="text-sm text-blue-600">{course.students} students</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-blue-600">{course.nextClass}</p>
                      <Button size="sm" variant="outline" className="mt-1">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full">
                  View All Messages
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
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
            Schedule Office Hours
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
