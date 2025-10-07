"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle,
  Download,
  RefreshCw,
  Target,
  Activity,
  Zap,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
  Legend,
} from "recharts"

const onboardingFunnelData = [
  { stage: "Started", count: 150, percentage: 100 },
  { stage: "Documents", count: 135, percentage: 90 },
  { stage: "Verification", count: 120, percentage: 80 },
  { stage: "System Access", count: 110, percentage: 73 },
  { stage: "Completed", count: 105, percentage: 70 },
]

const engagementData = [
  { month: "Jan", employees: 45, customers: 32, satisfaction: 4.2 },
  { month: "Feb", employees: 52, customers: 38, satisfaction: 4.4 },
  { month: "Mar", employees: 48, customers: 42, satisfaction: 4.3 },
  { month: "Apr", employees: 61, customers: 35, satisfaction: 4.6 },
  { month: "May", employees: 55, customers: 48, satisfaction: 4.5 },
  { month: "Jun", employees: 67, customers: 52, satisfaction: 4.7 },
]

const complianceData = [
  { category: "Document Verification", completed: 95, pending: 5 },
  { category: "Background Checks", completed: 88, pending: 12 },
  { category: "Tax Forms", completed: 92, pending: 8 },
  { category: "Security Training", completed: 97, pending: 3 },
  { category: "Policy Acknowledgment", completed: 89, pending: 11 },
]

const churnRiskData = [
  { name: "Low Risk", value: 65, color: "#10b981" },
  { name: "Medium Risk", value: 25, color: "#f59e0b" },
  { name: "High Risk", value: 10, color: "#ef4444" },
]

const departmentPerformance = [
  { department: "Engineering", onboarded: 45, avgTime: 2.8, satisfaction: 4.8 },
  { department: "Sales", onboarded: 32, avgTime: 3.2, satisfaction: 4.6 },
  { department: "Marketing", onboarded: 28, avgTime: 2.9, satisfaction: 4.7 },
  { department: "HR", onboarded: 15, avgTime: 3.5, satisfaction: 4.5 },
  { department: "Finance", onboarded: 12, avgTime: 3.1, satisfaction: 4.4 },
]

const automationImpact = [
  { metric: "Time Saved", value: 85, unit: "hours/week" },
  { metric: "Error Reduction", value: 67, unit: "%" },
  { metric: "Cost Savings", value: 24000, unit: "$/month" },
  { metric: "Efficiency Gain", value: 43, unit: "%" },
]

const escalationHeatmap = [
  { hour: "9 AM", monday: 3, tuesday: 2, wednesday: 4, thursday: 1, friday: 2 },
  { hour: "10 AM", monday: 5, tuesday: 4, wednesday: 6, thursday: 3, friday: 4 },
  { hour: "11 AM", monday: 7, tuesday: 6, wednesday: 8, thursday: 5, friday: 6 },
  { hour: "12 PM", monday: 4, tuesday: 3, wednesday: 5, thursday: 2, friday: 3 },
  { hour: "1 PM", monday: 6, tuesday: 5, wednesday: 7, thursday: 4, friday: 5 },
  { hour: "2 PM", monday: 8, tuesday: 7, wednesday: 9, thursday: 6, friday: 7 },
  { hour: "3 PM", monday: 5, tuesday: 4, wednesday: 6, thursday: 3, friday: 4 },
  { hour: "4 PM", monday: 3, tuesday: 2, wednesday: 4, thursday: 1, friday: 2 },
]

