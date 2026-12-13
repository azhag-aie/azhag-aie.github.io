import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';
import matter from 'gray-matter';
import ts from 'typescript';

const requireFromRoot = createRequire(import.meta.url);
const ROOT = process.cwd();
const SITE_URL = 'https://azhagu-swe.github.io';

/**
 * Loads exported constants from lib/data.ts without duplicating copy.
 */
async function loadSiteData() {
    const dataPath = path.join(ROOT, 'lib/data.ts');
    const source = await fsp.readFile(dataPath, 'utf8');
    const transpiled = ts.transpileModule(source, {
        compilerOptions: {
            module: ts.ModuleKind.CommonJS,
            target: ts.ScriptTarget.ES2020,
            esModuleInterop: true,
        },
    });

    const moduleObj = { exports: {} };
    const sandbox = {
        module: moduleObj,
        exports: moduleObj.exports,
        require: (id) => {
            if (id === './types') return {};
            return requireFromRoot(id);
        },
    };
    vm.runInNewContext(transpiled.outputText, sandbox, { filename: dataPath });
    return moduleObj.exports;
}

/**
 * Reads content collection from Velite output if present, falling back to raw MDX frontmatter.
 */
async function loadCollection(collectionName, folderName) {
    const veliteJson = path.join(ROOT, '.velite', `${collectionName}.json`);
    if (fs.existsSync(veliteJson)) {
        const items = JSON.parse(await fsp.readFile(veliteJson, 'utf8'));
        return items
            .filter((item) => item.published !== false)
            .map((item) => ({
                slug: item.slugAsParams || item.slug.split('/').slice(1).join('/'),
                title: item.title,
                description: item.description || '',
                date: item.date,
                ts: new Date(item.date).getTime(),
                tags: item.tags || [],
                demo: item.demo,
                repo: item.repo,
            }))
            .sort((a, b) => b.ts - a.ts);
    }

    const dir = path.join(ROOT, 'content', folderName);
    if (!fs.existsSync(dir)) return [];

    const mdxFiles = (await fsp.readdir(dir)).filter((file) => file.endsWith('.mdx'));
    const parsed = await Promise.all(
        mdxFiles.map(async (file) => {
            const raw = await fsp.readFile(path.join(dir, file), 'utf8');
            const { data } = matter(raw);
            return {
                slug: file.replace(/\.mdx$/, ''),
                title: data.title || file,
                description: data.description || '',
                date: data.date || '',
                ts: new Date(data.date || '').getTime(),
                tags: Array.isArray(data.tags) ? data.tags : [],
                demo: data.demo || data.demoUrl,
                repo: data.repo || data.repoUrl,
                published: data.published !== false,
            };
        })
    );

    return parsed.filter((item) => item.published).sort((a, b) => b.ts - a.ts);
}

const STRIP_TAGS_RE = /<[^>]+>/g;
function stripTags(text) {
    return String(text || '').replace(STRIP_TAGS_RE, '');
}

