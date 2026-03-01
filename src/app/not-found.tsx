"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Home, Search, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <GraduationCap className="h-10 w-10 text-blue-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Page Not Found</CardTitle>
            <CardDescription>
              The page you're looking for doesn't exist or has been moved.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center text-gray-600">
              <p className="text-6xl font-bold text-blue-600 mb-2">404</p>
              <p className="text-sm">
                Oops! The page you requested could not be found.
              </p>
            </div>
            
            <div className="space-y-3">
              <Button className="w-full" asChild>
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Go to Homepage
                </Link>
              </Button>
              
              <Button variant="outline" className="w-full" asChild>
                <Link href="/login">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Login
                </Link>
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500 mb-3">Looking for something specific?</p>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/help">
                  <Search className="h-4 w-4 mr-2" />
                  Search Help
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>&copy; 2024 CollegeCMS. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <Link href="/help" className="hover:text-gray-700">Help Center</Link>
            <Link href="/contact" className="hover:text-gray-700">Contact Support</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
