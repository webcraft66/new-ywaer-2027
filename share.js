const GREETING = [
  '✨ Happy New Year 2027! ✨',
  'May your year sparkle with happiness, love, laughter and endless magical moments! 🎆💖',
];

/** The public address of this site, or '' when it only exists on your machine. */
function siteUrl() {
  if (import.meta.env.VITE_SITE_URL) return import.meta.env.VITE_SITE_URL;
  const { protocol, hostname, origin, pathname } = window.location;
  const isPrivate = !protocol.startsWith('http') || /^(localhost|127\.|10\.|192\.168\.|\[::1\])/.test(hostname);
  return isPrivate ? '' : origin + pathname;
}

export function shareUrl() {
  const url = siteUrl();
  const lines = url ? [...GREETING, '', 'Open your magical surprise 🎁', url] : GREETING;
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
