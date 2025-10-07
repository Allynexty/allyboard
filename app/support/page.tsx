"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MessageCircle,
  Ticket,
  Clock,
  CheckCircle,
  Search,
  Filter,
  Plus,
  Send,
  Bot,
  User,
  ArrowUp,
  FileText,
  Video,
  BookOpen,
  TrendingUp,
} from "lucide-react"

const tickets = [
  {
    id: "TK-2847",
    title: "Integration with Salesforce not working",
    customer: "Acme Corp",
    priority: "High",
    status: "Open",
    assignee: "Sarah Johnson",
    created: "2024-01-20",
    lastUpdate: "2 hours ago",
    category: "Integration",
  },
  {
    id: "TK-2846",
    title: "Unable to upload documents in onboarding",
    customer: "TechStart Inc",
    priority: "Medium",
    status: "In Progress",
    assignee: "Mike Chen",
    created: "2024-01-19",
    lastUpdate: "4 hours ago",
    category: "Onboarding",
  },
  {
    id: "TK-2845",
    title: "Password reset not working",
    customer: "Global Solutions",
    priority: "Low",
    status: "Resolved",
    assignee: "Emily Rodriguez",
    created: "2024-01-18",
    lastUpdate: "1 day ago",
    category: "Authentication",
  },
  {
    id: "TK-2844",
    title: "Compliance report generation error",
    customer: "Enterprise LLC",
    priority: "High",
    status: "Escalated",
    assignee: "David Kim",
    created: "2024-01-17",
    lastUpdate: "6 hours ago",
    category: "Compliance",
  },
]

const knowledgeBase = [
  {
    id: 1,
    title: "How to set up Google Workspace integration",
    category: "Integrations",
    views: 1247,
    helpful: 89,
    type: "article",
  },
  {
    id: 2,
    title: "Troubleshooting document upload issues",
    category: "Onboarding",
    views: 892,
    helpful: 76,
    type: "video",
  },
  {
    id: 3,
    title: "Understanding compliance requirements",
    category: "Compliance",
    views: 654,
    helpful: 92,
    type: "guide",
  },
  {
    id: 4,
    title: "Setting up automated workflows",
    category: "Automation",
    views: 543,
    helpful: 84,
    type: "tutorial",
  },
]

const chatMessages = [
  { id: 1, sender: "bot", message: "Hello! I'm your AI assistant. How can I help you today?", time: "10:30 AM" },
  {
    id: 2,
    sender: "user",
    message: "I'm having trouble with the document verification process",
    time: "10:31 AM",
  },
  {
    id: 3,
    sender: "bot",
    message: "I can help you with that! What specific issue are you experiencing with document verification?",
    time: "10:31 AM",
  },
  {
    id: 4,
    sender: "user",
    message: "The AI keeps rejecting my passport scan even though it's clear",
    time: "10:32 AM",
  },
  {
    id: 5,
    sender: "bot",
    message:
      "Let me check the common issues with passport scanning. Please ensure: 1) The image is well-lit, 2) All corners are visible, 3) The file is under 10MB. Would you like me to escalate this to a human agent?",
    time: "10:33 AM",
  },
]

