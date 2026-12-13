import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { projects } from '@/.velite'
import { Post, VeliteProject } from '@/lib/types'

export type { Project } from '@/.velite'

const projectsBySlug = new Map<string, VeliteProject>()
const postSlugs: string[] = []

for (const project of projects) {
    projectsBySlug.set(project.slugAsParams, project)
    postSlugs.push(project.slugAsParams)
}

const sortedProjects: VeliteProject[] = projects
    .map((project) => ({
        project,
        ts: new Date(project.date).getTime(),
    }))
    .sort((a, b) => b.ts - a.ts)
    .map((entry) => entry.project)

const rawMarkdownCache = new Map<string, string>()

export function getPostSlugs(type: 'projects' = 'projects'): string[] {
    if (type === 'projects') return postSlugs
    return []
}

export async function getPostBySlug(
    slug: string,
    type: 'projects' = 'projects'
): Promise<Post | null> {
    if (type !== 'projects') return null
    const project = projectsBySlug.get(slug)
    if (!project) return null
    return {
        slug: project.slugAsParams,
        frontmatter: {
            title: project.title,
            description: project.description,
            date: project.date,
            tags: project.tags || [],
            image: project.image,
            demoUrl: project.demo,
            repoUrl: project.repo,
            published: true,
        },
        content: project.body,
        readingTime: project.readingTime,
    }
}

export async function getAllProjects(): Promise<VeliteProject[]> {
    return sortedProjects
}

/**
 * Reads raw Markdown source for Copy-as-Markdown / LLM context at build time.
 */
export function getRawMdxMarkdown(
    type: 'projects',
    slug: string
): string {
    const cacheKey = `${type}:${slug}`
    const cached = rawMarkdownCache.get(cacheKey)
    if (cached !== undefined) return cached

    const filePath = path.join(process.cwd(), 'content', type, `${slug}.mdx`)
    if (!fs.existsSync(filePath)) {
        rawMarkdownCache.set(cacheKey, '')
        return ''
    }

    const raw = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(raw)
    const lines: string[] = [`# ${data.title || slug}`]

    if (data.description) lines.push('', `> ${data.description}`)

    const meta: string[] = []
    if (data.date) meta.push(`- **Date:** ${data.date}`)
    if (Array.isArray(data.tags) && data.tags.length > 0) {
        meta.push(`- **Tags:** ${data.tags.join(', ')}`)
    }
    const demo = data.demo || data.demoUrl
    const repo = data.repo || data.repoUrl
    if (demo) meta.push(`- **Demo:** ${demo}`)
    if (repo) meta.push(`- **Repository:** ${repo}`)

    if (meta.length > 0) {
        lines.push('', ...meta)
    }

    lines.push('', content.trim())
    const result = lines.join('\n')
    rawMarkdownCache.set(cacheKey, result)
    return result
}
