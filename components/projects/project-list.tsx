"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Post } from "@/lib/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Image as ImageIcon } from "lucide-react"
import { MatrixWrapper } from "@/components/ui/matrix-wrapper"

interface ProjectListProps {
    initialProjects: Post[]
}

export function ProjectList({ initialProjects }: ProjectListProps) {
    const [filter, setFilter] = useState("All")

    const { allTags, projectsByTag } = useMemo(() => {
        const tagSet = new Set<string>()
        const tagMap = new Map<string, Post[]>()

        for (const project of initialProjects) {
            for (const tag of project.frontmatter.tags || []) {
                tagSet.add(tag)
                let list = tagMap.get(tag)
                if (!list) {
                    list = []
                    tagMap.set(tag, list)
                }
                list.push(project)
            }
        }

        return {
            allTags: ["All", ...tagSet],
            projectsByTag: tagMap,
        }
    }, [initialProjects])

    const filteredProjects = filter === "All" ? initialProjects : (projectsByTag.get(filter) ?? [])

    return (
        <div className="space-y-8">
            {/* Filter Bar */}
            <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                    <Button
                        key={tag}
                        variant={filter === tag ? "default" : "outline"}
                        size="sm"
                        aria-pressed={filter === tag}
                        onClick={() => setFilter(tag)}
                        className="rounded-full min-h-11 md:min-h-0"
                    >
                        {tag}
                    </Button>
                ))}
            </div>

            {/* Grid */}
                {filteredProjects.length === 0 ? (
                    <div
                        role="status"
                        className="text-center py-16 px-4 border border-dashed border-border rounded-xl bg-card/30"
                    >
                        <p className="font-mono text-muted-foreground mb-4">
                            No projects match the &ldquo;{filter}&rdquo; filter.
                        </p>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setFilter("All")}
                        >
                            Reset filter
                        </Button>
                    </div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map((project, idx) => (
                            <div key={project.slug}>
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <MatrixWrapper className="h-full rounded-xl">
                                        <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 bg-card/90 group">
                                            <div className="aspect-video w-full bg-muted relative overflow-hidden">
                                                {project.frontmatter.image ? (
                                                    <Image
                                                        src={project.frontmatter.image}
                                                        alt={project.frontmatter.title}
                                                        fill
                                                        priority={idx === 0}
                                                        loading={idx === 0 ? undefined : "lazy"}
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-secondary/30">
                                                        <ImageIcon className="w-12 h-12 text-muted-foreground/20" aria-hidden="true" />
                                                    </div>
                                                )}
                                            </div>
                                        <CardHeader className="p-4">
                                            <div className="space-y-1">
                                                <div className="flex justify-between items-start">
                                                    <h3 className="font-bold text-xl group-hover:text-primary transition-colors line-clamp-1">{project.frontmatter.title}</h3>
                                                    {project.frontmatter.date && <span className="text-xs text-muted-foreground whitespace-nowrap">{project.frontmatter.date}</span>}
                                                </div>
                                                <p className="text-muted-foreground text-sm line-clamp-2">{project.frontmatter.description}</p>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-4 pt-0">
                                            <div className="flex flex-wrap gap-2">
                                                {project.frontmatter.tags?.slice(0, 3).map((tag) => (
                                                    <Badge key={tag} variant="secondary" className="text-xs font-normal">
                                                        {tag}
                                                    </Badge>
                                                ))}
                                                {project.frontmatter.tags && project.frontmatter.tags.length > 3 && (
                                                    <Badge variant="secondary" className="text-xs font-normal">+{project.frontmatter.tags.length - 3}</Badge>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </MatrixWrapper>
                            </Link>
                        </div>
                    ))}
            </div>
            )}
        </div>
    )
}
