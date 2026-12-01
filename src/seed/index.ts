import type { PlacementAttempt } from '../content/types';
import { WARMUP_ATTEMPT } from './warmup-2026-12-01';

/**
 * Personal seed data loaded once into a fresh install. Kept apart from content so the app can be
 * opened to other learners by emptying this list.
 */
export const SEED_ATTEMPTS: PlacementAttempt[] = [WARMUP_ATTEMPT];
