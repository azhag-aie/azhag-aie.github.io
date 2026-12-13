"use client"

import { RefObject, useEffect, useRef } from "react"
import { BottomNav } from "@/components/layout/bottom-nav"
import { Sidebar } from "@/components/layout/sidebar"
import { Navbar } from "@/components/layout/navbar"
import { ScrollToTopFab } from "@/components/ui/scroll-to-top-fab"
import { MouseGlow } from "@/components/ui/mouse-glow"
import { useMatrixSound } from "@/hooks/use-matrix-sound"

function MatrixSoundListener({ containerRef }: { containerRef: RefObject<HTMLElement | null> }) {
    const { playSound } = useMatrixSound()

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const onPointerOver = (e: MouseEvent) => {
            const card = (e.target as HTMLElement | null)?.closest("[data-matrix-card]")
            if (!card) return
            if (e.relatedTarget instanceof Node && card.contains(e.relatedTarget)) return
            if (card.getAttribute("data-matrix-card") === "hover") {
                playSound("hover")
            }
        }

        const onClick = (e: MouseEvent) => {
            const card = (e.target as HTMLElement | null)?.closest("[data-matrix-card]")
            if (card) playSound("click")
        }

        container.addEventListener("mouseover", onPointerOver, { passive: true })
        container.addEventListener("click", onClick, { passive: true })
        return () => {
            container.removeEventListener("mouseover", onPointerOver)
            container.removeEventListener("click", onClick)
        }
    }, [containerRef, playSound])

    return null
}

export function MainLayout({ children, footer }: { children: React.ReactNode, footer: React.ReactNode }) {
    const mainRef = useRef<HTMLElement>(null)

    return (
        <div className="flex h-dvh overflow-hidden bg-background text-foreground transition-colors duration-300 p-2.5 gap-2.5 print:p-0 print:h-auto print:overflow-visible print:block">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:px-4 focus:py-3 focus:bg-background focus:text-foreground focus:top-4 focus:left-4 rounded-md border-2 border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                Skip to Main Content
            </a>
            <MouseGlow />
            <MatrixSoundListener containerRef={mainRef} />
            {/* Desktop Sidebar (Left) */}
            <Sidebar className="rounded-xl shadow-sm border border-border-subtle print:hidden" />

            {/* Content Column (Right) */}
            <div className="flex flex-col flex-1 overflow-hidden relative transition-colors duration-300 rounded-xl border border-border-subtle bg-card/30 shadow-sm print:overflow-visible print:h-auto print:block print:border-none print:shadow-none print:bg-transparent">
                <div className="shrink-0 z-40 w-full print:hidden">
                    <Navbar />
                </div>

                {/* Main Content Area */}
                <main
                    ref={mainRef}
                    id="main-content"
                    tabIndex={-1}
                    className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col w-full motion-safe:scroll-smooth scroll-pt-4 scroll-pb-24 lg:scroll-pb-6 gap-16 focus:outline-none print:overflow-visible print:h-auto print:block"
                >
                    <div className="flex-1 w-full">
                        {children}
                    </div>

                    <div className="shrink-0 z-10 relative">
                        {footer}
                    </div>
                </main>

                {/* Mobile Bottom Nav - Persistent */}
                <div className="lg:hidden sticky bottom-0 z-30 print:hidden">
                    <BottomNav />
                </div>
            </div>

            {/* Global Scroll-to-Top FAB */}
            <ScrollToTopFab scrollContainerRef={mainRef} />
        </div>
    )
}
