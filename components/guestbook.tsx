"use client"

import { useSyncExternalStore } from "react"
import dynamic from "next/dynamic"
import { useTheme } from "next-themes"
import { AlertTriangle } from "lucide-react"

const Giscus = dynamic(() => import("@giscus/react"), {
    ssr: false,
    loading: () => (
        <div className="py-12 text-center text-sm text-muted-foreground font-mono animate-pulse motion-reduce:animate-none">
            Loading discussion thread...
        </div>
    ),
})

const emptySubscribe = () => () => {}

export function Guestbook() {
    const { theme, systemTheme } = useTheme()
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

    const resolvedTheme = theme === "system" ? systemTheme : theme
    const giscusTheme = mounted
        ? resolvedTheme === "dark" || resolvedTheme === "abyss"
            ? "transparent_dark"
            : "light"
        : "light"

    const REPO = (process.env.NEXT_PUBLIC_GISCUS_REPO || "azhag-aie/azhag-aie.github.io") as `${string}/${string}`
    const REPO_ID = process.env.NEXT_PUBLIC_GISCUS_REPO_ID || "R_kgDOQsBa0A"
    const CATEGORY = "General"
    const CATEGORY_ID = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || "DIC_kwDOQsBa0M4C2WpV"

    if (!REPO_ID || !CATEGORY_ID) {
        return (
            <section className="w-full max-w-4xl mx-auto">
                <div className="rounded-2xl border border-warning/30 bg-warning/10 p-8 text-center">
                    <AlertTriangle className="w-10 h-10 text-warning mx-auto mb-4" aria-hidden="true" />
                    <h2 className="text-xl font-bold mb-2">Guestbook Configuration Required</h2>
                    <p className="text-muted-foreground mb-6">
                        To enable the Guestbook, you need to get your <strong>Repo ID</strong> and <strong>Category ID</strong> from Giscus.
                    </p>
                </div>
            </section>
        )
    }

    return (
        <section className="w-full max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">Community Guestbook</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    Ask questions, share feedback, or just say hello!
                    Powered by GitHub Discussions.
                </p>
            </div>

            <div className="bg-card/90 border border-border rounded-xl p-4 md:p-8">
                <Giscus
                    id="comments"
                    repo={REPO}
                    repoId={REPO_ID}
                    category={CATEGORY}
                    categoryId={CATEGORY_ID}
                    mapping="pathname"
                    reactionsEnabled="1"
                    emitMetadata="0"
                    inputPosition="bottom"
                    theme={giscusTheme}
                    lang="en"
                    loading="lazy"
                />
            </div>
        </section>
    )
}
