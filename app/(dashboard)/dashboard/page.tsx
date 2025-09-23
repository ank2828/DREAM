'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ArrowUpRight,
  Calendar,
  Clock,
  FileText,
  MessageSquare,
  Plus,
  TrendingUp,
  Users,
  Zap,
  Sparkles,
  Brain,
  Target,
  ChevronRight,
  Star,
  Activity,
  BookOpen,
  CheckCircle,
  Circle,
  AlertCircle
} from 'lucide-react'

const recentDocuments = [
  { id: 1, title: 'Q4 Strategy Planning', type: 'Document', lastEdited: '2 hours ago', icon: FileText, status: 'editing' },
  { id: 2, title: 'Product Roadmap', type: 'Board', lastEdited: '5 hours ago', icon: Target, status: 'shared' },
  { id: 3, title: 'Meeting Notes - Client Review', type: 'Page', lastEdited: 'Yesterday', icon: MessageSquare, status: 'done' },
  { id: 4, title: 'Design System Components', type: 'Database', lastEdited: '3 days ago', icon: BookOpen, status: 'editing' }
]

const teamMembers = [
  { id: 1, name: 'Sarah Chen', role: 'Product Manager', avatar: '/api/placeholder/32/32', status: 'online' },
  { id: 2, name: 'Alex Kumar', role: 'Developer', avatar: '/api/placeholder/32/32', status: 'online' },
  { id: 3, name: 'Emma Wilson', role: 'Designer', avatar: '/api/placeholder/32/32', status: 'away' },
  { id: 4, name: 'James Park', role: 'Marketing', avatar: '/api/placeholder/32/32', status: 'offline' }
]

const tasks = [
  { id: 1, title: 'Review API documentation', priority: 'high', dueDate: 'Today', status: 'in-progress' },
  { id: 2, title: 'Update dashboard metrics', priority: 'medium', dueDate: 'Tomorrow', status: 'pending' },
  { id: 3, title: 'Prepare presentation slides', priority: 'high', dueDate: 'Dec 15', status: 'pending' },
  { id: 4, title: 'Code review for PR #234', priority: 'low', dueDate: 'Dec 16', status: 'completed' }
]

const aiSuggestions = [
  { id: 1, title: 'Generate weekly report', description: 'Based on your recent activity', icon: Sparkles, color: 'text-purple-500' },
  { id: 2, title: 'Optimize workflow', description: '3 automation suggestions', icon: Zap, color: 'text-yellow-500' },
  { id: 3, title: 'AI Chat Assistant', description: 'Ask anything about your workspace', icon: Brain, color: 'text-blue-500' }
]

export default function DashboardPage() {
  const [selectedTab, setSelectedTab] = useState('overview')

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
          <p className="text-muted-foreground">Here's what's happening in your workspace today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Today
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Create New
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Interactions</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">842</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+23%</span> this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              4 currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45.2GB</div>
            <Progress value={45} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="ai">AI Assistant</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            {/* Recent Documents */}
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Recent Documents</CardTitle>
                <CardDescription>Your recently accessed files and pages</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <doc.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{doc.title}</p>
                        <p className="text-sm text-muted-foreground">{doc.type} • {doc.lastEdited}</p>
                      </div>
                    </div>
                    <Badge variant={doc.status === 'editing' ? 'default' : doc.status === 'shared' ? 'secondary' : 'outline'}>
                      {doc.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Team Activity */}
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Team Activity</CardTitle>
                <CardDescription>Current team member status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <span className={cn(
                            "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background",
                            member.status === 'online' ? 'bg-green-500' :
                            member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-300'
                          )} />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tasks Overview</CardTitle>
              <CardDescription>Track and manage your tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        {task.status === 'completed' ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : task.status === 'in-progress' ? (
                          <AlertCircle className="h-4 w-4 text-yellow-500" />
                        ) : (
                          <Circle className="h-4 w-4" />
                        )}
                      </Button>
                      <div>
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-muted-foreground">Due: {task.dueDate}</p>
                      </div>
                    </div>
                    <Badge variant={
                      task.priority === 'high' ? 'destructive' :
                      task.priority === 'medium' ? 'default' : 'secondary'
                    }>
                      {task.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {aiSuggestions.map((suggestion) => (
              <Card key={suggestion.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <suggestion.icon className={`h-6 w-6 ${suggestion.color}`} />
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg">{suggestion.title}</CardTitle>
                  <CardDescription>{suggestion.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">
                    Get Started
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}