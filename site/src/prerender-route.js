// Static pages (written by scripts/seo/prerender.mjs) live at real paths such
// as /learn/p03-l05/. The app itself routes by hash, so on such a path it
// needs to know which route the path stands for.
//
// routeFromPath('/learn/p03-l05/', '/') -> '/learn/p03-l05'
// routeFromPath('/quantum-from-scratch/course/', '/quantum-from-scratch/') -> '/course'
// Returns null for the home page, for index.html and for anything outside the base.
export function routeFromPath(pathname, base) {
  if (typeof pathname !== 'string' || typeof base !== 'string' || !base.startsWith('/')) return null;
  const root = base.endsWith('/') ? base : base + '/';
  if (!pathname.startsWith(root)) return null;
  const rest = pathname.slice(root.length).replace(/(^|\/)index\.html$/, '').replace(/^\/+|\/+$/g, '');
  return rest ? '/' + rest : null;
}