async function readRawMdxBody(folderName, slug) {
    const filePath = path.join(ROOT, 'content', folderName, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return '';
    const raw = await fsp.readFile(filePath, 'utf8');
    const { content } = matter(raw);
    return content.trim();
}

async function generateLlmsTxt() {
    const resumePath = path.join(ROOT, 'content/resume.json');
    const [data, projects, resumeRaw] = await Promise.all([
        loadSiteData(),
        loadCollection('projects', 'projects'),
        fs.existsSync(resumePath) ? fsp.readFile(resumePath, 'utf8') : Promise.resolve(null),
    ]);

    const resume = resumeRaw ? JSON.parse(resumeRaw) : null;

    const hero = data.HERO_DATA || {};
    const skills = data.SKILLS_DATA || [];
    const experience = data.EXPERIENCE_DATA?.roles || [];
    const socialLinks = data.SOCIAL_LINKS || [];
    const certifications = typeof data.CERTIFICATIONS_DATA === 'function' ? data.CERTIFICATIONS_DATA('') : [];
    const achievements = typeof data.ACHIEVEMENTS_DATA === 'function' ? data.ACHIEVEMENTS_DATA('') : [];

    const lines = [];
    lines.push(`# ${hero.name || 'Alagappan P'} — ${hero.title || 'Java Full Stack Developer'}`);
    lines.push('');
    lines.push(`> ${hero.description || ''}`);
    lines.push('');
    lines.push(`- Canonical URL: ${SITE_URL}`);
    lines.push(`- Full Context: ${SITE_URL}/llms-full.txt`);
    lines.push(`- Interactive Resume: ${SITE_URL}/resume`);
    lines.push(`- JSON Resume: ${SITE_URL}/resume.json`);
    lines.push(`- Availability: ${hero.availability?.status || 'Available'} (${hero.availability?.period || ''})`);
    if (resume?.personalInfo?.location) {
        lines.push(`- Location: ${resume.personalInfo.location}`);
    }
    lines.push(`- RSS Feed: ${SITE_URL}/rss.xml`);
    lines.push(`- Sitemap: ${SITE_URL}/sitemap.xml`);
    lines.push('');

    lines.push('## Core Pages');
    lines.push(`- [Home](${SITE_URL}/): Overview, performance metrics, recent work, and GitHub activity.`);
    lines.push(`- [About](${SITE_URL}/about): Experience timeline, technical skills, open-source stats, certifications.`);
    lines.push(`- [Projects](${SITE_URL}/projects): Engineering case studies and architecture deep-dives.`);
    lines.push(`- [Resume](${SITE_URL}/resume): Interactive, print-ready and Markdown-copyable technical resume.`);
    lines.push(`- [Guestbook](${SITE_URL}/guestbook): Community notes and feedback powered by GitHub Discussions.`);
    lines.push(`- [Contact](${SITE_URL}/contact): Full-Stack and AI Engineer role inquiries.`);
    lines.push('');

    lines.push('## Engineering Case Studies (Projects)');
    for (const p of projects) {
        const tagText = p.tags.length ? ` [${p.tags.join(', ')}]` : '';
        lines.push(`- [${p.title}](${SITE_URL}/projects/${p.slug}): ${p.description}${tagText}`);
    }
    lines.push('');

    lines.push('## Experience');
    for (const role of experience) {
        lines.push(`### ${role.title} @ ${role.company} (${role.duration} | ${role.location})`);
        for (const resp of role.responsibilities || []) {
            lines.push(`- ${stripTags(resp)}`);
        }
        if (role.techStack?.length) {
            lines.push(`- Stack: ${role.techStack.join(', ')}`);
        }
        lines.push('');
    }

    lines.push('## Technical Skills');
    for (const cat of skills) {
        lines.push(`- **${cat.title}:** ${cat.skills}`);
    }
    lines.push('');

    if (resume?.education?.length) {
        lines.push('## Education');
        for (const edu of resume.education) {
            lines.push(`- **${edu.degree}** — ${edu.institution} (${edu.duration}, ${edu.percentage})`);
        }
        lines.push('');
    }

    if (achievements.length > 0 || certifications.length > 0) {
        lines.push('## Achievements & Certifications');
        for (const ach of achievements) {
            lines.push(`- ${ach.description}`);
        }
        for (const cert of certifications) {
            lines.push(`- ${cert.description}`);
        }
        lines.push('');
    }

    lines.push('## Profiles & Contact');
    for (const link of socialLinks) {
        lines.push(`- ${link.platform}: ${link.link}`);
    }
    lines.push('');

    const rawBodies = await Promise.all(
        projects.map((p) => readRawMdxBody('projects', p.slug))
    );

    const fullLines = [...lines, '---', '', '# Full Content Archive', ''];
    for (let i = 0; i < projects.length; i++) {
        const p = projects[i];
        const body = rawBodies[i];
        if (!body) continue;
        fullLines.push(`## Project: ${p.title}`);
        fullLines.push(`Source: ${SITE_URL}/projects/${p.slug}`);
        if (p.repo) fullLines.push(`Repository: ${p.repo}`);
        if (p.demo) fullLines.push(`Demo: ${p.demo}`);
        fullLines.push('', body, '');
    }

    const searchIndex = {
        projects: projects.map((p) => ({
            slug: p.slug,
            frontmatter: { title: p.title },
        })),
    };

    const outPath = path.join(ROOT, 'public/llms.txt');
    const fullOutPath = path.join(ROOT, 'public/llms-full.txt');
    const searchIndexPath = path.join(ROOT, 'public/search-index.json');

    await Promise.all([
        fsp.writeFile(outPath, lines.join('\n'), 'utf8'),
        fsp.writeFile(fullOutPath, fullLines.join('\n'), 'utf8'),
        fsp.writeFile(searchIndexPath, JSON.stringify(searchIndex), 'utf8'),
    ]);

    console.log(`llms.txt generated at public/llms.txt (${projects.length} projects)`);
    console.log(`llms-full.txt generated at public/llms-full.txt`);
    console.log(`search-index.json generated at public/search-index.json`);
}

generateLlmsTxt();
