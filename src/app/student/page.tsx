"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  Calendar, 
  FileText, 
  Award,
  Clock,
  Bell,
  TrendingUp,
  Users,
  CreditCard
} from "lucide-react"

export default function StudentDashboard() {
  const studentInfo = {
    name: "Alex Johnson",
    id: "STU2024001",
    program: "Computer Science",
    year: "Junior",
    gpa: "3.75",
    credits: "87"
  }

  const currentCourses = [
    {
      code: "CS301",
      name: "Data Structures & Algorithms",
      instructor: "Dr. Smith",
      credits: 4,
      grade: "A-",
      nextClass: "Today, 2:00 PM"
    },
    {
      code: "MATH205",
      name: "Linear Algebra",
      instructor: "Prof. Johnson",
      credits: 3,
      grade: "B+",
      nextClass: "Tomorrow, 10:00 AM"
    },
    {
      code: "ENG102",
      name: "Academic Writing",
      instructor: "Dr. Brown",
      credits: 3,
      grade: "A",
      nextClass: "Friday, 9:00 AM"
    }
  ]

  const upcomingEvents = [
    {
      title: "Midterm Exam - CS301",
      date: "March 15, 2024",
      time: "2:00 PM",
      type: "exam"
    },
    {
      title: "Project Deadline - MATH205",
      date: "March 18, 2024",
      time: "11:59 PM",
      type: "deadline"
    },
    {
      title: "Spring Break",
      date: "March 25, 2024",
      time: "All Day",
      type: "holiday"
    }
  ]

  const recentGrades = [
    {
      course: "CS301",
      assignment: "Midterm Exam",
      grade: "A-",
      score: "88%",
      date: "March 10, 2024"
    },
    {
      course: "MATH205",
      assignment: "Quiz #3",
      grade: "B+",
      score: "87%",
      date: "March 8, 2024"
    },
    {
      course: "ENG102",
      assignment: "Essay #2",
      grade: "A",
      score: "94%",
      date: "March 5, 2024"
    }
  ]

  return (
    <MainLayout userRole="student" userName={studentInfo.name}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Welcome back, {studentInfo.name}!</h1>
              <p className="mt-2 text-blue-700">Here's what's happening with your academics</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-blue-600">Student ID</p>
                <p className="font-semibold">{studentInfo.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-blue-600">Current GPA</p>
                <p className="font-semibold text-green-600">{studentInfo.gpa}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Student Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Program</CardTitle>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{studentInfo.program}</div>
              <p className="text-xs text-blue-600">{studentInfo.year} Year</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Credits</CardTitle>
              <Award className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{studentInfo.credits}</div>
              <p className="text-xs text-blue-600">of 120 total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Current Courses</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">5</div>
              <p className="text-xs text-blue-600">this semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Account Balance</CardTitle>
              <CreditCard className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">$2,450</div>
              <p className="text-xs text-blue-600">due April 1</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Courses */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Current Courses
              </CardTitle>
              <CardDescription>
                Your active courses this semester
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentCourses.map((course, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <BookOpen className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-blue-800">{course.code}: {course.name}</p>
                          <p className="text-sm text-blue-600">{course.instructor} • {course.credits} credits</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">{course.grade}</p>
                      <p className="text-xs text-blue-600 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {course.nextClass}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full">
                  View All Courses
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Upcoming Events
              </CardTitle>
              <CardDescription>
                Important dates and deadlines
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className={`p-2 rounded-lg ${
                      event.type === 'exam' ? 'bg-red-100' :
                      event.type === 'deadline' ? 'bg-orange-100' : 'bg-green-100'
                    }`}>
                      <Calendar className={`h-4 w-4 ${
                        event.type === 'exam' ? 'text-red-600' :
                        event.type === 'deadline' ? 'text-orange-600' : 'text-green-600'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-blue-800">{event.title}</p>
                      <p className="text-xs text-blue-600">{event.date} • {event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full">
                  View Calendar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Grades */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Recent Grades
            </CardTitle>
            <CardDescription>
              Your latest academic performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentGrades.map((grade, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-blue-800">{grade.course}</p>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">
                      {grade.grade}
                    </span>
                  </div>
                  <p className="text-sm text-blue-700">{grade.assignment}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm font-semibold">{grade.score}</p>
                    <p className="text-xs text-blue-600">{grade.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full">
                View All Grades
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <Button variant="outline" className="h-20 flex-col">
            <FileText className="h-6 w-6 mb-2" />
            Register for Courses
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <CreditCard className="h-6 w-6 mb-2" />
            Pay Tuition
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Award className="h-6 w-6 mb-2" />
            Request Transcript
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Bell className="h-6 w-6 mb-2" />
            View Announcements
          </Button>
        </div>
      </div>
    </MainLayout>
  )
}
