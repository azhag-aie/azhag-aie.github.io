"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
    ExternalLink,
    FileText,
    Briefcase,
    Home,
    Github,
    Linkedin,
    Twitter,
    Mail,
    MessageSquare,
    Moon,
    Sun,
    Monitor,
    User
} from "lucide-react"

import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import type { SearchIndexItem } from "@/lib/types"
import { getCachedSearchIndex, loadSearchIndex } from "@/lib/search-index"

interface CommandMenuProps {
    projects?: SearchIndexItem[]
    defaultOpen?: boolean
}

export function CommandMenu({
    projects: initialProjects = [],
    defaultOpen = false,
}: CommandMenuProps) {
    const preloaded = initialProjects.length > 0 ? initialProjects : getCachedSearchIndex()
    const hasInitialData = Boolean(preloaded && preloaded.length > 0)
    const [open, setOpen] = React.useState(defaultOpen)
    const [projects, setProjects] = React.useState<SearchIndexItem[]>(preloaded ?? [])
    const [isLoading, setIsLoading] = React.useState(!hasInitialData)
    const router = useRouter()
    const { setTheme } = useTheme()

    React.useEffect(() => {
        if (hasInitialData) return
        let cancelled = false
        loadSearchIndex()
            .then((list) => {
                if (cancelled) return
                if (list.length > 0) setProjects(list)
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false)
            })
        return () => {
            cancelled = true
        }
    }, [hasInitialData])

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((prev) => !prev)
            }
        }

        const openCommandMenu = () => setOpen(true)

        document.addEventListener("keydown", down)
        document.addEventListener("open-command-menu", openCommandMenu)
        return () => {
            document.removeEventListener("keydown", down)
            document.removeEventListener("open-command-menu", openCommandMenu)
        }
    }, [])

    const runCommand = (command: () => unknown) => {
        setOpen(false)
        command()
    }

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList aria-busy={isLoading}>
                <CommandEmpty>{isLoading ? "Loading index..." : "No results found."}</CommandEmpty>

                <CommandGroup heading="Pages">
                    <CommandItem onSelect={() => runCommand(() => router.push('/'))}>
                        <Home className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Home</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/about'))}>
                        <User className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>About</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/projects'))}>
                        <Briefcase className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Projects</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/resume'))}>
                        <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Resume</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/guestbook'))}>
                        <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Guestbook</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/contact'))}>
                        <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Contact</span>
                    </CommandItem>
                </CommandGroup>

                <CommandSeparator />

                {projects.length > 0 && (
                    <>
                        <CommandGroup heading="Projects">
                            {projects.map((project) => (
                                <CommandItem key={project.slug} onSelect={() => runCommand(() => router.push(`/projects/${project.slug}`))}>
                                    <Briefcase className="mr-2 h-4 w-4" aria-hidden="true" />
                                    <span>{project.frontmatter.title}</span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                        <CommandSeparator />
                    </>
                )}

                <CommandGroup heading="Theme">
                    <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
                        <Sun className="mr-2 h-4 w-4" />
                        <span>Light Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
                        <Moon className="mr-2 h-4 w-4" />
                        <span>Dark Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("abyss"))}>
                        <Monitor className="mr-2 h-4 w-4" />
                        <span>Abyss Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("paper"))}>
                        <Sun className="mr-2 h-4 w-4" />
                        <span>Paper Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("system"))}>
                        <Monitor className="mr-2 h-4 w-4" />
                        <span>System</span>
                    </CommandItem>
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Social">
                    <CommandItem onSelect={() => runCommand(() => window.open("https://github.com/azhagu-swe", "_blank", "noopener,noreferrer"))}>
                        <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>GitHub</span>
                        <ExternalLink className="ml-auto h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        <span className="sr-only"> (opens in new tab)</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => window.open("https://linkedin.com/in/azhagu-swe", "_blank", "noopener,noreferrer"))}>
                        <Linkedin className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>LinkedIn</span>
                        <ExternalLink className="ml-auto h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        <span className="sr-only"> (opens in new tab)</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => window.open("https://twitter.com/azhagu_swe", "_blank", "noopener,noreferrer"))}>
                        <Twitter className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Twitter</span>
                        <ExternalLink className="ml-auto h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        <span className="sr-only"> (opens in new tab)</span>
                    </CommandItem>
                </CommandGroup>
            </CommandList>
        </CommandDialog>
    )
}
