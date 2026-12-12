import { describe, expect, it } from 'vitest';
import { searchPelagos } from './search';

describe('PELAGOS local search', () => {
  it('returns department records for a direct term', () => {
    const results = searchPelagos('hydrography');
    expect(results[0]?.id).toBe('D03');
    expect(results[0]?.href).toBe('/departments/D03');
  });

  it('returns an empty set for an unknown signal', () => {
    expect(searchPelagos('unmapped-constellation')).toEqual([]);
  });
});
