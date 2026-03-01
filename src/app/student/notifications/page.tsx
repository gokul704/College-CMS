"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Bell, 
  CheckCircle, 
  AlertCircle, 
  Info,
  Calendar,
  BookOpen,
  Trash2
} from "lucide-react"
import { indianStudents } from "@/lib/indian-mock-data"
import { showNotification } from "@/lib/export-utils"

type NotificationType = "info" | "success" | "warning" | "academic"

interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  date: string
  read: boolean
  link?: string
}

export default function StudentNotificationsPage() {
  const [currentStudent] = useState(indianStudents[0])
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: "n1", type: "academic", title: "Midsem Results Published", message: "Results for CS301, MA301 are now available on the Marks page.", date: "2024-03-18T10:00:00", read: false, link: "/student/grades" },
    { id: "n2", type: "info", title: "Fee Payment Reminder", message: "Next installment of ₹12,250 is due on 2024-04-01.", date: "2024-03-15T09:00:00", read: false, link: "/student/finance" },
    { id: "n3", type: "success", title: "Course Registration Confirmed", message: "Your registration for 6 courses this semester has been confirmed.", date: "2024-03-10T14:30:00", read: true },
    { id: "n4", type: "warning", title: "Attendance Alert", message: "Your attendance in MA301 is below 75%. Please contact the faculty.", date: "2024-03-08T11:00:00", read: false, link: "/student/courses" },
    { id: "n5", type: "academic", title: "Assignment Deadline", message: "CS301 – Assignment 2 submission deadline is 2024-03-25.", date: "2024-03-05T16:00:00", read: true },
    { id: "n6", type: "info", title: "Library Notice", message: "Central library will remain closed on 2024-03-22 for maintenance.", date: "2024-03-01T08:00:00", read: true },
  ])

  const filtered = filter === "unread" ? notifications.filter(n => !n.read) : notifications
  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
    showNotification("Marked as read", "success")
  }

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    showNotification("All notifications marked as read", "success")
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
    showNotification("Notification removed", "info")
  }

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case "success": return <CheckCircle className="h-5 w-5 text-green-600" />
      case "warning": return <AlertCircle className="h-5 w-5 text-amber-600" />
      case "academic": return <BookOpen className="h-5 w-5 text-blue-600" />
      default: return <Info className="h-5 w-5 text-blue-600" />
    }
  }

  const getBg = (type: NotificationType) => {
    switch (type) {
      case "success": return "bg-green-50 border-green-200"
      case "warning": return "bg-amber-50 border-amber-200"
      case "academic": return "bg-blue-50 border-blue-200"
      default: return "bg-slate-50 border-slate-200"
    }
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    const now = new Date()
    const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
    if (diffDays === 0) return "Today"
    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
  }

  return (
    <MainLayout userRole="student" userName={currentStudent.firstName + " " + currentStudent.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Notifications</h1>
              <p className="mt-2 text-blue-700">Your announcements, reminders, and updates</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as "all" | "unread")}
                className="px-3 py-2 border border-blue-300 rounded-md text-sm bg-white text-blue-900"
              >
                <option value="all">All</option>
                <option value="unread">Unread ({unreadCount})</option>
              </select>
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllRead}>
                  Mark all read
                </Button>
              )}
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="h-5 w-5 mr-2" />
              Notifications
            </CardTitle>
            <CardDescription>
              {filtered.length} notification{filtered.length !== 1 ? "s" : ""}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-blue-600">
                <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="font-medium">No notifications</p>
                <p className="text-sm mt-1">When you have new notifications, they will appear here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((n) => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-4 p-4 rounded-lg border ${getBg(n.type)} ${!n.read ? "ring-1 ring-blue-200" : ""}`}
                  >
                    <div className="flex-shrink-0 mt-0.5">{getIcon(n.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className={`font-medium ${!n.read ? "text-blue-900" : "text-blue-800"}`}>{n.title}</p>
                          <p className="text-sm text-blue-700 mt-1">{n.message}</p>
                          <p className="text-xs text-blue-500 mt-2 flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(n.date)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {!n.read && (
                            <Button variant="ghost" size="sm" onClick={() => markAsRead(n.id)}>
                              Mark read
                            </Button>
                          )}
                          {n.link && (
                            <Button variant="outline" size="sm" asChild>
                              <a href={n.link}>View</a>
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" className="text-red-600" onClick={() => deleteNotification(n.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
