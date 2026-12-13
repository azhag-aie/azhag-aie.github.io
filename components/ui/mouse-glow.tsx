"use client"

import { useEffect, useRef, useSyncExternalStore } from "react"

const DESKTOP_POINTER_QUERY = "(min-width: 1024px) and (pointer: fine)"
const GLOW_RADIUS = 600

function subscribeDesktopPointer(callback: () => void) {
    const mql = window.matchMedia(DESKTOP_POINTER_QUERY)
    mql.addEventListener("change", callback)
    return () => mql.removeEventListener("change", callback)
}

function getIsDesktopPointer() {
    return window.matchMedia(DESKTOP_POINTER_QUERY).matches
}

/**
 * Desktop-only cursor ambient glow positioned via GPU-composited translate3d
 * on a fixed-size layer (avoids full-viewport gradient repaints on pointer move).
 */
export function MouseGlow() {
    const isDesktopPointer = useSyncExternalStore(
        subscribeDesktopPointer,
        getIsDesktopPointer,
        () => false
    )
    const glowRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!isDesktopPointer) {
            return
        }

        let rafId = 0
        let latestX = 0
        let latestY = 0

        const flushTransform = () => {
            rafId = 0
            if (glowRef.current) {
                glowRef.current.style.transform = `translate3d(${latestX - GLOW_RADIUS}px, ${latestY - GLOW_RADIUS}px, 0)`
            }
        }

        const handleMouseMove = (e: MouseEvent) => {
            latestX = e.clientX
            latestY = e.clientY
            if (rafId === 0) {
                rafId = requestAnimationFrame(flushTransform)
            }
        }

        window.addEventListener("mousemove", handleMouseMove, { passive: true })
        return () => {
            if (rafId !== 0) {
                cancelAnimationFrame(rafId)
            }
            window.removeEventListener("mousemove", handleMouseMove)
        }
    }, [isDesktopPointer])

    if (!isDesktopPointer) return null

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
        >
            <div
                ref={glowRef}
                className="absolute top-0 left-0 w-[1200px] h-[1200px] will-change-transform"
                style={{
                    transform: "translate3d(calc(50vw - 600px), calc(50vh - 600px), 0)",
                    background:
                        "radial-gradient(600px circle at center, hsl(var(--primary) / 0.15), transparent 40%)",
                }}
            />
        </div>
    )
}
