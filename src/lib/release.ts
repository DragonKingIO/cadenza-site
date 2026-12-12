import { REPO, REPO_API } from '../site';

export interface Release {
	tag: string;
	version: string;
	published: string;
	pageUrl: string;
	dmg?: { name: string; url: string; size: number };
	zip?: { name: string; url: string; size: number };
	checksumsUrl?: string;
}

// Last verified public build. A transient rate limit must not turn a release back into a pre-launch page.
export const featuredVersion = '1.3.9';
const tag = `v${featuredVersion}`;
const asset = (name: string, size: number) => ({ name, size, url: `${REPO}/releases/download/${tag}/${name}` });
const fallback: Release = {
	tag, version: featuredVersion, published: '2026-12-12', pageUrl: `${REPO}/releases/tag/${tag}`,
	dmg: asset(`Cadenza-${featuredVersion}-macos-universal.dmg`, 37817347),
	zip: asset(`Cadenza-${featuredVersion}-macos-universal.zip`, 32793429),
	checksumsUrl: `${REPO}/releases/download/${tag}/SHA256SUMS.txt`,
};

let current: Promise<Release> | undefined;
export function latestRelease() {
	return current ??= fetchRelease();
}

async function fetchRelease(): Promise<Release> {
	try {
		const response = await fetch(`${REPO_API}/releases/latest`, { signal: AbortSignal.timeout(8000), headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'cadenza-site-build' } });
		if (!response.ok) return fallback;
		const data = (await response.json()) as Record<string, any>;
		if (data.draft || data.prerelease || typeof data.tag_name !== 'string') return fallback;
		const pageUrl = String(data.html_url ?? '');
		if (!pageUrl.startsWith(`${REPO}/releases/tag/`)) return fallback;
		const assets = (Array.isArray(data.assets) ? data.assets : []).filter(
			(a) => typeof a?.browser_download_url === 'string' && a.browser_download_url.startsWith(`${REPO}/releases/download/${data.tag_name}/`),
		);
		const dmg = assets.find((a) => /macos.*\.dmg$/i.test(a?.name ?? ''));
		const zip = assets.find((a) => /macos.*\.zip$/i.test(a?.name ?? ''));
		if (!dmg && !zip) return fallback;
		const checksums = assets.find((a) => a?.name === 'SHA256SUMS.txt');
		return {
			tag: data.tag_name,
			version: data.tag_name.replace(/^v/i, ''),
			published: String(data.published_at ?? '').slice(0, 10),
			pageUrl,
			dmg: dmg ? { name: dmg.name, url: dmg.browser_download_url, size: Number(dmg.size) || 0 } : undefined,
			zip: zip ? { name: zip.name, url: zip.browser_download_url, size: Number(zip.size) || 0 } : undefined,
			checksumsUrl: checksums?.browser_download_url,
		};
	} catch {
		return fallback;
	}
}
