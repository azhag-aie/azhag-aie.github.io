import Link from "next/link"
import { FileText, Heart, MapPin, MessageSquare } from "lucide-react"
import { BrandIcon } from "@/components/icons"
import { GITHUB_USERNAME, siteConfig } from "@/config/site"
import { HERO_DATA, SOCIAL_LINKS } from "@/lib/data"


export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer
            className="w-full border-t border-border/50 bg-card/80"
            style={{ contentVisibility: "auto", containIntrinsicSize: "auto 380px" }}
        >
            <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                            <span className="text-primary">Azhagu.swe</span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-xs">
                            Building the future of web with modern aesthetics and robust engineering.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm tracking-widest uppercase text-muted-foreground">Navigate</h3>
                        <nav aria-label="Footer navigation" className="flex flex-col gap-1">
                            {siteConfig.mainNav.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm font-medium min-h-11 inline-flex items-center md:min-h-0 md:py-1.5 rounded-sm hover:text-primary transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Socials & CTA */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm tracking-widest uppercase text-muted-foreground">Connect</h3>
                        <div className="flex flex-wrap gap-3">
                            {SOCIAL_LINKS.map((link) => (
                                <Link
                                    key={link.platform}
                                    href={link.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-full bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    aria-label={`${link.platform} (opens in new tab)`}
                                >
                                    <BrandIcon icon={link.icon} className="w-5 h-5" />
                                </Link>
                            ))}
                        </div>
                        <div className="flex flex-col gap-2 pt-2">
                            <Link href="/contact" className="inline-flex h-10 items-center justify-center rounded-md bg-secondary/50 px-4 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                Let&apos;s Connect
                            </Link>
                        </div>
                    </div>

                    {/* Status & Quick Actions */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm tracking-widest uppercase text-muted-foreground">Availability</h3>
                        <div className="rounded-xl border border-primary/25 bg-primary/10 p-3.5 space-y-2">
                            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                                <span className="h-2 w-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
                                <span>{HERO_DATA.availability.status} • {HERO_DATA.availability.period}</span>
                            </div>
                            <p className="text-xs text-foreground leading-relaxed">
                                {HERO_DATA.availability.message}
                            </p>
                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                                <span>Chennai, India • Remote</span>
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                href="/resume"
                                className="text-sm font-medium min-h-11 inline-flex items-center gap-1.5 md:min-h-0 md:py-1.5 rounded-sm hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <FileText className="w-4 h-4 text-primary" aria-hidden="true" />
                                <span>Resume</span>
                            </Link>
                            <Link
                                href="/guestbook"
                                className="text-sm font-medium min-h-11 inline-flex items-center gap-1.5 md:min-h-0 md:py-1.5 rounded-sm hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <MessageSquare className="w-4 h-4 text-primary" aria-hidden="true" />
                                <span>Guestbook</span>
                            </Link>
                        </div>
                        <p className="text-xs text-muted-foreground font-mono">
                            Press <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-foreground">⌘K</kbd> to search
                        </p>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-mono">
                    <p className="flex flex-wrap items-center justify-center md:justify-start">
                        <span>&copy; {currentYear} {siteConfig.name}. All rights reserved.</span>
                        <span className="mx-2 text-border">|</span>
                        <Link href="/privacy" className="min-h-11 inline-flex items-center md:min-h-0 md:py-1.5 rounded-sm hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Privacy Policy</Link>
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                            Designed & Built with <Heart className="w-3.5 h-3.5 text-primary inline" aria-hidden="true" />
                        </span>
                        <span className="hidden md:inline text-border">|</span>
                        <span className="font-semibold text-primary/80 hover:text-primary transition-colors">
                            Owned by {GITHUB_USERNAME}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
