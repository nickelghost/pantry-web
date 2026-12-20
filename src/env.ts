import { defineEnvVars } from '@sveltejs/kit/env';

// Values are inlined into the static bundle at build time.
export const variables = defineEnvVars({
	API_URL: { public: true, static: true, description: 'Base URL of the Pantry API' },
	FIREBASE_API_KEY: { public: true, static: true },
	FIREBASE_PROJECT_ID: { public: true, static: true },
	FIREBASE_AUTH_DOMAIN: { public: true, static: true }
});
