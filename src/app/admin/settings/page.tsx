"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Settings, 
  Bell, 
  Shield, 
  Database, 
  Mail,
  Phone,
  MapPin,
  Globe,
  Users,
  BookOpen,
  Calendar,
  CreditCard,
  FileText,
  Save,
  RefreshCw,
  Download,
  Upload,
  Lock,
  Key,
  User,
  Building,
  GraduationCap
} from "lucide-react"
import { showNotification } from "@/lib/export-utils"

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general")
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      showNotification('Settings saved successfully!', 'success')
    }, 1000)
  }

  const handleBackup = () => {
    showNotification('System backup initiated!', 'info')
  }

  const handleRestore = () => {
    showNotification('System restore initiated!', 'info')
  }

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "academic", label: "Academic", icon: BookOpen },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "backup", label: "Backup", icon: Database },
    { id: "system", label: "System", icon: Settings }
  ]

  return (
    <MainLayout userRole="admin" userName="Admin User">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">System Settings</h1>
              <p className="mt-2 text-blue-700">Configure and manage system preferences</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-0">
                <nav className="space-y-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? "bg-blue-100 text-blue-700 border-r-2 border-blue-600"
                          : "text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === "general" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building className="h-5 w-5" />
                      Institution Information
                    </CardTitle>
                    <CardDescription>
                      Basic information about your institution
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Institution Name
                        </label>
                        <Input 
                          defaultValue="Indian Institute of Technology"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Short Name
                        </label>
                        <Input 
                          defaultValue="IIT"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Email
                        </label>
                        <Input 
                          type="email"
                          defaultValue="admin@iit.edu.in"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Phone
                        </label>
                        <Input 
                          defaultValue="+91-80-12345678"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Address
                      </label>
                      <Input 
                        defaultValue="123, MG Road, Bangalore, Karnataka - 560001"
                        className="border-blue-200 focus:border-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Website
                        </label>
                        <Input 
                          defaultValue="https://www.iit.edu.in"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Logo URL
                        </label>
                        <Input 
                          placeholder="Enter logo URL"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Globe className="h-5 w-5" />
                      Regional Settings
                    </CardTitle>
                    <CardDescription>
                      Configure regional and localization preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Timezone
                        </label>
                        <select className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white">
                          <option>Asia/Kolkata (UTC+5:30)</option>
                          <option>Asia/Delhi (UTC+5:30)</option>
                          <option>Asia/Mumbai (UTC+5:30)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Currency
                        </label>
                        <select className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white">
                          <option>Indian Rupee (₹)</option>
                          <option>US Dollar ($)</option>
                          <option>Euro (€)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Date Format
                        </label>
                        <select className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white">
                          <option>DD/MM/YYYY</option>
                          <option>MM/DD/YYYY</option>
                          <option>YYYY-MM-DD</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Academic Year Format
                        </label>
                        <select className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white">
                          <option>2023-24</option>
                          <option>2023-2024</option>
                          <option>2023/24</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "academic" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <GraduationCap className="h-5 w-5" />
                      Academic Settings
                    </CardTitle>
                    <CardDescription>
                      Configure academic calendar and grading system
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Current Academic Year
                        </label>
                        <Input 
                          defaultValue="2023-24"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Current Semester
                        </label>
                        <select className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white">
                          <option>Odd Semester</option>
                          <option>Even Semester</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Grading System
                        </label>
                        <select className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white">
                          <option>Indian (O, A+, A, B+, B, C+, C, D, F)</option>
                          <option>Percentage (0-100)</option>
                          <option>GPA (4.0 Scale)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Passing Grade
                        </label>
                        <Input 
                          defaultValue="D (40%)"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Semester Pattern
                      </label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Odd Semester (July-December)</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Even Semester (January-May)</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Summer Term (May-July)</span>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Calendar className="h-5 w-5" />
                      Important Dates
                    </CardTitle>
                    <CardDescription>
                      Academic calendar dates and deadlines
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Admission Start Date
                        </label>
                        <Input 
                          type="date"
                          defaultValue="2024-06-01"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Admission End Date
                        </label>
                        <Input 
                          type="date"
                          defaultValue="2024-07-31"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Classes Start
                        </label>
                        <Input 
                          type="date"
                          defaultValue="2024-08-01"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          End Semester Exams
                        </label>
                        <Input 
                          type="date"
                          defaultValue="2024-11-15"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Mail className="h-5 w-5" />
                      Email Notifications
                    </CardTitle>
                    <CardDescription>
                      Configure email notification settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Student Admissions</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Fee Reminders</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Grade Notifications</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">System Maintenance</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        SMTP Settings
                      </label>
                      <div className="space-y-3">
                        <Input 
                          placeholder="SMTP Server"
                          defaultValue="smtp.gmail.com"
                          className="border-blue-200 focus:border-blue-500"
                        />
                        <Input 
                          placeholder="SMTP Port"
                          defaultValue="587"
                          className="border-blue-200 focus:border-blue-500"
                        />
                        <Input 
                          placeholder="Sender Email"
                          defaultValue="noreply@iit.edu.in"
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Bell className="h-5 w-5" />
                      System Notifications
                    </CardTitle>
                    <CardDescription>
                      In-app notification preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Dashboard Updates</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">New Messages</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Assignment Deadlines</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Lock className="h-5 w-5" />
                      Security Settings
                    </CardTitle>
                    <CardDescription>
                      Configure security and authentication settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Two-Factor Authentication</span>
                        <input type="checkbox" className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Session Timeout (minutes)</span>
                        <Input 
                          type="number"
                          defaultValue="30"
                          className="w-20 border-blue-200 focus:border-blue-500"
                        />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-800">Password Expiry (days)</span>
                        <Input 
                          type="number"
                          defaultValue="90"
                          className="w-20 border-blue-200 focus:border-blue-500"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Password Policy
                      </label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Minimum 8 characters</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Include uppercase letter</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Include number</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Include special character</span>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Key className="h-5 w-5" />
                      API Keys
                    </CardTitle>
                    <CardDescription>
                      Manage API access keys
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-blue-200 rounded-lg">
                        <div>
                          <div className="font-medium text-blue-900">Production API Key</div>
                          <div className="text-sm text-blue-600">Last used: 2 hours ago</div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-1" />
                            Regenerate
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "backup" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Database className="h-5 w-5" />
                      Backup & Restore
                    </CardTitle>
                    <CardDescription>
                      System backup and restore operations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Button onClick={handleBackup} className="w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Create Backup
                      </Button>
                      <Button onClick={handleRestore} variant="outline" className="w-full">
                        <Upload className="h-4 w-4 mr-2" />
                        Restore Backup
                      </Button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Automatic Backup Schedule
                      </label>
                      <select className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white">
                        <option>Daily at 2:00 AM</option>
                        <option>Weekly on Sunday</option>
                        <option>Monthly on 1st</option>
                        <option>Disabled</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Recent Backups
                      </label>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 border border-blue-200 rounded-lg">
                          <div>
                            <div className="font-medium text-blue-900">backup_2024_02_15.sql</div>
                            <div className="text-sm text-blue-600">15 Feb 2024, 2:00 AM • 245 MB</div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-blue-200 rounded-lg">
                          <div>
                            <div className="font-medium text-blue-900">backup_2024_02_14.sql</div>
                            <div className="text-sm text-blue-600">14 Feb 2024, 2:00 AM • 243 MB</div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "system" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Settings className="h-5 w-5" />
                      System Configuration
                    </CardTitle>
                    <CardDescription>
                      Advanced system settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          System Version
                        </label>
                        <Input 
                          defaultValue="v2.1.0"
                          disabled
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Database Version
                        </label>
                        <Input 
                          defaultValue="MySQL 8.0"
                          disabled
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Maintenance Mode
                      </label>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm text-blue-600">Enable maintenance mode</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        System Logs
                      </label>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 border border-blue-200 rounded-lg">
                          <div>
                            <div className="font-medium text-blue-900">Application Logs</div>
                            <div className="text-sm text-blue-600">Last updated: 1 hour ago</div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-blue-200 rounded-lg">
                          <div>
                            <div className="font-medium text-blue-900">Error Logs</div>
                            <div className="text-sm text-blue-600">Last updated: 30 minutes ago</div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
