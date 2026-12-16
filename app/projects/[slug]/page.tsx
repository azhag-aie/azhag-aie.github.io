import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ExternalLink, Image as ImageIcon } from "lucide-react"
import { BrandIcon } from "@/components/icons"
import { getPostBySlug, getPostSlugs, getRawMdxMarkdown } from "@/lib/mdx"
import { CustomMDX } from "@/components/custom-mdx"
import { BentoHeader } from "@/components/mdx/bento-header"
import { Button } from "@/components/ui/button"
import { CopyMarkdownButton } from "@/components/ui/copy-markdown-button"
import { JsonLd } from "@/components/json-ld"
import {
    AUTHOR_NAME,
    createPageMetadata,
    extractProgrammingLanguages,
    PERSON_ID,
    resolveAbsoluteImageUrl,
    SITE_URL,
} from "@/lib/seo"

interface ProjectPageProps {
    params: Promise<{
        slug: string
    }>
}

export async function generateStaticParams() {
    const posts = getPostSlugs("projects")
    return posts.map((post) => ({
        slug: post.replace(/\.mdx$/, ""),
    }))
}

export async function generateMetadata({ params }: ProjectPageProps) {
    const { slug } = await params
    const post = await getPostBySlug(slug, "projects")

    if (!post) {
        return {}
    }
    const { frontmatter } = post

    return createPageMetadata({
        title: frontmatter.title,
        description: frontmatter.description,
        path: `/projects/${slug}`,
        image: frontmatter.image,
        type: "article",
        publishedTime: frontmatter.date,
        tags: frontmatter.tags,
    })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params
    const post = await getPostBySlug(slug, "projects")

    if (!post) {
        notFound()
    }
    const { frontmatter } = post
    const rawMarkdown = getRawMdxMarkdown("projects", slug)
    const languages = extractProgrammingLanguages(frontmatter.tags)

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: frontmatter.title,
        description: frontmatter.description,
        datePublished: frontmatter.date,
        url: `${SITE_URL}/projects/${slug}`,
        codeRepository: frontmatter.repoUrl || "https://github.com/azhag-aie",
        ...(languages.length > 0 ? { programmingLanguage: languages } : {}),
        keywords: frontmatter.tags?.join(", "),
        image: resolveAbsoluteImageUrl(frontmatter.image),
        author: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: AUTHOR_NAME,
            url: SITE_URL,
        },
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <JsonLd data={jsonLd} />
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
                {/* Left: Sticky Mockup (Cinematic) */}
                <div className="relative hidden lg:flex flex-col justify-center items-center h-screen sticky top-0 bg-muted/20 border-r border-border p-10 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50" />

                    {/* Mockup Container */}
                    <div className="relative z-10 w-full max-w-lg aspect-video rounded-xl shadow-2xl border border-border overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-700">
                        {frontmatter.image ? (
                            <Image
                                src={frontmatter.image}
                                alt={frontmatter.title}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
                                <ImageIcon className="w-12 h-12 text-muted-foreground" />
                            </div>
                        )}
                    </div>

                    <div className="absolute bottom-10 left-10 z-10 flex items-center gap-3">
                        {frontmatter.demoUrl && (
                            <Button asChild variant="outline" className="gap-2 bg-card/95 border-border hover:bg-accent/10 text-foreground">
                                <a href={frontmatter.demoUrl} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="w-4 h-4" />
                                    Live Demo
                                </a>
                            </Button>
                        )}
                        {frontmatter.repoUrl && (
                            <Button asChild variant="outline" className="gap-2 bg-card/95 border-border hover:bg-accent/10 text-foreground">
                                <a href={frontmatter.repoUrl} target="_blank" rel="noopener noreferrer">
                                    <BrandIcon icon="mdi:github" className="w-4 h-4" />
                                    Source
                                </a>
                            </Button>
                        )}
                    </div>
                </div>

                {/* Right: Scrollable Content */}
                <div className="relative flex flex-col p-6 lg:p-12 xl:p-16 overflow-y-auto">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <Link href="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Projects
                        </Link>
                        {rawMarkdown && <CopyMarkdownButton markdown={rawMarkdown} />}
                    </div>

                    <BentoHeader
                        title={frontmatter.title}
                        description={frontmatter.description}
                        tags={frontmatter.tags}
                    />

                    {/* Mobile preview & links (visible below lg) */}
                    {(frontmatter.image || frontmatter.demoUrl || frontmatter.repoUrl) && (
                        <div className="lg:hidden mb-8 space-y-4">
                            {frontmatter.image && (
                                <div className="relative w-full aspect-video rounded-xl border border-border overflow-hidden shadow-lg">
                                    <Image
                                        src={frontmatter.image}
                                        alt={frontmatter.title}
                                        fill
                                        priority
                                        fetchPriority="high"
                                        sizes="100vw"
                                        className="object-cover"
                                    />
                                </div>
                            )}
                            {(frontmatter.demoUrl || frontmatter.repoUrl) && (
                                <div className="flex flex-wrap gap-3">
                                    {frontmatter.demoUrl && (
                                        <Button asChild variant="outline" size="sm" className="gap-2">
                                            <a href={frontmatter.demoUrl} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4" />
                                                Live Demo
                                            </a>
                                        </Button>
                                    )}
                                    {frontmatter.repoUrl && (
                                        <Button asChild variant="outline" size="sm" className="gap-2">
                                            <a href={frontmatter.repoUrl} target="_blank" rel="noopener noreferrer">
                                                <BrandIcon icon="mdi:github" className="w-4 h-4" />
                                                Source
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="prose dark:prose-invert max-w-none prose-lg prose-headings:font-heading prose-headings:tracking-tighter prose-p:leading-loose">
                        <CustomMDX mdxKey={`projects/${slug}`} />
                    </div>
                </div>
            </div>
        </div>
    )
}
