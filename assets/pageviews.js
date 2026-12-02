// Minimal PostHog Capture API integration for the public site only.
(() => {
  if (!['https://ktt.dev', 'https://dmitrylakhvich.com'].includes(location.origin) ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;

  const page = {
    '/': '/', '/index.html': '/', '/short.html': '/short.html', '/resume.html': '/resume.html',
    '/contact.html': '/contact.html',
  }[location.pathname];
  if (!page) return;

  // Anonymous per tab, not a persistent or cross-domain visitor identifier.
  let id = crypto.randomUUID();
  try {
    id = sessionStorage.getItem('ktt-pageview-id') || id;
    sessionStorage.setItem('ktt-pageview-id', id);
  } catch { /* Storage may be disabled. Counting a pageview still works. */ }

  fetch('https://us.i.posthog.com/i/v0/e/', {
    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: 'phc_vYPbg2x5cNm32HuLcwxGRQijt4MDiABoXmtvUP5fzZ5g',
      event: '$pageview',
      properties: {
        distinct_id: id, $process_person_profile: false,
        $current_url: location.origin + page, $host: location.host, $pathname: page,
        $title: document.title,
      },
    }),
  }).catch(() => {}); // Analytics is optional; never interrupt the page.
})();
