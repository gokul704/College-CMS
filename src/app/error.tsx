"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Home, RefreshCw, AlertTriangle } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-10 w-10 text-red-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Something went wrong!</CardTitle>
            <CardDescription>
              We apologize for the inconvenience. An unexpected error has occurred.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                {error.message || "An unexpected error occurred while processing your request."}
              </p>
              {process.env.NODE_ENV === "development" && (
                <details className="text-left text-xs text-gray-500 bg-gray-50 p-3 rounded">
                  <summary className="cursor-pointer font-medium mb-2">Error Details</summary>
                  <pre className="whitespace-pre-wrap">{error.stack}</pre>
                </details>
              )}
            </div>
            
            <div className="space-y-3">
              <Button onClick={reset} className="w-full">
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
              
              <Button variant="outline" className="w-full" asChild>
                <a href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Go to Homepage
                </a>
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500 mb-3">Still having trouble?</p>
              <div className="space-x-2">
                <Button variant="ghost" size="sm" asChild>
                  <a href="/help">
                    Help Center
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href="/contact">
                    Contact Support
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <GraduationCap className="h-5 w-5" />
            <span>CollegeCMS</span>
          </div>
          <p>&copy; 2024 CollegeCMS. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
