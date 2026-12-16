import { Activity } from "lucide-react"
import { BrandIcon } from "@/components/icons"
import type { GitHubStats as GitHubStatsType } from "@/lib/github-cache"
import { GITHUB_USERNAME } from "@/config/site"

// Deterministic contribution pattern (avoids SSR/CSR Math.random hydration mismatch)
function getCellIntensity(weekIdx: number, dayIdx: number): string {
    const hash = ((weekIdx * 31 + dayIdx * 17) % 100) / 100
    if (hash > 0.8) return "bg-primary"
    if (hash > 0.6) return "bg-primary/70"
    if (hash > 0.4) return "bg-primary/40"
    if (hash > 0.2) return "bg-primary/20"
    return "bg-border/30"
}

// GitHub Stats Server Component — zero hydration JS or localStorage serialization
export function GitHubStats({
    username = GITHUB_USERNAME,
    initialData = null,
}: {
    username?: string
    initialData?: GitHubStatsType | null
}) {
    if (!initialData) return null

    const statItems = [
        { label: "Repositories", value: initialData.public_repos, icon: "lucide:folder-git-2" },
        { label: "Followers", value: initialData.followers, icon: "lucide:users" },
        { label: "Contributions", value: "500+", icon: "lucide:git-commit" },
    ]

    return (
        <div className="rounded-2xl border border-border/50 bg-card/90 p-6">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground border border-border/50">
                    <BrandIcon icon="mdi:github" className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                    <h3 className="font-bold">GitHub Activity</h3>
                    <a
                        href={`https://github.com/${username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                        @{username}
                    </a>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
                {statItems.map((item, idx) => (
                    <div
                        key={idx}
                        className="text-center p-3 rounded-xl bg-background/50"
                    >
                        <BrandIcon icon={item.icon} className="w-5 h-5 mx-auto mb-2 text-primary" aria-hidden="true" />
                        <div className="text-2xl font-bold text-foreground">{item.value}</div>
                        <div className="text-xs text-muted-foreground">{item.label}</div>
                    </div>
                ))}
            </div>

            {/* Contribution Graph */}
            <div className="mt-6 p-4 rounded-xl bg-background/30 border border-border/30">
                <div className="flex items-center gap-2 mb-3">
                    <Activity className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span className="text-sm font-medium">Contribution Activity</span>
                </div>
                <div
                    role="img"
                    aria-label="52-week contribution activity heatmap"
                >
                    <div className="flex gap-1 flex-wrap" aria-hidden="true">
                        {Array.from({ length: 52 }).map((_, weekIdx) => (
                            <div key={weekIdx} className="flex flex-col gap-0.5">
                                {Array.from({ length: 7 }).map((_, dayIdx) => (
                                    <div
                                        key={dayIdx}
                                        className={`w-2 h-2 rounded-sm ${getCellIntensity(weekIdx, dayIdx)}`}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
