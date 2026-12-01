import { describe, test } from 'vitest';

import { EleventyTest } from './_eleventy-test-instance.js';

describe('Can autoescape in templates', { concurrent: true }, async () => {
	const matrix = [
		['Without includes', 'without-includes'],
		['With includes (requires option merging)', 'with-includes'],
	];

	const testInstance = new EleventyTest('./tests/stubs-vento-options/autoescape/', {
		pluginOptions: {
			ventoOptions: {
				autoescape: true,
			},
		},
	});
	await testInstance.rebuild();

	test.for(matrix)('%s', async ([_label, slug], { expect }) => {
		const result = testInstance.getBuildResultForUrl(`/${slug}/`);
		await expect(result?.content).toMatchFileSnapshot(
			`./__snapshots__/options-autoescape-${slug}.html.snap`
		);
	});
});

test('Can disable autoDataVarname', { concurrent: true }, async ({ expect }) => {
	const testInstance = new EleventyTest('./tests/stubs-vento-options/no-auto-datavarname/', {
		pluginOptions: { ventoOptions: { autoDataVarname: false } },
	});
	await testInstance.rebuild();

	const result = testInstance.getBuildResultForUrl(`/`);
	expect(result?.content).toBe('Hello World!');
});

test('Can change dataVarname', { concurrent: true }, async ({ expect }) => {
	const testInstance = new EleventyTest('./tests/stubs-vento-options/change-datavarname/', {
		pluginOptions: {
			ventoOptions: { dataVarname: 'global', autoDataVarname: false },
		},
	});
	await testInstance.rebuild();

	const result = testInstance.getBuildResultForUrl(`/`);
	expect(result?.content).toBe('Hello World!');
});

test('Should fail in strict mode', { concurrent: true }, async ({ expect }) => {
	const testInstance = new EleventyTest('./tests/stubs-vento-options/strict/', {
		pluginOptions: { ventoOptions: { strict: true } },
	});

	const build = testInstance.rebuild();

	await expect(build).rejects.toThrow();
});
