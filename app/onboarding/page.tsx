"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  CheckCircle,
  Clock,
  Upload,
  FileText,
  User,
  Building,
  Calendar,
  AlertCircle,
  Plus,
  Search,
  Filter,
  Download,
} from "lucide-react"

const onboardingSteps = [
  { id: 1, title: "Personal Information", status: "completed", icon: User },
  { id: 2, title: "Document Upload", status: "completed", icon: Upload },
  { id: 3, title: "Compliance Verification", status: "in-progress", icon: FileText },
  { id: 4, title: "System Access", status: "pending", icon: Building },
  { id: 5, title: "Welcome Session", status: "pending", icon: Calendar },
]

const recentOnboardings = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Developer",
    department: "Engineering",
    progress: 85,
    status: "In Progress",
    startDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Product Manager",
    department: "Product",
    progress: 100,
    status: "Completed",
    startDate: "2024-01-12",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "UX Designer",
    department: "Design",
    progress: 45,
    status: "In Progress",
    startDate: "2024-01-18",
  },
  {
    id: 4,
    name: "David Kim",
    role: "Sales Representative",
    department: "Sales",
    progress: 20,
    status: "Just Started",
    startDate: "2024-01-20",
  },
]

const taskList = [
  { id: 1, task: "Complete tax forms", deadline: "2024-01-25", priority: "high", completed: false },
  { id: 2, task: "Schedule IT setup meeting", deadline: "2024-01-23", priority: "medium", completed: true },
  { id: 3, task: "Review employee handbook", deadline: "2024-01-24", priority: "low", completed: false },
  { id: 4, task: "Submit emergency contact info", deadline: "2024-01-26", priority: "high", completed: false },
  { id: 5, task: "Complete security training", deadline: "2024-01-27", priority: "medium", completed: false },
]

export default function OnboardingHub() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800"
      case "In Progress":
        return "bg-blue-100 text-blue-800"
      case "Just Started":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Onboarding Hub</h1>
          <p className="text-muted-foreground mt-1">Manage employee and customer onboarding workflows</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Onboarding
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="workflow">My Workflow</TabsTrigger>
          <TabsTrigger value="manage">Manage</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Onboardings</CardTitle>
                <User className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">+3 from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed This Month</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">67</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Completion Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3.2 days</div>
                <p className="text-xs text-muted-foreground">-0.5 days improvement</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">98.5%</div>
                <p className="text-xs text-muted-foreground">+2.1% this quarter</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Onboardings */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Onboardings</CardTitle>
                  <CardDescription>Latest employee onboarding progress</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search onboardings..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-64"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOnboardings.map((onboarding) => (
                  <div key={onboarding.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium">
                          {onboarding.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{onboarding.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {onboarding.role} • {onboarding.department}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <Progress value={onboarding.progress} className="w-20" />
                          <span className="text-sm font-medium">{onboarding.progress}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Started {onboarding.startDate}</p>
                      </div>
                      <Badge className={getStatusColor(onboarding.status)}>{onboarding.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* My Workflow Tab */}
        <TabsContent value="workflow" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Onboarding Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Your Onboarding Progress</CardTitle>
                <CardDescription>Complete these steps to finish your onboarding</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm font-medium">60%</span>
                </div>
                <Progress value={60} className="mb-6" />

                {onboardingSteps.map((step, index) => (
                  <div key={step.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === "completed"
                          ? "bg-green-100 text-green-600"
                          : step.status === "in-progress"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {step.status === "completed" ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : step.status === "in-progress" ? (
                        <Clock className="h-4 w-4" />
                      ) : (
                        <step.icon className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{step.title}</p>
                      <p className="text-sm text-muted-foreground capitalize">{step.status.replace("-", " ")}</p>
                    </div>
                    {step.status === "in-progress" && (
                      <Button size="sm" variant="outline">
                        Continue
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Task List */}
            <Card>
              <CardHeader>
                <CardTitle>Task List</CardTitle>
                <CardDescription>Complete these tasks by their deadlines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {taskList.map((task) => (
                  <div key={task.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                      readOnly
                    />
                    <div className="flex-1">
                      <p className={`font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                        {task.task}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{task.deadline}</span>
                        <Badge size="sm" className={getPriorityColor(task.priority)}>
                          {task.priority}
                        </Badge>
                      </div>
                    </div>
                    {!task.completed && task.priority === "high" && <AlertCircle className="h-4 w-4 text-red-500" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Document Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>Document Upload & Verification</CardTitle>
              <CardDescription>Upload required documents for AI-powered compliance verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="id-document">Government ID</Label>
                    <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="mx-auto h-8 w-8 text-gray-400" />
                      <p className="mt-2 text-sm text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="tax-forms">Tax Forms</Label>
                    <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="mx-auto h-8 w-8 text-gray-400" />
                      <p className="mt-2 text-sm text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500">PDF up to 10MB</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-green-800">Passport - Verified</span>
                    </div>
                    <p className="text-sm text-green-600 mt-1">AI verification completed successfully</p>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-blue-800">Employment Contract - Processing</span>
                    </div>
                    <p className="text-sm text-blue-600 mt-1">AI verification in progress...</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Manage Tab */}
        <TabsContent value="manage" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Onboarding</CardTitle>
              <CardDescription>Set up a new employee or customer onboarding workflow</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employee-name">Employee Name</Label>
                  <Input id="employee-name" placeholder="Enter full name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employee-email">Email Address</Label>
                  <Input id="employee-email" type="email" placeholder="Enter email address" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input id="department" placeholder="e.g., Engineering, Sales" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" placeholder="e.g., Senior Developer" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="start-date">Start Date</Label>
                  <Input id="start-date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manager">Reporting Manager</Label>
                  <Input id="manager" placeholder="Manager's name" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="special-requirements">Special Requirements</Label>
                <Textarea
                  id="special-requirements"
                  placeholder="Any special onboarding requirements or notes..."
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline">Save as Draft</Button>
                <Button>Create Onboarding</Button>
              </div>
            </CardContent>
          </Card>

          {/* Integration Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Integration Settings</CardTitle>
              <CardDescription>Configure integrations with your existing tools</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">G</span>
                    </div>
                    <div>
                      <p className="font-medium">Google Workspace</p>
                      <p className="text-sm text-green-600">Connected</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                      <span className="text-purple-600 font-bold text-sm">S</span>
                    </div>
                    <div>
                      <p className="font-medium">Slack</p>
                      <p className="text-sm text-green-600">Connected</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                      <span className="text-orange-600 font-bold text-sm">M</span>
                    </div>
                    <div>
                      <p className="font-medium">Microsoft 365</p>
                      <p className="text-sm text-gray-500">Not Connected</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
