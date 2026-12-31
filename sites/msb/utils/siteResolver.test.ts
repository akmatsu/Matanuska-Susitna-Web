import { describe, expect, it } from 'vitest';
import type { SiteSummary } from '@msb/cms-sdk';
import { normalizeHost, resolveSite } from './siteResolver';

function site(
  key: string,
  host: string,
  baseUrl: string,
  pathPrefix: string | null = null,
): SiteSummary {
  return {
    key,
    name: key,
    host,
    pathPrefix,
    baseUrl,
    isPrimary: key === 'main',
  };
}

// The production CMS, which stage also reads.
const prod = [
  site('main', 'matsu.gov', 'https://matsu.gov'),
  site('parks', 'parks.matsu.gov', 'https://parks.matsu.gov'),
  site('planning', 'matsu.gov', 'https://matsu.gov/planning', 'planning'),
];

// A local CMS, whose base URLs point at localhost.
const local = [
  site('main', 'matsu.gov', 'http://localhost:3000'),
  site('parks', 'parks.matsu.gov', 'http://parks.localhost:3000'),
  site('planning', 'matsu.gov', 'http://localhost:3000/planning', 'planning'),
];

function keyFor(sites: SiteSummary[], host: string, path = '/') {
  return resolveSite(sites, host, path)?.site.key;
}

describe('normalizeHost', () => {
  it('drops the port and www, and lowercases', () => {
    expect(normalizeHost('WWW.Matsu.gov:443')).toBe('matsu.gov');
  });
});

describe('resolveSite', () => {
  it('matches production hosts', () => {
    expect(keyFor(prod, 'matsu.gov')).toBe('main');
    expect(keyFor(prod, 'www.matsu.gov')).toBe('main');
    expect(keyFor(prod, 'parks.matsu.gov')).toBe('parks');
  });

  it('matches stage hosts by subdomain', () => {
    expect(keyFor(prod, 'stage.matsu.gov')).toBe('main');
    expect(keyFor(prod, 'parks.stage.matsu.gov')).toBe('parks');
  });

  it('matches local hosts from the base URL or the subdomain', () => {
    expect(keyFor(local, 'localhost:3000')).toBe('main');
    expect(keyFor(local, 'parks.localhost:3000')).toBe('parks');
    expect(keyFor(prod, 'parks.localhost:3000')).toBe('parks');
  });

  it('treats hosts outside our domains as the main site', () => {
    expect(keyFor(prod, 'main.d2hc61286ccr51.amplifyapp.com')).toBe('main');
    expect(keyFor(prod, '127.0.0.1:3000')).toBe('main');
    expect(keyFor(prod, '')).toBe('main');
  });

  it.each([
    'prks.matsu.gov',
    'www.prks.matsu.gov',
    'PRKS.matsu.gov',
    'prks.stage.matsu.gov',
    'prks.localhost:3000',
  ])("returns null for %s, a subdomain that isn't a live site", (host) => {
    expect(resolveSite(prod, host, '/')).toBeNull();
    // A path site's prefix doesn't make an unknown host known.
    expect(resolveSite(prod, host, '/planning')).toBeNull();
  });

  it("doesn't treat a domain that only ends like ours as a subdomain", () => {
    expect(keyFor(prod, 'notmatsu.gov')).toBe('main');
  });

  it('matches a path prefix and strips it', () => {
    expect(resolveSite(local, 'localhost:3000', '/planning')).toEqual({
      site: local[2],
      path: '/',
    });
    expect(resolveSite(prod, 'matsu.gov', '/planning/zoning')?.path).toBe(
      '/zoning',
    );
  });

  it("doesn't match a prefix inside a longer segment", () => {
    expect(keyFor(prod, 'matsu.gov', '/planning-commission')).toBe('main');
  });

  it("doesn't match a path site on another host", () => {
    expect(keyFor(prod, 'parks.matsu.gov', '/planning')).toBe('parks');
  });

  it('returns null without a main site', () => {
    expect(resolveSite([prod[1]], 'parks.matsu.gov', '/')).toBeNull();
  });
});
