import type { APIContext } from 'astro'
import { PAGES } from '../data/markdown'

export const GET = ({ site }: APIContext) => {
    const lines = PAGES.map(({ slug, title, description }) => `- [${title}](${new URL(`/docs/${slug}.md`, site)})${description ? `: ${description}` : ''}`)
    return new Response(`# nemuri\n\n> Tài liệu của nemuri, bot Discord tiếng Việt.\n\n## Docs\n\n${lines.join('\n')}\n`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
}
