'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Home,
  MessageSquare,
  FileText,
  Calendar,
  Settings,
  Search,
  Plus,
  ChevronRight,
  ChevronDown,
  Hash,
  File,
  Users,
  Inbox,
  Archive,
  Trash,
  Clock,
  Star,
  FolderOpen,
  Brain,
  Sparkles,
  Database,
  Shield,
  Zap,
  Menu,
  X
} from 'lucide-react'

interface SidebarItem {
  title: string
  href?: string
  icon: React.ComponentType<{ className?: string }>
  items?: SidebarItem[]
  badge?: string
}

const sidebarItems: SidebarItem[] = [
  {
    title: 'Quick Access',
    icon: Zap,
    items: [
      { title: 'Search', href: '/dashboard/search', icon: Search },
      { title: 'Updates', href: '/dashboard/updates', icon: Clock },
      { title: 'Settings & Members', href: '/dashboard/settings', icon: Settings }
    ]
  },
  {
    title: 'Workspace',
    icon: FolderOpen,
    items: [
      { title: 'Home', href: '/dashboard', icon: Home },
      { title: 'Inbox', href: '/dashboard/inbox', icon: Inbox, badge: '3' },
      { title: 'AI Chat', href: '/dashboard/chat', icon: MessageSquare },
      { title: 'Documents', href: '/dashboard/docs', icon: FileText }
    ]
  },
  {
    title: 'Favorites',
    icon: Star,
    items: [
      { title: 'Team Notes', href: '/dashboard/team', icon: Users },
      { title: 'Projects', href: '/dashboard/projects', icon: Hash },
      { title: 'Calendar', href: '/dashboard/calendar', icon: Calendar }
    ]
  },
  {
    title: 'Tools',
    icon: Brain,
    items: [
      { title: 'AI Assistant', href: '/dashboard/ai', icon: Sparkles },
      { title: 'Database', href: '/dashboard/database', icon: Database },
      { title: 'Security', href: '/dashboard/security', icon: Shield }
    ]
  },
  {
    title: 'Archive',
    icon: Archive,
    items: [
      { title: 'Archived', href: '/dashboard/archived', icon: Archive },
      { title: 'Trash', href: '/dashboard/trash', icon: Trash }
    ]
  }
]

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [expandedSections, setExpandedSections] = useState<string[]>(['Workspace', 'Tools'])
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  const toggleSection = (title: string) => {
    setExpandedSections(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    )
  }

  const SidebarContent = () => (
    <>
      <div className="flex h-14 items-center border-b px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg">Workspace</span>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3">
        <div className="space-y-1 p-2">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-sm"
            asChild
          >
            <Link href="/dashboard/new">
              <Plus className="h-4 w-4" />
              New Page
            </Link>
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-sm"
            asChild
          >
            <Link href="/dashboard/search">
              <Search className="h-4 w-4" />
              Search
            </Link>
          </Button>
        </div>

        <Separator className="my-2" />

        <div className="space-y-2 py-2">
          {sidebarItems.map((section) => (
            <div key={section.title} className="space-y-1">
              <button
                onClick={() => toggleSection(section.title)}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {expandedSections.includes(section.title) ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
                <section.icon className="h-4 w-4" />
                <span className="flex-1 text-left">{section.title}</span>
              </button>

              {expandedSections.includes(section.title) && section.items && (
                <div className="ml-3 space-y-0.5">
                  {section.items.map((item) => (
                    <Button
                      key={item.href}
                      variant="ghost"
                      className={cn(
                        "w-full justify-start gap-2 text-sm h-8",
                        pathname === item.href && "bg-accent"
                      )}
                      asChild
                    >
                      <Link href={item.href || '#'}>
                        <item.icon className="h-3.5 w-3.5" />
                        <span className="flex-1 text-left">{item.title}</span>
                        {item.badge && (
                          <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">User Workspace</p>
            <p className="text-xs text-muted-foreground truncate">Free Plan</p>
          </div>
        </div>
      </div>
    </>
  )

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden md:flex flex-col border-r bg-sidebar transition-all duration-300",
        isSidebarOpen ? "w-64" : "w-0"
      )}>
        {isSidebarOpen && <SidebarContent />}
      </aside>

      {/* Mobile Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-sidebar md:hidden transition-transform duration-300",
        isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <SidebarContent />
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      </aside>

      {/* Mobile Overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex-1 flex items-center gap-2 text-sm text-muted-foreground">
            <span>Dashboard</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">Home</span>
          </div>

          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>
        </header>

        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  )
}