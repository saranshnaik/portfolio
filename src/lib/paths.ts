// Prefix site-relative paths ("/file.pdf") with the GitHub Pages basePath (/portfolio).
// next/link and next/image do this automatically; plain <a href> to files in public/ does not.
// Server components only: PAGES_BASE_PATH is read at build time.
export function withBasePath(url: string): string {
  return url.startsWith('/') ? `${process.env.PAGES_BASE_PATH ?? ''}${url}` : url;
}

// Props for a resume link: a local PDF downloads, an external URL (e.g. a future resume site) opens in a new tab.
export function resumeLinkProps(url: string) {
  return url.startsWith('/')
    ? { href: withBasePath(url), download: url.split('/').pop() }
    : { href: url, target: '_blank', rel: 'noopener noreferrer' };
}
