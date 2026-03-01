"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  CreditCard, 
  IndianRupee, 
  Calendar, 
  Download,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  FileText,
  Bell
} from "lucide-react"
import { indianStudents } from "@/lib/indian-mock-data"

export default function StudentFinancePage() {
  const [currentStudent] = useState(indianStudents[0]) // Rahul Patel
  const [selectedSemester, setSelectedSemester] = useState("spring2024")

  // Mock financial data
  const financialData = {
    currentBalance: 2450.00,
    totalCharges: 8500.00,
    totalPayments: 6050.00,
    nextPaymentDue: "2024-04-01",
    nextPaymentAmount: 1225.00,
    paymentPlan: {
      enabled: true,
      monthlyAmount: 408.33,
      remainingPayments: 6
    }
  }

  const transactions = [
    {
      id: 1,
      date: "2024-03-15",
      description: "Spring 2024 Tuition",
      type: "charge",
      amount: 4250.00,
      status: "posted"
    },
    {
      id: 2,
      date: "2024-03-10",
      description: "Student Activity Fee",
      type: "charge",
      amount: 150.00,
      status: "posted"
    },
    {
      id: 3,
      date: "2024-03-01",
      description: "Payment - Plan Installment",
      type: "payment",
      amount: -1225.00,
      status: "posted"
    },
    {
      id: 4,
      date: "2024-02-01",
      description: "Payment - Plan Installment",
      type: "payment",
      amount: -1225.00,
      status: "posted"
    },
    {
      id: 5,
      date: "2024-01-15",
      description: "Lab Fees - CS301",
      type: "charge",
      amount: 100.00,
      status: "posted"
    },
    {
      id: 6,
      date: "2024-01-01",
      description: "Payment - Plan Installment",
      type: "payment",
      amount: -1225.00,
      status: "posted"
    }
  ]

  const upcomingCharges = [
    {
      id: 1,
      dueDate: "2024-04-01",
      description: "Payment Plan Installment",
      amount: 1225.00,
      type: "payment"
    },
    {
      id: 2,
      dueDate: "2024-05-01",
      description: "Payment Plan Installment",
      amount: 1225.00,
      type: "payment"
    },
    {
      id: 3,
      dueDate: "2024-06-01",
      description: "Payment Plan Installment",
      amount: 1225.00,
      type: "payment"
    }
  ]

  const getTransactionColor = (type: string) => {
    return type === "charge" ? "text-red-600" : "text-green-600"
  }

  const getTransactionIcon = (type: string) => {
    return type === "charge" ? IndianRupee : CreditCard
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <MainLayout userRole="student" userName={currentStudent.firstName + " " + currentStudent.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Student Finance</h1>
              <p className="mt-2 text-blue-700">Manage tuition payments, view charges, and financial aid</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download Statement
              </Button>
              <Button>
                <CreditCard className="h-4 w-4 mr-2" />
                Make Payment
              </Button>
            </div>
          </div>
        </div>

        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Current Balance</CardTitle>
              <IndianRupee className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{formatCurrency(financialData.currentBalance)}</div>
              <p className="text-xs text-blue-600">Amount due</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Next Payment</CardTitle>
              <Calendar className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(financialData.nextPaymentAmount)}</div>
              <p className="text-xs text-blue-600">Due {financialData.nextPaymentDue}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Payment Plan</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(financialData.paymentPlan.monthlyAmount)}</div>
              <p className="text-xs text-blue-600">{financialData.paymentPlan.remainingPayments} payments left</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Charges</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(financialData.totalCharges)}</div>
              <p className="text-xs text-blue-600">This semester</p>
            </CardContent>
          </Card>
        </div>

        {/* Payment Alert */}
        <Card className="mb-6 border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-medium text-orange-800">Payment Reminder</h3>
                <p className="text-sm text-orange-700 mt-1">
                  Your next payment of {formatCurrency(financialData.nextPaymentAmount)} is due on {financialData.nextPaymentDue} 
                  ({getDaysUntilDue(financialData.nextPaymentDue)} days from now)
                </p>
              </div>
              <Button className="bg-orange-600 hover:bg-orange-700">
                Pay Now
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Recent Transactions
              </CardTitle>
              <CardDescription>
                Your latest financial activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => {
                  const Icon = getTransactionIcon(transaction.type)
                  return (
                    <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          transaction.type === 'charge' ? 'bg-red-100' : 'bg-green-100'
                        }`}>
                          <Icon className={`h-4 w-4 ${getTransactionColor(transaction.type)}`} />
                        </div>
                        <div>
                          <p className="font-medium text-blue-800">{transaction.description}</p>
                          <p className="text-sm text-blue-600">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${getTransactionColor(transaction.type)}`}>
                          {formatCurrency(transaction.amount)}
                        </p>
                        <p className="text-xs text-blue-600 capitalize">{transaction.status}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full">
                  View All Transactions
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Payments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Upcoming Payments
              </CardTitle>
              <CardDescription>
                Your scheduled payment plan installments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingCharges.map((payment) => {
                  const daysUntil = getDaysUntilDue(payment.dueDate)
                  const isUrgent = daysUntil <= 7
                  
                  return (
                    <div key={payment.id} className={`flex items-center justify-between p-3 border rounded-lg ${
                      isUrgent ? 'border-orange-200 bg-orange-50' : ''
                    }`}>
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          isUrgent ? 'bg-orange-100' : 'bg-blue-100'
                        }`}>
                          <Calendar className={`h-4 w-4 ${
                            isUrgent ? 'text-orange-600' : 'text-blue-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium text-blue-800">{payment.description}</p>
                          <p className="text-sm text-blue-600">Due {payment.dueDate}</p>
                          {isUrgent && (
                            <p className="text-xs text-orange-600 font-medium">
                              {daysUntil} days remaining
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-800">{formatCurrency(payment.amount)}</p>
                        <Button size="sm" variant={isUrgent ? "default" : "outline"}>
                          Pay Now
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full">
                  <Bell className="h-4 w-4 mr-2" />
                  Set Payment Reminders
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Financial Aid Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <IndianRupee className="h-5 w-5 mr-2" />
              Financial Aid & Scholarships
            </CardTitle>
            <CardDescription>
              Your financial aid package and scholarship information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium text-blue-800 mb-2">Academic Scholarship</h3>
                <p className="text-sm text-blue-700 mb-2">Merit-based scholarship for academic excellence</p>
                <p className="text-lg font-bold text-green-600">{formatCurrency(2000.00)}</p>
                <p className="text-xs text-blue-600">Per semester</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium text-blue-800 mb-2">Federal Grant</h3>
                <p className="text-sm text-blue-700 mb-2">Need-based federal financial aid</p>
                <p className="text-lg font-bold text-green-600">{formatCurrency(1500.00)}</p>
                <p className="text-xs text-blue-600">Per semester</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium text-blue-800 mb-2">Work-Study</h3>
                <p className="text-sm text-blue-700 mb-2">Federal work-study program</p>
                <p className="text-lg font-bold text-green-600">{formatCurrency(1000.00)}</p>
                <p className="text-xs text-blue-600">Per semester</p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-blue-900">Total Financial Aid</h3>
                  <p className="text-sm text-blue-700">Applied to your current semester charges</p>
                </div>
                <p className="text-2xl font-bold text-blue-900">{formatCurrency(4500.00)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
