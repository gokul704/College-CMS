"use client"

import { useState } from "react"
import Navbar from "./navbar"
import { Sidebar } from "./sidebar"
import { cn } from "@/lib/utils"

interface MainLayoutProps {
  children: React.ReactNode
  userRole?: "admin" | "student" | "faculty" | null
  userName?: string
  showSidebar?: boolean
}

export function MainLayout({ 
  children, 
  userRole = null, 
  userName = "",
  showSidebar = true 
}: MainLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen min-w-0 w-full bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50">
      <Navbar userRole={userRole || "admin"} userName={userName} />
      
      <div className="flex relative w-full min-w-0 pt-14 sm:pt-16 overflow-x-hidden">
        <main className={cn(
          "flex-1 w-full min-w-0 transition-all duration-300 ease-in-out min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]",
          userRole && showSidebar
            ? isSidebarOpen
              ? "md:ml-64"
              : "md:ml-16"
            : "ml-0"
        )}>
          <div className="w-full min-w-0 py-4 px-3 sm:py-6 sm:px-4 md:px-6 overflow-x-hidden">
            {children}
          </div>
        </main>
      </div>
      
      {/* Fixed Sidebar */}
      {userRole && showSidebar && (
        <div className="fixed left-0 top-16 z-40">
          <Sidebar 
            userRole={userRole || "admin"} 
            isOpen={isSidebarOpen}
          />
        </div>
      )}
    </div>
  )
}
