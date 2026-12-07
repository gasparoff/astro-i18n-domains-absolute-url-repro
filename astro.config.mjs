import node from '@astrojs/node';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://example.de',
	output: 'server',
	adapter: node({ mode: 'standalone' }),
	i18n: {
		defaultLocale: 'de',
		locales: ['de', 'en'],
		domains: {
			de: 'https://example.de',
			en: 'https://example.com',
		},
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
