"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  CheckCircle,
  AlertCircle,
  Settings,
  Plus,
  Search,
  Zap,
  ArrowRight,
  Play,
  Pause,
  Edit,
  Trash2,
  Copy,
  ExternalLink,
} from "lucide-react"

const integrations = [
  {
    id: 1,
    name: "Google Workspace",
    description: "Sync employee data and automate account creation",
    category: "Productivity",
    status: "connected",
    logo: "G",
    color: "bg-blue-500",
    users: 1247,
    lastSync: "2 minutes ago",
    features: ["SSO", "User Provisioning", "Calendar Integration"],
  },
  {
    id: 2,
    name: "Microsoft 365",
    description: "Integrate with Teams, Outlook, and SharePoint",
    category: "Productivity",
    status: "available",
    logo: "M",
    color: "bg-orange-500",
    users: 0,
    lastSync: null,
    features: ["Teams Integration", "Email Automation", "File Sharing"],
  },
  {
    id: 3,
    name: "Slack",
    description: "Send notifications and create channels automatically",
    category: "Communication",
    status: "connected",
    logo: "S",
    color: "bg-purple-500",
    users: 892,
    lastSync: "5 minutes ago",
    features: ["Channel Creation", "Notifications", "Bot Integration"],
  },
  {
    id: 4,
    name: "Salesforce",
    description: "Sync customer data and automate lead management",
    category: "CRM",
    status: "error",
    logo: "SF",
    color: "bg-blue-600",
    users: 543,
    lastSync: "2 hours ago",
    features: ["Lead Sync", "Contact Management", "Opportunity Tracking"],
  },
  {
    id: 5,
    name: "Zendesk",
    description: "Create support tickets and sync customer issues",
    category: "Support",
    status: "connected",
    logo: "Z",
    color: "bg-green-500",
    users: 324,
    lastSync: "1 minute ago",
    features: ["Ticket Creation", "Customer Sync", "SLA Tracking"],
  },
  {
    id: 6,
    name: "Jira",
    description: "Create onboarding tasks and track progress",
    category: "Project Management",
    status: "available",
    logo: "J",
    color: "bg-blue-700",
    users: 0,
    lastSync: null,
    features: ["Task Creation", "Progress Tracking", "Sprint Integration"],
  },
  {
    id: 7,
    name: "BambooHR",
    description: "Sync employee records and HR data",
    category: "HR",
    status: "connected",
    logo: "B",
    color: "bg-green-600",
    users: 678,
    lastSync: "10 minutes ago",
    features: ["Employee Sync", "Document Management", "Time Tracking"],
  },
  {
    id: 8,
    name: "DocuSign",
    description: "Automate document signing workflows",
    category: "Document Management",
    status: "available",
    logo: "D",
    color: "bg-yellow-500",
    users: 0,
    lastSync: null,
    features: ["E-Signature", "Document Templates", "Workflow Automation"],
  },
]

const workflows = [
  {
    id: 1,
    name: "New Employee Onboarding",
    description: "Automatically create accounts and send welcome messages",
    status: "active",
    triggers: 45,
    integrations: ["Google Workspace", "Slack", "BambooHR"],
    lastRun: "5 minutes ago",
  },
  {
    id: 2,
    name: "Customer Support Escalation",
    description: "Escalate high-priority tickets to specialists",
    status: "active",
    triggers: 23,
    integrations: ["Zendesk", "Slack"],
    lastRun: "1 hour ago",
  },
  {
    id: 3,
    name: "Document Verification Alert",
    description: "Notify managers when documents need review",
    status: "paused",
    triggers: 12,
    integrations: ["DocuSign", "Microsoft 365"],
    lastRun: "2 days ago",
  },
  {
    id: 4,
    name: "Compliance Reminder",
    description: "Send reminders for pending compliance tasks",
    status: "active",
    triggers: 67,
    integrations: ["Google Workspace", "Salesforce"],
    lastRun: "30 minutes ago",
  },
]

