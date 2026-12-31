const RETIRED_PATHS = new Set([
  '/amplifiers/two-pole-step-response',
  '/amplifiers/two-pole-step-response/',
]);

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.pathname === '/adc/pipeline-introduction' || url.pathname === '/adc/pipeline-introduction/') {
    const destination = new URL('/adc/pipeline-adc/' + url.search, url.origin);
    return Response.redirect(destination, 301);
  }

  if (url.pathname === '/doc/changelog' || url.pathname === '/doc/changelog/') {
    return Response.redirect('https://github.com/Arcadia-1/ADCToolbox/blob/main/CHANGELOG.md', 301);
  }

  if (url.pathname === '/doc' || url.pathname.startsWith('/doc/')) {
    return Response.redirect('https://github.com/Arcadia-1/ADCToolbox', 301);
  }

  if (RETIRED_PATHS.has(url.pathname)) {
    return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Lesson retired</title><body><h1>Lesson retired</h1><p>This lesson has been removed from Circuits &amp; Systems Classroom.</p><p><a href="/">Return to the classroom</a></p></body></html>', {
      status: 410,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-robots-tag': 'noindex',
      },
    });
  }

  return context.next();
}
