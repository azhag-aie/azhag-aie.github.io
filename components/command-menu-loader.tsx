"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import type { SearchIndexItem } from "@/lib/types"
import { loadSearchIndex } from "@/lib/search-index"

const loadCommandMenuModule = () =>
    import("@/components/command-menu").then((mod) => mod.CommandMenu)

const LazyCommandMenu = dynamic(loadCommandMenuModule, { ssr: false })

interface CommandMenuLoaderProps {
    projects?: SearchIndexItem[]
}

/**
 * Defers loading cmdk + Radix Dialog JS until the user presses Cmd/Ctrl+K
 * or dispatches the open-command-menu event, fetching `/search-index.json`
 * in parallel with the dynamic chunk load.
 */
export function CommandMenuLoader({ projects = [] }: CommandMenuLoaderProps) {
    const [hasActivated, setHasActivated] = React.useState(false)

    React.useEffect(() => {
        if (hasActivated) return

        const activate = () => {
            if (projects.length === 0) {
                void loadSearchIndex()
            }
            void loadCommandMenuModule()
            setHasActivated(true)
        }

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                activate()
            }
        }

        document.addEventListener("keydown", onKeyDown)
        document.addEventListener("open-command-menu", activate)
        return () => {
            document.removeEventListener("keydown", onKeyDown)
            document.removeEventListener("open-command-menu", activate)
        }
    }, [hasActivated, projects.length])

    if (!hasActivated) return null

    return <LazyCommandMenu projects={projects} defaultOpen />
}
