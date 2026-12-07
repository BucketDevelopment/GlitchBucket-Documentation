import { SERVERS } from '../../data/landing.mjs';

export const GET = () =>
    new Response(JSON.stringify(SERVERS.map(({ id, invite, channel }) => ({ id, invite, channel: channel ?? null }))), {
        headers: { 'Content-Type': 'application/json' },
    });
