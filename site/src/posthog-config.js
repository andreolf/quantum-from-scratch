// PostHog project settings. The key is a public "write-only" project key: it
// is meant to sit in website code and can only send events, not read data.
// Leave the key empty to keep PostHog switched off.
export const POSTHOG_KEY = 'phc_v47LZ2iCbV2AnYgDmQf8Qpd4K7LRNtqcQeLfQwH7yjrq';
export const POSTHOG_HOST = 'https://eu.i.posthog.com';   // EU cloud
export const POSTHOG_UI = 'https://eu.posthog.com';
// Only the real site sends data; previews, local builds and forks stay silent.
export const POSTHOG_SITES = ['quantumfromscratch.com', 'www.quantumfromscratch.com'];
