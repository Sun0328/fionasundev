import { formatRelativeTime } from '@/lib/time';

describe('formatRelativeTime', () => {
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-08-20T12:00:00Z'));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('returns "1 min ago" for less than a minute', () => {
    expect(formatRelativeTime('2026-08-20T11:59:30Z')).toBe('1 min ago');
  });

  it('returns singular minute', () => {
    expect(formatRelativeTime('2026-08-20T11:59:00Z')).toBe('1 min ago');
  });

  it('returns plural minutes', () => {
    expect(formatRelativeTime('2026-08-20T11:35:00Z')).toBe('25 mins ago');
  });

  it('returns singular hour', () => {
    expect(formatRelativeTime('2026-08-20T10:30:00Z')).toBe('1 hr ago');
  });

  it('returns plural hours', () => {
    expect(formatRelativeTime('2026-08-20T07:00:00Z')).toBe('5 hrs ago');
  });

  it('returns singular day', () => {
    expect(formatRelativeTime('2026-08-19T10:00:00Z')).toBe('1 day ago');
  });

  it('returns plural days', () => {
    expect(formatRelativeTime('2026-08-10T12:00:00Z')).toBe('10 days ago');
  });
});
