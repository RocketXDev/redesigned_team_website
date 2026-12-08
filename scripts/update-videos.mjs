#!/usr/bin/env node
// Finds new YouTube videos of the team's programs and adds them to src/data/videos.json.
//
//   YOUTUBE_API_KEY=... node scripts/update-videos.mjs            # add new videos
//   YOUTUBE_API_KEY=... node scripts/update-videos.mjs --dry-run  # show what would be added
//
// How it works:
//   1. Searches YouTube for "Neset Markelov" uploads from the last 45 days.
//   2. Keeps only public, embeddable videos whose title names both skaters and says which
//      program it is (Rhythm Dance / RD or Free Dance / FD).
//   3. Matches the title to a competition in competitions.json (so a video only appears once
//      the competition itself is on the site) and files it under that competition's season.
//   4. Skips anything already on the site, anything listed in `hidden`, and a second upload of
//      a program that already has a video.
// Needs a YouTube Data API v3 key in YOUTUBE_API_KEY (free; a daily run uses ~101 of the
// 10,000 daily quota units). Without a key it does nothing. Requires Node 18+.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VIDEOS_FILE = path.join(ROOT, 'src/data/videos.json');
const COMPETITIONS_FILE = path.join(ROOT, 'src/data/competitions.json');
const DRY_RUN = process.argv.includes('--dry-run');
const KEY = process.env.YOUTUBE_API_KEY;
const LOOKBACK_DAYS = 45;

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

async function api(endpoint, params) {
    const url = `https://www.googleapis.com/youtube/v3/${endpoint}?${new URLSearchParams({ ...params, key: KEY })}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`YouTube ${endpoint}: ${res.status} ${await res.text()}`);
    return res.json();
}

// "2026 Challenger Series Golden Spin of Zagreb" -> "Golden Spin of Zagreb" (the style used on the Videos page)
function shortEventName(event) {
    return event
        .replace(/^\d{4}\s+/, '')
        .replace(/\s*\((Grand Prix|Junior)\)\s*$/i, '')
        .replace(/^Challenger Series\s+/i, '')
        .replace(/U\.S\. Figure Skating Championships/i, 'U.S. Championships')
        .trim();
}

const STOP = new Set(['of', 'the', 'de', 'in', 'and', 'international', 'trophy', 'cup', 'isu']);
const ALIASES = { 'u s championships': ['us nationals', 'us championships', 'nationals'] };

// How well a video title matches a competition name: share of the name's words found in the title.
function matchScore(title, eventName) {
    const t = ` ${norm(title)} `;
    const n = norm(eventName);
    for (const alias of ALIASES[n] || []) if (t.includes(` ${alias} `)) return 1;
    const words = n.split(' ').filter((w) => w && !STOP.has(w));
    if (!words.length) return 0;
    return words.filter((w) => t.includes(` ${w} `)).length / words.length;
}

function segmentOf(title) {
    const t = ` ${norm(title)} `;
    if (/ (rhythm dance|rhythm|rd) /.test(t)) return 'Rhythm Dance';
    if (/ (free dance|free|fd) /.test(t)) return 'Free Dance';
    return null;
}

// ISO 8601 duration ("PT6M12S") -> seconds
function seconds(iso) {
    const m = (iso || '').match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0;
}

async function main() {
    if (!KEY) {
        console.log('YOUTUBE_API_KEY is not set; skipping the video check.');
        return;
    }
    const videos = JSON.parse(await readFile(VIDEOS_FILE, 'utf8'));
    const competitions = JSON.parse(await readFile(COMPETITIONS_FILE, 'utf8'));
    videos.hidden ||= [];

    const known = new Set([...videos.hidden, ...videos.seasons.flatMap((s) => s.items.map((v) => v.id))]);
    const covered = new Set(videos.seasons.flatMap((s) => s.items.map((v) => `${s.season}|${norm(v.title)}|${v.segment}`)));

    // Competitions from the two most recent seasons are candidates.
    const events = competitions.seasons
        .slice()
        .sort((a, b) => b.season.localeCompare(a.season))
        .slice(0, 2)
        .flatMap((s) => s.results.map((r) => ({ season: s.season, name: shortEventName(r.event), year: (r.event.match(/\b(20\d{2})\b/) || [])[1] })));

    const after = new Date(Date.now() - LOOKBACK_DAYS * 864e5).toISOString();
    const search = await api('search', { part: 'snippet', q: 'Neset Markelov', type: 'video', order: 'date', maxResults: '50', publishedAfter: after });
    const ids = search.items.map((i) => i.id.videoId).filter((id) => id && !known.has(id));
    if (!ids.length) {
        console.log('No new videos.');
        return;
    }

    const details = await api('videos', { part: 'snippet,status,contentDetails', id: ids.join(',') });
    const added = [];
    for (const v of details.items) {
        const title = decode(v.snippet.title);
        const why = (msg) => console.log(`· skip ${v.id} "${title}": ${msg}`);
        const t = norm(title);
        if (!t.includes('neset') || !t.includes('markelov')) { why('title does not name both skaters'); continue; }
        if (v.status.privacyStatus !== 'public' || !v.status.embeddable) { why('not public/embeddable'); continue; }
        const len = seconds(v.contentDetails.duration);
        if (len < 120 || len > 20 * 60) { why(`length ${len}s is not a single program`); continue; }
        const segment = segmentOf(title);
        if (!segment) { why('cannot tell if it is the rhythm or free dance'); continue; }

        const titleYears = title.match(/\b20\d{2}\b/g) || [];
        const best = events
            .filter((e) => !titleYears.length || titleYears.includes(e.year))
            .map((e) => ({ ...e, score: matchScore(title, e.name) }))
            .sort((a, b) => b.score - a.score)[0];
        if (!best || best.score < 0.6) { why('no matching competition on the site yet'); continue; }

        const coverKey = `${best.season}|${norm(best.name)}|${segment}`;
        if (covered.has(coverKey)) { why(`already have a ${segment} video for ${best.name}`); continue; }
        covered.add(coverKey);

        const blocked = v.contentDetails.regionRestriction?.blocked || [];
        const allowed = v.contentDetails.regionRestriction?.allowed;
        const geo = blocked.includes('US') || (allowed && !allowed.includes('US'));
        const item = { id: v.id, title: best.name, segment, source: v.snippet.channelTitle, ...(geo ? { geo: true } : {}) };

        let season = videos.seasons.find((s) => s.season === best.season);
        if (!season) {
            season = { season: best.season, items: [] };
            videos.seasons.push(season);
            videos.seasons.sort((a, b) => b.season.localeCompare(a.season));
        }
        season.items.unshift(item);
        added.push(`${best.season} · ${item.title} · ${segment} (${item.source}) https://youtu.be/${v.id}`);
    }

    if (!added.length) {
        console.log('No new videos.');
        return;
    }
    console.log((DRY_RUN ? 'Would add:\n' : 'Added:\n') + added.map((a) => '  ' + a).join('\n'));
    if (process.env.GITHUB_STEP_SUMMARY) {
        await writeFile(process.env.GITHUB_STEP_SUMMARY, '### Videos added\n\n' + added.map((a) => '- ' + a).join('\n') + '\n', { flag: 'a' });
    }
    if (!DRY_RUN) await writeFile(VIDEOS_FILE, JSON.stringify(videos, null, 2) + '\n');
}

main().catch((err) => {
    console.error(err.message || err);
    process.exit(1);
});
