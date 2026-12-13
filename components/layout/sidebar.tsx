"use client"

import { memo, useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { siteConfig } from "@/config/site"
import { NavIcon } from "@/components/layout/nav-icon"

interface SidebarProps {
    className?: string
}

const THEME_LABELS: Record<string, string> = {
    light: "Light Mode",
    dark: "Dark Mode",
    abyss: "Abyss Mode",
    paper: "Paper Mode",
}

const emptySubscribe = () => () => { }
const SIDEBAR_EVENT = "sidebar-collapsed-change"

function subscribeCollapsed(callback: () => void) {
    window.addEventListener("storage", callback)
    window.addEventListener(SIDEBAR_EVENT, callback)
    return () => {
        window.removeEventListener("storage", callback)
        window.removeEventListener(SIDEBAR_EVENT, callback)
    }
}

function getCollapsedSnapshot() {
    return localStorage.getItem("sidebar-collapsed") === "true"
}

export const Sidebar = memo(function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname()
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
    const isCollapsed = useSyncExternalStore(subscribeCollapsed, getCollapsedSnapshot, () => false)

    const toggleCollapse = () => {
        localStorage.setItem("sidebar-collapsed", String(!isCollapsed))
        window.dispatchEvent(new Event(SIDEBAR_EVENT))
    }

    const { theme } = useTheme()
    const themeLabel = mounted && theme ? (THEME_LABELS[theme] ?? "Appearance") : "Appearance"

    return (
        <aside
            className={cn(
                "hidden lg:flex h-full flex-col border-r border-border bg-card/95 relative transition-[width] duration-300 ease-in-out motion-reduce:transition-none",
                isCollapsed ? "w-[80px]" : "w-[280px]",
                className
            )}
        >
            {/* Collapse Toggle Button */}
            <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-6 z-50 h-8 w-5 md:h-8 md:w-5 rounded-l-full rounded-r-none border border-r-0 border-border bg-card shadow-md hover:bg-secondary text-primary hover:text-primary hidden lg:flex after:content-[''] after:absolute after:-inset-2 after:rounded-l-full"
                onClick={toggleCollapse}
                aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
                {isCollapsed ? (
                    <ChevronRight className="h-3.5 w-3.5 translate-x-0.5" aria-hidden="true" />
                ) : (
                    <ChevronLeft className="h-3.5 w-3.5 " aria-hidden="true" />)}
            </Button>

            <div className={cn("p-6 flex items-center", isCollapsed ? "justify-center" : "justify-start")}>
                <div className="flex items-center gap-2 font-bold text-2xl">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 overflow-hidden relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/favicon/dark/favicon-32x32.png"
                            alt="Logo"
                            width={32}
                            height={32}
                            decoding="async"
                            fetchPriority="low"
                            className="w-8 h-8 object-cover"
                        />
                    </div>
                    {!isCollapsed && (
                        <span className="overflow-hidden whitespace-nowrap">
                            Azhagu.swe
                        </span>
                    )}
                </div>
            </div>

            <nav aria-label="Sidebar navigation" className="flex-1 px-4 py-2 flex flex-col justify-between overflow-y-auto overflow-x-hidden scrollbar-thin">
                {/* Top Section: Portfolio */}
                <div className="flex flex-col gap-2">
                    {siteConfig.sidebarNav.portfolio.map((item) => {
                        const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                        const badge = (item as { badge?: string }).badge
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                aria-label={isCollapsed ? item.title : undefined}
                                className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <div
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 motion-reduce:transition-none group relative overflow-hidden",
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                            : "hover:bg-primary/10 hover:text-primary text-muted-foreground hover:shadow-[0_0_20px_hsla(var(--primary),0.2)]",
                                        isCollapsed && "justify-center px-2"
                                    )}
                                    title={isCollapsed ? item.title : undefined}
                                >
                                    <NavIcon icon={item.icon} className="w-5 h-5 shrink-0 z-10" />
                                    {!isCollapsed && (
                                        <div className="flex items-center gap-2 z-10">
                                            <span className="font-medium whitespace-nowrap overflow-hidden">
                                                {item.title}
                                            </span>
                                            {badge && (
                                                <span
                                                    className={cn(
                                                        "px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border",
                                                        isActive
                                                            ? "bg-primary-foreground/15 text-primary-foreground border-primary-foreground/30"
                                                            : "bg-primary/10 text-primary border-primary/20"
                                                    )}
                                                >
                                                    {badge}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    {isActive && (
                                        <div className="absolute inset-0 bg-primary z-0">
                                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-t from-white/20 to-transparent" />
                                        </div>
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </div>

                {/* Bottom Section: Recruiter Quick-Access */}
                <div className="flex flex-col gap-1.5 pt-4 border-t border-border/50 mt-4">
                    {!isCollapsed && (
                        <h4 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">
                            Quick Access
                        </h4>
                    )}
                    {siteConfig.sidebarNav.quickAccess.map((item) => {
                        if (item.external) {
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={isCollapsed ? `${item.title} (opens in new tab)` : undefined}
                                    className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <div
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 motion-reduce:transition-none group relative overflow-hidden hover:bg-primary/10 hover:text-primary text-muted-foreground",
                                            isCollapsed && "justify-center px-2"
                                        )}
                                        title={isCollapsed ? item.title : undefined}
                                    >
                                        <NavIcon icon={item.icon} className="w-4 h-4 shrink-0 z-10" />
                                        {!isCollapsed && (
                                            <span className="text-sm font-medium whitespace-nowrap overflow-hidden z-10">
                                                {item.title}
                                            </span>
                                        )}
                                    </div>
                                </a>
                            )
                        }

                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                aria-label={isCollapsed ? item.title : undefined}
                                className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <div
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 motion-reduce:transition-none group relative overflow-hidden",
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                            : "hover:bg-primary/10 hover:text-primary text-muted-foreground",
                                        isCollapsed && "justify-center px-2"
                                    )}
                                    title={isCollapsed ? item.title : undefined}
                                >
                                    <NavIcon icon={item.icon} className="w-4 h-4 shrink-0 z-10" />
                                    {!isCollapsed && (
                                        <span className="text-sm font-medium whitespace-nowrap overflow-hidden z-10">
                                            {item.title}
                                        </span>
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </nav>

            <div className={cn("p-6 border-t border-border", isCollapsed && "p-4")}>
                <div className={cn("flex items-center rounded-xl bg-secondary/50", isCollapsed ? "justify-center p-2" : "justify-between p-4")}>
                    {!isCollapsed && (
                        <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-semibold whitespace-nowrap">{themeLabel}</span>
                        </div>
                    )}
                    <ThemeToggle />
                </div>
            </div>
        </aside>
    )
})
