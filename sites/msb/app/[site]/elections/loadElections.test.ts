import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@msb/cms-sdk', () => ({
  getElection: vi.fn(),
  getElectionsPage: vi.fn(),
  listElections: vi.fn(),
}));

import { getElection, listElections } from '@msb/cms-sdk';
import { loadCurrentElection } from './loadElections';

afterEach(() => {
  vi.mocked(getElection).mockReset();
  vi.mocked(listElections).mockReset();
});

describe('loadCurrentElection', () => {
  it('loads the latest election by slug', async () => {
    vi.mocked(listElections).mockResolvedValue({
      data: [{ slug: 'general-2026' }],
    } as never);
    vi.mocked(getElection).mockResolvedValue({ data: { id: '1' } } as never);

    await expect(loadCurrentElection()).resolves.toEqual({
      data: { id: '1' },
    });

    expect(listElections).toHaveBeenCalledWith(
      expect.objectContaining({ sort: '-electionDate', perPage: 1 }),
    );
    expect(getElection).toHaveBeenCalledWith(
      'general-2026',
      expect.objectContaining({ include: expect.any(Array) }),
    );
  });

  it('returns null when there are no elections', async () => {
    vi.mocked(listElections).mockResolvedValue({ data: [] } as never);

    await expect(loadCurrentElection()).resolves.toBeNull();
    expect(getElection).not.toHaveBeenCalled();
  });
});
