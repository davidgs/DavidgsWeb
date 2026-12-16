import posthog from 'posthog-js'
import * as params from '@params'

// Hugo lowercases config keys, hence `apikey` rather than `apiKey`.
const { apikey, host, uihost, options } = params.analytics.posthog

// CI swaps in the real key; skip local builds, which still have the placeholder.
if (apikey && !apikey.startsWith('__')) {
  posthog.init(apikey, {
    api_host: `https://${host}`,
    ui_host: uihost ? `https://${uihost}` : undefined,
    person_profiles: 'identified_only',
    ...options
  })
}