export default function Integrations() {
  const [activeTab, setActiveTab] = useState("available")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800"
      case "error":
        return "bg-red-100 text-red-800"
      case "available":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || integration.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...Array.from(new Set(integrations.map((i) => i.category)))]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Integrations</h1>
          <p className="text-muted-foreground mt-1">Connect your favorite tools and automate workflows</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Request Integration
          </Button>
          <Button>
            <Zap className="mr-2 h-4 w-4" />
            Create Workflow
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connected</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Active integrations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Workflows</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Automated processes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Triggers</CardTitle>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">+23% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127h</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Available Integrations Tab */}
        <TabsContent value="available" className="space-y-6">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search integrations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Integration Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIntegrations.map((integration) => (
              <Card key={integration.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${integration.color} rounded-lg flex items-center justify-center`}>
                        <span className="text-white font-bold text-sm">{integration.logo}</span>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{integration.name}</CardTitle>
                        <Badge variant="outline" className="text-xs">
                          {integration.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(integration.status)}
                      <Badge className={getStatusColor(integration.status)}>
                        {integration.status === "connected"
                          ? "Connected"
                          : integration.status === "error"
                            ? "Error"
                            : "Available"}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>{integration.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-1">
                    {integration.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  {integration.status === "connected" && (
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>{integration.users} users synced</p>
                      <p>Last sync: {integration.lastSync}</p>
                    </div>
                  )}

                  <div className="flex space-x-2">
                    {integration.status === "connected" ? (
                      <>
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Settings className="mr-2 h-4 w-4" />
                          Configure
                        </Button>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </>
                    ) : integration.status === "error" ? (
                      <Button variant="destructive" size="sm" className="flex-1">
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Fix Connection
                      </Button>
                    ) : (
                      <Button size="sm" className="flex-1">
                        <Plus className="mr-2 h-4 w-4" />
                        Connect
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Workflows Tab */}
        <TabsContent value="workflows" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Automation Workflows</CardTitle>
                  <CardDescription>Drag and drop workflow builder for custom automations</CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Workflow
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workflows.map((workflow) => (
                  <div key={workflow.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <h3 className="font-medium text-lg">{workflow.name}</h3>
                          <Badge
                            className={
                              workflow.status === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {workflow.status}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{workflow.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{workflow.triggers} triggers this month</span>
                          <span>•</span>
                          <span>Last run: {workflow.lastRun}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">Integrations:</span>
                          {workflow.integrations.map((integration, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {integration}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          {workflow.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Workflow Builder */}
          <Card>
            <CardHeader>
              <CardTitle>Workflow Builder</CardTitle>
              <CardDescription>Create custom automation workflows with drag and drop</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                <Zap className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">Build Your First Workflow</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Drag and drop triggers, actions, and conditions to create powerful automations
                </p>
                <Button className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  Start Building
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>API Configuration</CardTitle>
                <CardDescription>Manage API keys and webhook settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="api-key">API Key</Label>
                  <div className="flex space-x-2">
                    <Input id="api-key" type="password" value="sk-..." readOnly />
                    <Button variant="outline" size="sm">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="webhook-url">Webhook URL</Label>
                  <Input id="webhook-url" value="https://api.allynexty.com/webhooks" readOnly />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="webhook-enabled" />
                  <Label htmlFor="webhook-enabled">Enable webhooks</Label>
                </div>
                <Button>Regenerate API Key</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sync Settings</CardTitle>
                <CardDescription>Configure data synchronization preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sync-frequency">Sync Frequency</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="realtime">Real-time</SelectItem>
                      <SelectItem value="5min">Every 5 minutes</SelectItem>
                      <SelectItem value="15min">Every 15 minutes</SelectItem>
                      <SelectItem value="1hour">Every hour</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="auto-retry" defaultChecked />
                  <Label htmlFor="auto-retry">Auto-retry failed syncs</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="error-notifications" defaultChecked />
                  <Label htmlFor="error-notifications">Email error notifications</Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notification-email">Notification Email</Label>
                  <Input id="notification-email" type="email" placeholder="admin@company.com" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure security and access controls</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch id="ip-whitelist" />
                  <Label htmlFor="ip-whitelist">IP Whitelist</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="rate-limiting" defaultChecked />
                  <Label htmlFor="rate-limiting">Rate Limiting</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="audit-logs" defaultChecked />
                  <Label htmlFor="audit-logs">Audit Logs</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="encryption" defaultChecked />
                  <Label htmlFor="encryption">Data Encryption</Label>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="allowed-ips">Allowed IP Addresses</Label>
                <Textarea id="allowed-ips" placeholder="192.168.1.1&#10;10.0.0.1" rows={3} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Retention</CardTitle>
              <CardDescription>Configure how long integration data is stored</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sync-logs">Sync Logs</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select retention period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30d">30 days</SelectItem>
                      <SelectItem value="90d">90 days</SelectItem>
                      <SelectItem value="1y">1 year</SelectItem>
                      <SelectItem value="forever">Forever</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="error-logs">Error Logs</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select retention period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30d">30 days</SelectItem>
                      <SelectItem value="90d">90 days</SelectItem>
                      <SelectItem value="1y">1 year</SelectItem>
                      <SelectItem value="forever">Forever</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button variant="destructive">Clear All Logs</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
