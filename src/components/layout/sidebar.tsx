"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  Home, 
  Users, 
  BookOpen, 
  UserCheck, 
  Settings, 
  Calendar,
  FileText,
  CreditCard,
  BarChart3,
  Bell,
  HelpCircle
} from "lucide-react"

interface SidebarProps {
  userRole: "admin" | "student" | "faculty"
  isOpen?: boolean
}

const navigationItems = {
  admin: [
    { name: "Dashboard", href: "/admin", icon: Home },
    { name: "Students", href: "/admin/students", icon: Users },
    { name: "Faculty", href: "/admin/faculty", icon: UserCheck },
    { name: "Courses", href: "/admin/courses", icon: BookOpen },
    { name: "Departments", href: "/admin/departments", icon: Users },
    { name: "Admissions", href: "/admin/admissions", icon: FileText },
    { name: "Fees", href: "/admin/fees", icon: CreditCard },
    { name: "Reports", href: "/admin/reports", icon: BarChart3 },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ],
  student: [
    { name: "Dashboard", href: "/student", icon: Home },
    { name: "My Courses", href: "/student/courses", icon: BookOpen },
    { name: "Schedule", href: "/student/schedule", icon: Calendar },
    { name: "Marks", href: "/student/grades", icon: FileText },
    { name: "Fees", href: "/student/finance", icon: CreditCard },
    { name: "Notifications", href: "/student/notifications", icon: Bell },
  ],
  faculty: [
    { name: "Dashboard", href: "/faculty", icon: Home },
    { name: "My Courses", href: "/faculty/courses", icon: BookOpen },
    { name: "Students", href: "/faculty/students", icon: Users },
    { name: "Grading", href: "/faculty/grades", icon: FileText },
    { name: "Schedule", href: "/faculty/schedule", icon: Calendar },
    { name: "Reports", href: "/faculty/reports", icon: BarChart3 },
  ],
}

export function Sidebar({ userRole, isOpen = true }: SidebarProps) {
  const pathname = usePathname()
  const navigation = navigationItems[userRole]

  return (
    <div className={cn(
      "bg-blue-900 text-white transition-all duration-300 ease-in-out h-screen",
      isOpen ? "w-64" : "w-0 md:w-16"
    )}>
      <div className="flex flex-col h-full overflow-y-auto">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 border-b border-blue-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            {isOpen && (
              <span className="text-white font-semibold">CMS</span>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-blue-200 hover:bg-blue-800 hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {isOpen && (
                  <span className="ml-3">{item.name}</span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Help Section */}
        <div className="px-4 py-4 border-t border-orange-800">
          <Link
            href="/help"
            className="flex items-center px-3 py-2 text-sm font-medium text-orange-200 rounded-md hover:bg-orange-800 hover:text-white transition-colors"
          >
            <HelpCircle className="h-5 w-5 flex-shrink-0" />
            {isOpen && (
              <span className="ml-3">Help & Support</span>
            )}
          </Link>
        </div>
      </div>
    </div>
  )
}
