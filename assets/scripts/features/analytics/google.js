import * as params from '@params';

// Loaded from the site bundle rather than the theme's inline snippet, which the
// Content-Security-Policy blocks. Hugo lowercases config keys, hence `respectdonottrack`.
const { id, respectdonottrack: respectDoNotTrack } = params.analytics.google;
const doNotTrack = respectDoNotTrack && ['1', 'yes'].includes(navigator.doNotTrack);

if (id && !doNotTrack) {
  window.dataLayer = window.dataLayer || [];
  // gtag.js only processes `arguments` objects, so this can't take rest parameters.
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}