export default function Analytics() {
  const [activeTab, setActiveTab] = useState("funnel")
  const [timeRange, setTimeRange] = useState("30d")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
          <p className="text-muted-foreground mt-1">Comprehensive insights into onboarding and support performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87.3%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              +5.2% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Time to Complete</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2 days</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingDown className="mr-1 h-3 w-3" />
              -0.8 days improvement
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Automation Rate</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">76%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              +12% this quarter
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Support Satisfaction</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7/5</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              +0.3 this month
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="funnel">Funnel Analytics</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="churn">Churn Risk</TabsTrigger>
          <TabsTrigger value="automation">AI Impact</TabsTrigger>
        </TabsList>

        {/* Funnel Analytics Tab */}
        <TabsContent value="funnel" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Onboarding Funnel</CardTitle>
                <CardDescription>Step-by-step completion rates and bottlenecks</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={onboardingFunnelData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="stage" type="category" width={80} />
                    <Tooltip />
                    <Bar dataKey="count" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Onboarding metrics by department</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {departmentPerformance.map((dept, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{dept.department}</span>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{dept.onboarded} onboarded</span>
                        <span>{dept.avgTime}d avg</span>
                        <span>{dept.satisfaction}/5 ⭐</span>
                      </div>
                    </div>
                    <Progress value={(dept.onboarded / 50) * 100} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Bottleneck Analysis</CardTitle>
              <CardDescription>Identify stages where users drop off most frequently</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg bg-red-50 border-red-200">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <span className="font-medium text-red-800">Highest Drop-off</span>
                  </div>
                  <p className="text-2xl font-bold text-red-900 mt-2">Document Upload</p>
                  <p className="text-sm text-red-600">27% abandonment rate</p>
                </div>
                <div className="p-4 border rounded-lg bg-yellow-50 border-yellow-200">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <span className="font-medium text-yellow-800">Longest Stage</span>
                  </div>
                  <p className="text-2xl font-bold text-yellow-900 mt-2">Verification</p>
                  <p className="text-sm text-yellow-600">1.8 days average</p>
                </div>
                <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-green-800">Best Performance</span>
                  </div>
                  <p className="text-2xl font-bold text-green-900 mt-2">System Access</p>
                  <p className="text-sm text-green-600">95% completion rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Engagement Tab */}
        <TabsContent value="engagement" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Engagement Trends</CardTitle>
                <CardDescription>Employee and customer onboarding over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="employees"
                      stackId="1"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="customers"
                      stackId="1"
                      stroke="hsl(var(--accent))"
                      fill="hsl(var(--accent))"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Satisfaction Scores</CardTitle>
                <CardDescription>Customer satisfaction trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[4.0, 5.0]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="satisfaction"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Engagement Metrics</CardTitle>
              <CardDescription>Key performance indicators for user engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">89%</div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">4.2 min</div>
                  <p className="text-sm text-muted-foreground">Avg Session</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">73%</div>
                  <p className="text-sm text-muted-foreground">Return Rate</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">2.8</div>
                  <p className="text-sm text-muted-foreground">Pages/Session</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance Tab */}
        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Dashboard</CardTitle>
              <CardDescription>Legal and regulatory compliance tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {complianceData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.category}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-green-600">{item.completed}% completed</span>
                        <span className="text-sm text-yellow-600">{item.pending}% pending</span>
                      </div>
                    </div>
                    <div className="flex">
                      <div className="h-2 bg-green-500 rounded-l" style={{ width: `${item.completed}%` }} />
                      <div className="h-2 bg-yellow-500 rounded-r" style={{ width: `${item.pending}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Compliance Alerts</CardTitle>
                <CardDescription>Items requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3 p-3 border border-red-200 rounded-lg bg-red-50">
                  <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-800">Expired Background Checks</p>
                    <p className="text-sm text-red-600">3 employees need renewal</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 border border-yellow-200 rounded-lg bg-yellow-50">
                  <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-800">Pending Tax Forms</p>
                    <p className="text-sm text-yellow-600">12 forms awaiting submission</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 border border-blue-200 rounded-lg bg-blue-50">
                  <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-800">Training Due</p>
                    <p className="text-sm text-blue-600">8 employees need security training</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Audit Trail</CardTitle>
                <CardDescription>Recent compliance activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-muted-foreground">2 hours ago</span>
                  <span>Background check completed for John Doe</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span className="text-muted-foreground">4 hours ago</span>
                  <span>Tax forms submitted by Sarah Johnson</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-muted-foreground">6 hours ago</span>
                  <span>Security training reminder sent to 15 employees</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-muted-foreground">1 day ago</span>
                  <span>Policy acknowledgment received from Mike Chen</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Churn Risk Tab */}
        <TabsContent value="churn" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Churn Risk Distribution</CardTitle>
                <CardDescription>Predictive analysis of employee/customer churn</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={churnRiskData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {churnRiskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Escalation Heatmap</CardTitle>
                <CardDescription>Support ticket escalation patterns by time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="grid grid-cols-6 gap-1 text-xs text-center">
                    <div></div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                  </div>
                  {escalationHeatmap.map((row, index) => (
                    <div key={index} className="grid grid-cols-6 gap-1">
                      <div className="text-xs text-right pr-2">{row.hour}</div>
                      <div
                        className={`h-6 rounded text-xs flex items-center justify-center text-white ${
                          row.monday > 6 ? "bg-red-500" : row.monday > 3 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                      >
                        {row.monday}
                      </div>
                      <div
                        className={`h-6 rounded text-xs flex items-center justify-center text-white ${
                          row.tuesday > 6 ? "bg-red-500" : row.tuesday > 3 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                      >
                        {row.tuesday}
                      </div>
                      <div
                        className={`h-6 rounded text-xs flex items-center justify-center text-white ${
                          row.wednesday > 6 ? "bg-red-500" : row.wednesday > 3 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                      >
                        {row.wednesday}
                      </div>
                      <div
                        className={`h-6 rounded text-xs flex items-center justify-center text-white ${
                          row.thursday > 6 ? "bg-red-500" : row.thursday > 3 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                      >
                        {row.thursday}
                      </div>
                      <div
                        className={`h-6 rounded text-xs flex items-center justify-center text-white ${
                          row.friday > 6 ? "bg-red-500" : row.friday > 3 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                      >
                        {row.friday}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>High-Risk Individuals</CardTitle>
              <CardDescription>People identified as likely to churn</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-red-50 border-red-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-red-800">JD</span>
                    </div>
                    <div>
                      <p className="font-medium">Jane Doe</p>
                      <p className="text-sm text-muted-foreground">Engineering • 3 months</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-red-100 text-red-800">High Risk</Badge>
                    <p className="text-xs text-muted-foreground mt-1">Low engagement, missed deadlines</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50 border-yellow-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-yellow-800">MS</span>
                    </div>
                    <div>
                      <p className="font-medium">Mike Smith</p>
                      <p className="text-sm text-muted-foreground">Sales • 2 months</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-yellow-100 text-yellow-800">Medium Risk</Badge>
                    <p className="text-xs text-muted-foreground mt-1">Incomplete onboarding</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Impact Tab */}
        <TabsContent value="automation" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {automationImpact.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.metric}</CardTitle>
                  <Zap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {typeof metric.value === "number" && metric.value > 1000
                      ? `$${(metric.value / 1000).toFixed(0)}k`
                      : metric.value}
                  </div>
                  <p className="text-xs text-muted-foreground">{metric.unit}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Automation Adoption</CardTitle>
                <CardDescription>Percentage of processes automated over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" data={[{ value: 76 }]}>
                    <RadialBar
                      minAngle={15}
                      label={{ position: "insideStart", fill: "#fff" }}
                      background
                      clockWise
                      dataKey="value"
                      fill="hsl(var(--primary))"
                    />
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-2xl font-bold">
                      76%
                    </text>
                  </RadialBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Process Automation Status</CardTitle>
                <CardDescription>Current automation coverage by process</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Document Verification</span>
                    <span>95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Email Notifications</span>
                    <span>88%</span>
                  </div>
                  <Progress value={88} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Task Assignment</span>
                    <span>72%</span>
                  </div>
                  <Progress value={72} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Compliance Checks</span>
                    <span>84%</span>
                  </div>
                  <Progress value={84} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Report Generation</span>
                    <span>91%</span>
                  </div>
                  <Progress value={91} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>AI Performance Insights</CardTitle>
              <CardDescription>Key metrics showing AI impact on operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-green-800">Accuracy Improvement</span>
                  </div>
                  <p className="text-2xl font-bold text-green-900 mt-2">+23%</p>
                  <p className="text-sm text-green-600">Document processing accuracy</p>
                </div>
                <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-blue-800">Response Time</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-900 mt-2">-67%</p>
                  <p className="text-sm text-blue-600">Average support response time</p>
                </div>
                <div className="p-4 border rounded-lg bg-purple-50 border-purple-200">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-purple-600" />
                    <span className="font-medium text-purple-800">Cost Reduction</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-900 mt-2">$24k</p>
                  <p className="text-sm text-purple-600">Monthly operational savings</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
