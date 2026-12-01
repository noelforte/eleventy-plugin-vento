// Utility types to fill in gaps in Eleventy

import type { MaybePromise } from './utilities.js';

interface EleventyContext {
	page: Record<string, unknown>;
	eleventy: Record<string, string>;
}

export type EleventyDataCascade = EleventyContext & Record<string, unknown>;

export type EleventyFunction<Context = EleventyContext> = (
	this: Context,
	...args: unknown[]
) => MaybePromise<undefined | string>;

export type EleventyFunctionMap = Record<string, EleventyFunction>;

export type EleventyRenderFunction = (data: EleventyDataCascade) => MaybePromise<string>;
