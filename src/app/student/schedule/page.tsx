"use client"

import React, { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Search, 
  Filter, 
  Download,
  Building,
  BookOpen,
  Users,
  AlertCircle,
  CheckCircle
} from "lucide-react"
import { indianStudents, indianCourses, getIndianStudentCourses } from "@/lib/indian-mock-data"

export default function StudentSchedulePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState<"week" | "month" | "list">("week")
  const [currentStudent] = useState(indianStudents[0]) // Rahul Patel

  const enrolledCourses = getIndianStudentCourses(currentStudent.id)

  // Generate schedule data
  const generateWeeklySchedule = () => {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    const timeSlots = [
      "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
      "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
    ]

    const schedule: { [key: string]: any[] } = {}
    
    days.forEach(day => {
      schedule[day] = []
      enrolledCourses.forEach(course => {
        course.schedule.forEach(sched => {
          if (sched.day === day) {
            const startTime = sched.time.split(" - ")[0]
            schedule[day].push({
              ...course,
              time: sched.time,
              room: sched.room,
              startTime: startTime
            })
          }
        })
      })
    })

    return schedule
  }

  const weeklySchedule = generateWeeklySchedule()

  const getTodaySchedule = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
    return weeklySchedule[today] || []
  }

  const getUpcomingClasses = () => {
    const allClasses = Object.entries(weeklySchedule).flatMap(([day, classes]) => 
      classes.map(cls => ({ ...cls, day }))
    )
    
    return allClasses.sort((a, b) => {
      const timeOrder = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]
      return timeOrder.indexOf(a.startTime) - timeOrder.indexOf(b.startTime)
    })
  }

  const getCourseColor = (courseCode: string) => {
    const colors = [
      "bg-blue-100 text-blue-800 border-blue-200",
      "bg-green-100 text-green-800 border-green-200",
      "bg-purple-100 text-purple-800 border-purple-200",
      "bg-orange-100 text-orange-800 border-orange-200",
      "bg-pink-100 text-pink-800 border-pink-200"
    ]
    
    const hash = courseCode.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return colors[hash % colors.length]
  }

  const todayClasses = getTodaySchedule()
  const upcomingClasses = getUpcomingClasses()

  return (
    <MainLayout userRole="student" userName={currentStudent.firstName + " " + currentStudent.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Class Schedule</h1>
              <p className="mt-2 text-blue-700">View your weekly timetable and class schedule</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Schedule
              </Button>
              <Button>
                <Calendar className="h-4 w-4 mr-2" />
                Add to Calendar
              </Button>
            </div>
          </div>
        </div>

        {/* Schedule Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Today's Classes</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayClasses.length}</div>
              <p className="text-xs text-blue-600">Scheduled today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Weekly</CardTitle>
              <Calendar className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingClasses.length}</div>
              <p className="text-xs text-blue-600">Classes this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Credit Hours</CardTitle>
              <BookOpen className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {enrolledCourses.reduce((sum, course) => sum + course.credits, 0)}
              </div>
              <p className="text-xs text-blue-600">This semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Next Class</CardTitle>
              <AlertCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">
                {todayClasses.length > 0 ? todayClasses[0].startTime : "No classes"}
              </div>
              <p className="text-xs text-blue-600">
                {todayClasses.length > 0 ? todayClasses[0].code : "today"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* View Mode Toggle */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setViewMode("week")}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  viewMode === "week"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-blue-600 hover:text-blue-800 hover:border-gray-300"
                }`}
              >
                Week View
              </button>
              <button
                onClick={() => setViewMode("month")}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  viewMode === "month"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-blue-600 hover:text-blue-800 hover:border-gray-300"
                }`}
              >
                Month View
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  viewMode === "list"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-blue-600 hover:text-blue-800 hover:border-gray-300"
                }`}
              >
                List View
              </button>
            </nav>
          </div>
        </div>

        {/* Today's Schedule */}
        {viewMode === "week" && (
          <>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Today's Schedule
                </CardTitle>
                <CardDescription>
                  Your classes for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {todayClasses.length > 0 ? (
                  <div className="space-y-4">
                    {todayClasses.map((cls, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex-shrink-0">
                          <div className={`w-3 h-3 rounded-full ${getCourseColor(cls.code).split(' ')[0]}`}></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3">
                            <span className={`px-2 py-1 text-xs font-semibold rounded ${getCourseColor(cls.code)}`}>
                              {cls.code}
                            </span>
                            <h3 className="font-medium text-gray-900">{cls.title}</h3>
                          </div>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-blue-600">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{cls.time}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>{cls.room}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="h-4 w-4" />
                              <span>{cls.instructor}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Classes Today</h3>
                    <p className="text-blue-600">Enjoy your day off!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Weekly Schedule Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Weekly Schedule
                </CardTitle>
                <CardDescription>
                  Your complete weekly timetable
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <div className="min-w-full">
                    <div className="grid grid-cols-6 gap-2">
                      {/* Time column */}
                      <div className="font-medium text-sm text-blue-700 p-2">Time</div>
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day => (
                        <div key={day} className="font-medium text-sm text-blue-700 p-2 text-center">
                          {day}
                        </div>
                      ))}
                      
                      {/* Schedule rows */}
                      {["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"].map(time => (
                        <React.Fragment key={time}>
                          <div className="font-medium text-sm text-blue-600 p-2">{time}</div>
                          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day => {
                            const classes = weeklySchedule[day] || []
                            const currentClass = classes.find(cls => cls.startTime === time)
                            
                            return (
                              <div key={`${day}-${time}`} className="p-1 min-h-[60px] border border-gray-200">
                                {currentClass && (
                                  <div className={`p-2 rounded text-xs ${getCourseColor(currentClass.code)} h-full`}>
                                    <div className="font-medium">{currentClass.code}</div>
                                    <div className="truncate">{currentClass.room}</div>
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* List View */}
        {viewMode === "list" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                All Classes
              </CardTitle>
              <CardDescription>
                Complete list of your enrolled classes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingClasses.map((cls, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex-shrink-0">
                      <div className={`w-3 h-3 rounded-full ${getCourseColor(cls.code).split(' ')[0]}`}></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${getCourseColor(cls.code)}`}>
                          {cls.code}
                        </span>
                        <h3 className="font-medium text-gray-900">{cls.title}</h3>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-blue-600">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{cls.day}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{cls.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{cls.room}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{cls.instructor}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Month View Placeholder */}
        {viewMode === "month" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Monthly Calendar
              </CardTitle>
              <CardDescription>
                Calendar view of your monthly schedule
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-blue-600">Monthly calendar view would be implemented here</p>
                  <p className="text-sm text-gray-400 mt-2">Showing all classes for the current month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  )
}
