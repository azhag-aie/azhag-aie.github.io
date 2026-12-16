import { ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import { MatrixWrapper } from "@/components/ui/matrix-wrapper"
import { EliteText } from "@/components/ui/elite-text"
import { BrandIcon } from "@/components/icons"
import type { GitHubWeeklySummary } from "@/lib/github"
import { GITHUB_USERNAME } from "@/config/site"

const DEFAULT_SUMMARY: GitHubWeeklySummary = {
    data: [6, 9, 4, 12, 8, 14, 7, 11, 5, 13, 9, 10].map((contributions, idx) => ({
        week: `W${idx + 1}`,
        contributions,
    })),
    total: 108,
}

export function ActivityGraph({ summary = DEFAULT_SUMMARY }: { summary?: GitHubWeeklySummary }) {
    const { data: weeklyData, total: totalContributions } = summary
    let maxContributions = 1
    const quarterLabels: string[] = []
    for (let i = 0; i < weeklyData.length; i++) {
        const item = weeklyData[i]!
        if (item.contributions > maxContributions) {
            maxContributions = item.contributions
        }
        if (i % 3 === 0) {
            quarterLabels.push(item.week)
        }
    }

    return (
        <MatrixWrapper className="relative h-fit w-full rounded-2xl border border-border/50 bg-card/80 p-5">
            {/* Header Row */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <BrandIcon icon="mdi:github" className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <EliteText
                            as="h2"
                            text="Activity"
                            className="text-base font-semibold"
                        />
                        <p className="text-xs text-muted-foreground">Code commits over time</p>
                    </div>
                </div>

                {/* Live Badge */}
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
                    </span>
                    <span className="text-xs font-medium text-primary">Live</span>
                </div>
            </div>

            {/* Stats Row */}
            <div className="flex gap-6 mb-8">
                <div>
                    <div className="text-2xl font-bold text-foreground">{totalContributions}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">This Quarter</div>
                </div>
                <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`@${GITHUB_USERNAME} on GitHub (opens in new tab)`}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors self-end pb-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    @{GITHUB_USERNAME}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
            </div>

            {/* Bar Chart - Keyboard & Screen Reader Accessible */}
            <div
                role="list"
                aria-label={`GitHub weekly contributions (${totalContributions} total this quarter)`}
                className="flex items-end gap-2 h-20"
            >
                {weeklyData.map((data, idx) => {
                    const height = Math.max((data.contributions / maxContributions) * 100, 8)
                    return (
                        <div
                            key={idx}
                            role="listitem"
                            tabIndex={0}
                            aria-label={`${data.week}: ${data.contributions} events`}
                            style={{ height: `${height}%` }}
                            className="flex-1 bg-primary/35 hover:bg-primary/65 focus-visible:bg-primary/70 rounded-t transition-colors cursor-pointer group/bar relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            title={`${data.week}: ${data.contributions} events`}
                        >
                            <div
                                className={cn(
                                    "absolute bottom-full mb-1.5 z-20 opacity-0 group-hover/bar:opacity-100 group-focus-visible/bar:opacity-100 transition-opacity pointer-events-none",
                                    idx === 0
                                        ? "left-0"
                                        : idx === weeklyData.length - 1
                                          ? "right-0"
                                          : "left-1/2 -translate-x-1/2"
                                )}
                            >
                                <div className="bg-foreground text-background text-xs px-2 py-1 rounded whitespace-nowrap font-medium shadow-md">
                                    {data.week}: {data.contributions}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Week Labels */}
            <div className="flex gap-2 mt-2" aria-hidden="true">
                {quarterLabels.map((week, idx) => (
                    <div key={idx} className="flex-1 text-xs text-muted-foreground text-center">
                        {week}
                    </div>
                ))}
            </div>

            {/* Screen-reader Summary Table */}
            <table className="sr-only">
                <caption>Weekly GitHub activity summary ({totalContributions} total this quarter)</caption>
                <thead>
                    <tr>
                        <th scope="col">Week</th>
                        <th scope="col">Events</th>
                    </tr>
                </thead>
                <tbody>
                    {weeklyData.map((data) => (
                        <tr key={data.week}>
                            <td>{data.week}</td>
                            <td>{data.contributions}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </MatrixWrapper>
    )
}
