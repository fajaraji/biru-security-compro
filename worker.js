export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const key = decodeURIComponent(url.pathname).slice(1);
    const isImage = /^(images\/.*\.(?:png|jpe?g)|assets\/.*\.jpe?g)$/i.test(key);
    if (isImage && (request.method === 'GET' || request.method === 'HEAD') && env.MEDIA) {
      const object = request.method === 'HEAD' ? await env.MEDIA.head(key) : await env.MEDIA.get(key);
      if (object) {
        const headers = new Headers();
        object.writeHttpMetadata(headers);
        headers.set('etag', object.httpEtag);
        headers.set('content-length', String(object.size));
        headers.set('cache-control', 'public, max-age=3600');
        headers.set('x-asset-source', 'r2');
        return new Response(request.method === 'HEAD' ? null : object.body, { headers });
      }
    }
    return env.ASSETS.fetch(request);
  },
};