export default function SupportCenter() {
  const [activeTab, setActiveTab] = useState("tickets")
  const [searchTerm, setSearchTerm] = useState("")
  const [newMessage, setNewMessage] = useState("")

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-blue-100 text-blue-800"
      case "In Progress":
        return "bg-yellow-100 text-yellow-800"
      case "Resolved":
        return "bg-green-100 text-green-800"
      case "Escalated":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4" />
      case "guide":
        return <BookOpen className="h-4 w-4" />
      case "tutorial":
        return <FileText className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Customer Support Center</h1>
          <p className="text-muted-foreground mt-1">Manage tickets, AI chat, and knowledge base</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Ticket
          </Button>
          <Button variant="outline">
            <TrendingUp className="mr-2 h-4 w-4" />
            Reports
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">-2 from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4h</div>
            <p className="text-xs text-muted-foreground">-0.3h improvement</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">+1.8% this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7/5</div>
            <p className="text-xs text-muted-foreground">+0.2 this month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="tickets">Tickets</TabsTrigger>
          <TabsTrigger value="chat">AI Chat</TabsTrigger>
          <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
          <TabsTrigger value="escalation">Escalation</TabsTrigger>
        </TabsList>

        {/* Tickets Tab */}
        <TabsContent value="tickets" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Support Tickets</CardTitle>
                  <CardDescription>Manage and track customer support requests</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search tickets..."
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
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-sm text-muted-foreground">{ticket.id}</span>
                          <Badge className={getPriorityColor(ticket.priority)}>{ticket.priority}</Badge>
                          <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                        </div>
                        <h3 className="font-medium text-lg">{ticket.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>Customer: {ticket.customer}</span>
                          <span>•</span>
                          <span>Assigned to: {ticket.assignee}</span>
                          <span>•</span>
                          <span>Category: {ticket.category}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>Created: {ticket.created}</span>
                          <span>•</span>
                          <span>Last update: {ticket.lastUpdate}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                        {ticket.status === "Open" && <Button size="sm">Assign</Button>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Chat Tab */}
        <TabsContent value="chat" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bot className="h-5 w-5" />
                  <span>AI Support Assistant</span>
                </CardTitle>
                <CardDescription>Get instant help with common issues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-96 border rounded-lg p-4 overflow-y-auto space-y-4">
                    {chatMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.sender === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <div className="flex items-center space-x-2 mb-1">
                            {message.sender === "bot" ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                            <span className="text-xs opacity-70">{message.time}</span>
                          </div>
                          <p className="text-sm">{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && setNewMessage("")}
                    />
                    <Button size="sm">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common support tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Start New Chat
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ArrowUp className="mr-2 h-4 w-4" />
                  Escalate to Human
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileText className="mr-2 h-4 w-4" />
                  View Chat History
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Help Articles
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Knowledge Base Tab */}
        <TabsContent value="knowledge" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Knowledge Base</CardTitle>
                  <CardDescription>Self-service articles and tutorials</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search articles..." className="pl-8 w-64" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    New Article
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {knowledgeBase.map((article) => (
                  <div key={article.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-muted rounded">{getTypeIcon(article.type)}</div>
                      <div className="flex-1 space-y-2">
                        <h3 className="font-medium">{article.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{article.category}</span>
                          <span>•</span>
                          <span>{article.views} views</span>
                          <span>•</span>
                          <span>{article.helpful}% helpful</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Escalation Tab */}
        <TabsContent value="escalation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Escalation Management</CardTitle>
                <CardDescription>Assign tickets to specialists</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ticket-id">Ticket ID</Label>
                  <Input id="ticket-id" placeholder="e.g., TK-2847" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialist">Assign to Specialist</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select specialist" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson - Integration Expert</SelectItem>
                      <SelectItem value="mike">Mike Chen - Onboarding Specialist</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez - Auth Specialist</SelectItem>
                      <SelectItem value="david">David Kim - Compliance Expert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Escalation Notes</Label>
                  <Textarea id="notes" placeholder="Add context for the specialist..." rows={3} />
                </div>
                <Button className="w-full">
                  <ArrowUp className="mr-2 h-4 w-4" />
                  Escalate Ticket
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Specialist Availability</CardTitle>
                <CardDescription>Current workload and availability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Sarah Johnson</p>
                      <p className="text-sm text-muted-foreground">Integration Expert</p>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800">Available</Badge>
                      <p className="text-xs text-muted-foreground mt-1">3 active tickets</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Mike Chen</p>
                      <p className="text-sm text-muted-foreground">Onboarding Specialist</p>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-yellow-100 text-yellow-800">Busy</Badge>
                      <p className="text-xs text-muted-foreground mt-1">7 active tickets</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Emily Rodriguez</p>
                      <p className="text-sm text-muted-foreground">Auth Specialist</p>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800">Available</Badge>
                      <p className="text-xs text-muted-foreground mt-1">2 active tickets</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">David Kim</p>
                      <p className="text-sm text-muted-foreground">Compliance Expert</p>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-red-100 text-red-800">Unavailable</Badge>
                      <p className="text-xs text-muted-foreground mt-1">Out of office</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
