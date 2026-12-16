import Link from "next/link"
import { FileText, Mail, Rocket, User } from "lucide-react"
import { HeroSection } from "@/components/hero-section"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ActivityGraph } from "@/components/dashboard/activity-graph"
import { RecentWorkList } from "@/components/dashboard/recent-work-list"
import { TestimonialsSection } from "@/components/testimonials-section"
import { MatrixWrapper } from "@/components/ui/matrix-wrapper"
import { STATS_DATA } from "@/lib/data"
import { getGitHubWeeklySummary } from "@/lib/github"
import { GITHUB_USERNAME } from "@/config/site"

export default async function Home() {
  // Pre-aggregate GitHub activity at build time (12 buckets instead of 100 raw events)
  const githubActivity = await getGitHubWeeklySummary(GITHUB_USERNAME)

  // Enhanced Stats with Power Metrics - Psychology: Specific numbers = credibility
  const powerStats = {
    latencyReduction: "40%",
    devicesServed: "1M+",
    yearsExp: STATS_DATA.yearsExp,
    certsCount: STATS_DATA.certsCount,
  }

  return (
    <div className="container max-w-7xl mx-auto pt-16 pb-24 px-4 flex flex-col gap-10 min-h-screen">

      {/* Hero Section - F-Pattern: Top-left anchor */}
      <div className="w-full">
        <HeroSection />
      </div>

      {/* Power Stats Grid - Psychology: Large numbers = authority */}
      <section aria-labelledby="key-impact-heading" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <h2 id="key-impact-heading" className="sr-only">Key Impact Metrics</h2>
        <StatsCard
          title="API Latency Reduced"
          value={powerStats.latencyReduction}
          icon="lucide:zap"
          trend="Redis Caching"
          trendUp={true}
          delay={0.1}
        />
        <StatsCard
          title="Devices Powered"
          value={powerStats.devicesServed}
          icon="lucide:cpu"
          description="Geohash Engine"
          delay={0.2}
        />
        <StatsCard
          title="Years Experience"
          value={`${powerStats.yearsExp}+`}
          icon="lucide:calendar-clock"
          trend="Infosys"
          trendUp={true}
          delay={0.3}
        />
        <StatsCard
          title="Certifications"
          value={powerStats.certsCount.toString()}
          icon="lucide:award"
          description="Java & AI"
          delay={0.4}
        />
      </section>

      {/* Main Dashboard Content */}
      <div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 600px" }}
      >
        {/* Main Content Area (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <RecentWorkList />

          {/* Testimonials - Psychology: Social proof from authority figures */}
          <TestimonialsSection />
        </div>

        {/* Sidebar Area (1 col) */}
        <div className="flex flex-col gap-6">
          <ActivityGraph summary={githubActivity} />

          {/* Quick Actions with Enhanced Styling */}
          <MatrixWrapper className="rounded-2xl border border-border/50 bg-card/80 p-6 h-fit">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-primary/10" aria-hidden="true">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/contact"
                className="group flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10 transition-all border border-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="w-5 h-5 text-primary group-hover:scale-110 motion-reduce:group-hover:scale-100 transition-transform" aria-hidden="true" />
                <span className="text-xs font-semibold">Hire Me</span>
              </Link>
              <Link
                href="/resume"
                className="group flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-primary/5 hover:bg-primary/10 transition-all border border-primary/10 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FileText className="w-5 h-5 text-primary group-hover:scale-110 motion-reduce:group-hover:scale-100 transition-transform" aria-hidden="true" />
                <span className="text-xs font-medium">Interactive Resume</span>
              </Link>
              <Link
                href="/projects"
                className="group flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-primary/5 hover:bg-primary/10 transition-all border border-primary/10 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Rocket className="w-5 h-5 text-primary group-hover:scale-110 motion-reduce:group-hover:scale-100 transition-transform" aria-hidden="true" />
                <span className="text-xs font-medium">Projects</span>
              </Link>
              <Link
                href="/about"
                className="group flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-primary/5 hover:bg-primary/10 transition-all border border-primary/10 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <User className="w-5 h-5 text-primary group-hover:scale-110 motion-reduce:group-hover:scale-100 transition-transform" aria-hidden="true" />
                <span className="text-xs font-medium">About &amp; Skills</span>
              </Link>
            </div>
          </MatrixWrapper>
        </div>
      </div>
    </div>
  );
}

