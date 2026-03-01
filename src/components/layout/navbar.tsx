"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { 
  GraduationCap, 
  Menu, 
  X, 
  Bell, 
  Settings, 
  LogOut,
  User,
  BookOpen,
  Users,
  Shield,
  Award,
  Calendar,
  CreditCard
} from "lucide-react"

interface NavbarProps {
  userRole: "admin" | "student" | "faculty"
  userName: string
}

export default function Navbar({ userRole, userName }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    setIsUserMenuOpen(false)
    setIsMobileMenuOpen(false)
    router.push("/login")
  }

  const getRoleSpecificLinks = () => {
    switch (userRole) {
      case "admin":
        return [
          { href: "/admin", label: "Dashboard", icon: Shield },
          { href: "/admin/students", label: "Students", icon: Users },
          { href: "/admin/faculty", label: "Faculty", icon: User },
          { href: "/admin/courses", label: "Courses", icon: BookOpen },
          { href: "/admin/departments", label: "Departments", icon: Shield },
        ]
      case "student":
        return [
          { href: "/student", label: "Dashboard", icon: Shield },
          { href: "/student/courses", label: "Courses", icon: BookOpen },
          { href: "/student/grades", label: "Marks", icon: Award },
          { href: "/student/schedule", label: "Schedule", icon: Calendar },
          { href: "/student/finance", label: "Fees", icon: CreditCard },
        ]
      case "faculty":
        return [
          { href: "/faculty", label: "Dashboard", icon: Shield },
          { href: "/faculty/courses", label: "Courses", icon: BookOpen },
          { href: "/faculty/students", label: "Students", icon: Users },
          { href: "/faculty/grades", label: "Grading", icon: Award },
          { href: "/faculty/schedule", label: "Schedule", icon: Calendar },
        ]
      default:
        return []
    }
  }

  const links = getRoleSpecificLinks()

  return (
    <nav className="bg-white shadow-lg border-b border-blue-200 fixed top-0 left-0 right-0 z-50 w-full min-w-0">
      <div className="w-full min-w-0 mx-auto px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center h-14 sm:h-16 gap-2">
          {/* Logo and Desktop Navigation */}
          <div className="flex items-center min-w-0 flex-1">
            <div className="flex items-center gap-2 sm:space-x-3 min-w-0">
              <div className="w-8 h-8 flex-shrink-0 bg-blue-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-base sm:text-xl font-bold text-blue-800 truncate hidden sm:inline">CollegeCMS</span>
              <span className="text-base font-bold text-blue-800 truncate sm:hidden">CMS</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6 ml-4 lg:ml-10">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-blue-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side items */}
          <div className="flex items-center gap-1 sm:space-x-4 flex-shrink-0">
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
              <Bell className="h-5 w-5" />
            </Button>

            {/* User menu */}
            <div className="hidden md:block relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-3 px-2 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                aria-expanded={isUserMenuOpen}
                aria-haspopup="true"
              >
                <div className="text-right">
                  <p className="text-sm font-medium text-blue-900">{userName}</p>
                  <p className="text-xs text-blue-600 capitalize">{userRole}</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-blue-600" />
                </div>
              </button>
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-1 w-48 py-1 bg-white rounded-lg shadow-lg border border-blue-200 z-50">
                  <Link
                    href={userRole === "admin" ? "/admin/settings" : "/"}
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-blue-800 hover:bg-blue-50"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-blue-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-blue-200 py-4">
            <div className="space-y-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center space-x-3 text-blue-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              ))}
              <div className="border-t border-blue-200 pt-3 mt-3">
                <div className="flex items-center space-x-3 px-3 py-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-900">{userName}</p>
                    <p className="text-xs text-blue-600 capitalize">{userRole}</p>
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  <Link
                    href="/settings"
                    className="flex items-center space-x-3 text-blue-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center space-x-3 text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
