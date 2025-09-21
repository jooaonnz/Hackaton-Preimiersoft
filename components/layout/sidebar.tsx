"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  MapPin,
  Building2,
  Users,
  UserCheck,
  FileText,
  Database,
  BarChart3,
  Settings,
  ChevronLeft,
  Activity,
} from "lucide-react"

interface SidebarProps {
  className?: string
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Estados", href: "/estados", icon: MapPin },
  { name: "Municípios", href: "/municipios", icon: Building2 },
  { name: "Hospitais", href: "/hospitais", icon: Activity },
  { name: "Médicos", href: "/medicos", icon: UserCheck },
  { name: "Pacientes", href: "/pacientes", icon: Users },
  { name: "CID-10", href: "/cid10", icon: FileText },
  { name: "Integrações", href: "/integracoes", icon: Database },
  { name: "Relatórios", href: "/relatorios", icon: BarChart3 },
  { name: "Configurações", href: "/configuracoes", icon: Settings },
]

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={cn(
        "flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className,
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <span className="font-semibold text-sidebar-foreground">SaúdePública</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </Button>
      </div>

      <nav className="flex-1 p-2">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  collapsed && "justify-center px-2",
                )}
                asChild
              >
                <a href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {!collapsed && <span className="ml-2">{item.name}</span>}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
