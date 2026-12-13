"use client"

import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RefObject, useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface ScrollToTopFabProps {
    scrollContainerRef: RefObject<HTMLElement | null>
}

export function ScrollToTopFab({ scrollContainerRef }: ScrollToTopFabProps) {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const container = scrollContainerRef.current
        if (!container) return

        let rafId = 0
        const updateVisibility = () => {
            rafId = 0
            const next = container.scrollTop > 300
            setIsVisible((prev) => (prev === next ? prev : next))
        }

        const onScroll = () => {
            if (rafId === 0) {
                rafId = requestAnimationFrame(updateVisibility)
            }
        }

        container.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            if (rafId !== 0) {
                cancelAnimationFrame(rafId)
            }
            container.removeEventListener("scroll", onScroll)
        }
    }, [scrollContainerRef])

    const scrollToTop = () => {
        if (scrollContainerRef.current) {
            const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            scrollContainerRef.current.scrollTo({
                top: 0,
                behavior: prefersReduced ? "auto" : "smooth",
            })
        }
    }

    return (
        <div
            className={cn(
                "fixed bottom-24 lg:bottom-6 right-6 z-50 transition-all duration-200",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
            )}
        >
            <Button
                variant="default"
                size="icon"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                tabIndex={isVisible ? 0 : -1}
                className="h-14 w-14 rounded-full shadow-xl bg-primary hover:bg-primary/90 text-primary-foreground border-none transition-colors duration-300"
            >
                <ArrowUp className="w-6 h-6" />
            </Button>
        </div>
    )
}
