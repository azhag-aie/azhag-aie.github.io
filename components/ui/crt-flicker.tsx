"use client"

import { useSyncExternalStore } from "react"

const emptySubscribe = () => () => {}

function getShouldRender(): boolean {
    return (
        window.matchMedia("(min-width: 1024px)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
}

export function CRTFlicker() {
    const enabled = useSyncExternalStore(emptySubscribe, getShouldRender, () => false)

    if (!enabled) return null

    return (
        <>
            {/* Rare Global Flicker (desktop only to keep mobile compositor lean) */}
            <div className="hidden lg:block fixed inset-0 pointer-events-none z-[100] animate-flicker bg-white/5 opacity-0 mix-blend-overlay will-change-[opacity]" />

            {/* Subtle Vignette for CRT depth (desktop only) */}
            <div className="hidden lg:block fixed inset-0 pointer-events-none z-[99] bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.1)_100%)]" />
        </>
    )
}
