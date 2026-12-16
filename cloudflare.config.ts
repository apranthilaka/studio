import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'studio',
		compatibilityDate: '2026-12-08'
	}
});
