/* pictures and fonts keep their name when they change, so they are checked again after a week */
const keep = [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }];

export default {
  poweredByHeader: false,
  headers: async () => [{ source: '/assets/work/:path*', headers: keep }, { source: '/assets/fonts/:path*', headers: keep }, { source: '/assets/:file(.*\\.webp)', headers: keep }],
  /* addresses from before the move to Next.js */
  redirects: async () => [
    { source: '/index.html', destination: '/', permanent: true },
    { source: '/:page(work|approach|about|contact).html', destination: '/:page', permanent: true },
    { source: '/work/:slug([\\w-]+).html', destination: '/work/:slug', permanent: true },
  ],
};
