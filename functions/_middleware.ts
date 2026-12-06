interface Context {
  request: Request;
  next: () => Promise<Response>;
}

// Pages _redirects only matches paths. Host migration belongs here so a
// request to agiiga.com itself never loops back through the old notes host.
export const onRequest = ({ request, next }: Context): Response | Promise<Response> => {
  const url = new URL(request.url);
  let redirect = false;
  if (url.hostname === 'notes.agiiga.com' || url.hostname === 'www.agiiga.com') {
    if (url.hostname === 'notes.agiiga.com' && url.pathname === '/') {
      url.pathname = '/notes';
    }
    url.hostname = 'agiiga.com';
    url.protocol = 'https:';
    url.port = '';
    redirect = true;
  }
  // Pages Functions bypass _redirects, so legacy paths must be handled in
  // the same middleware as host redirects, including on preview domains.
  const legacy = /^\/(?:App|app)\/beforescroll(?:\/(.*))?$/.exec(url.pathname);
  if (legacy) {
    url.pathname = `/app/beforeshorts/${legacy[1] ?? ''}`;
    redirect = true;
  }
  if (redirect) return Response.redirect(url.href, 301);
  return next();
};
