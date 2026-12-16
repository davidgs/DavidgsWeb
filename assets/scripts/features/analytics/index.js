import * as params from '@params';

console.log("params: ", params);

if (params.analytics) {
  console.log('Analytics: Analytics enabled');
  // Production only, so local previews don't count as visits.
  if (params.analytics.google && process.env.NODE_ENV === 'production') {
    console.log('Analytics: Google enabled');
    import('./google');
  }
  if (params.analytics.statcounter) {
    console.log('Analytics: Statcounter enabled');
    import('./statcounter');
  }
  if (params.analytics.posthog) {
    console.log('Analytics: Posthog enabled');
    import('./posthog');
  }
}
