"use client"

import Link from "next/link"
import dynamic from "next/dynamic"
import { memo, useCallback, useState } from "react"
import { Menu, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

const LazyMobileNavSheet = dynamic(
    () => import("@/components/layout/mobile-nav-sheet").then((mod) => mod.MobileNavSheet),
    { ssr: false }
)

export const Navbar = memo(function Navbar() {
    const [open, setOpen] = useState(false)
    const [hasOpenedMenu, setHasOpenedMenu] = useState(false)

    const handleOpenMenu = useCallback(() => {
        setHasOpenedMenu(true)
        setOpen(true)
    }, [])

    const handleOpenCommandMenu = useCallback(() => {
        document.dispatchEvent(new Event('open-command-menu'))
    }, [])

    return (
        <header className="sticky top-0 z-40 w-full border-b border-primary/10 bg-background/95">
            <div className="container max-w-5xl mx-auto px-4 flex h-16 items-center justify-between">
                <div className="flex items-center gap-4">
                    {/* Mobile Hamburger — defers Radix Dialog JS until tapped */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden h-11 w-11 text-primary hover:bg-primary/10"
                        onClick={handleOpenMenu}
                        aria-label="Toggle Menu"
                    >
                        <Menu className="w-5 h-5" aria-hidden="true" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                    {hasOpenedMenu && (
                        <LazyMobileNavSheet open={open} onOpenChange={setOpen} />
                    )}

                    <Link
                        href="/"
                        className="flex items-center gap-2 font-bold text-lg tracking-tight rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <span className="font-bold text-lg lg:text-xl">Azhagu.swe</span>
                    </Link>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <Button
                        variant="outline"
                        size="sm"
                        aria-keyshortcuts="Meta+K Control+K"
                        className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-primary h-9 px-4 bg-muted/50 border-primary/20 hover:bg-primary/10 hover:border-primary/50"
                        onClick={handleOpenCommandMenu}
                    >
                        <Search className="w-4 h-4" aria-hidden="true" />
                        <span className="text-sm">Search...</span>
                        <kbd
                            aria-hidden="true"
                            className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100"
                        >
                            <span className="text-xs">⌘</span>K
                        </kbd>
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden h-11 w-11"
                        aria-label="Search commands and content"
                        aria-keyshortcuts="Meta+K Control+K"
                        onClick={handleOpenCommandMenu}
                    >
                        <Search className="w-5 h-5" aria-hidden="true" />
                    </Button>
                    <div className="lg:hidden">
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </header>
    )
})
