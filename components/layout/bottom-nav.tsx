"use client"

import { memo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import { NavIcon } from "@/components/layout/nav-icon"

const BOTTOM_NAV_HREFS = new Set(["/", "/projects", "/resume", "/contact"])
const BOTTOM_NAV_ITEMS = siteConfig.mainNav.filter((item) => BOTTOM_NAV_HREFS.has(item.href))

export const BottomNav = memo(function BottomNav() {
    const pathname = usePathname()

    return (
        <nav
            aria-label="Mobile navigation"
            className="w-full h-16 bg-background/95 border-t border-border lg:hidden flex justify-around items-center px-2"
        >
            {BOTTOM_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`))

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                            "relative flex flex-col items-center justify-center w-full h-full gap-1 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isActive ? "text-primary shadow-[0_0_20px_hsla(var(--primary),0.3)]" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {isActive && (
                            <>
                                <span className="absolute inset-0 bg-primary/10 z-0 rounded-xl" />
                                <span className="absolute top-0 w-12 h-1 bg-primary rounded-b-full shadow-[0_0_10px_hsla(var(--primary),0.8)] z-10" />
                            </>
                        )}

                        <NavIcon
                            icon={item.icon}
                            className={cn("w-6 h-6 transition-transform duration-200 motion-reduce:transition-none z-10", isActive && "scale-110 motion-reduce:scale-100")}
                        />
                        <span className="text-[11px] font-medium z-10">{item.title}</span>
                    </Link>
                )
            })}
        </nav>
    )
})
