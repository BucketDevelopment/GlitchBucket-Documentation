import { PAGES } from '../../data/markdown'

export const getStaticPaths = () => PAGES.map(({ slug, raw }) => ({ params: { slug }, props: { raw } }))

export const GET = ({ props }: { props: { raw: string } }) =>
    new Response(props.raw, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
