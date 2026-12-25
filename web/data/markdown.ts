const files = import.meta.glob<string>('../content/docs/docs/**/*.{md,mdx}', { query: '?raw', import: 'default', eager: true })

const field = (raw: string, name: string) =>
    raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1].match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^(["'])(.*)\1$/, '$2') ?? ''

export const PAGES = Object.entries(files)
    .map(([path, raw]) => ({
        slug: path.replace('../content/docs/docs/', '').replace(/\.mdx?$/, '').replace(/\/index$/, ''),
        title: field(raw, 'title'),
        description: field(raw, 'description'),
        raw,
    }))
    .sort((a, b) => (a.slug < b.slug ? -1 : 1))
