import { describe, it, expect } from 'vitest';
import { stripClientEmailSuffix, parseUrlParams } from '../src/utils.js';

describe('stripClientEmailSuffix', () => {
  it('strips 3x-ui client email suffix from node names', () => {
    expect(stripClientEmailSuffix('香港-H-hkhyH')).toBe('香港-H');
    expect(stripClientEmailSuffix('香港-T-hktcpT')).toBe('香港-T');
    expect(stripClientEmailSuffix('香港-H-家宽-HKhome')).toBe('香港-H-家宽');
    expect(stripClientEmailSuffix('香港-X-家宽-hkxhttp')).toBe('香港-X-家宽');
    expect(stripClientEmailSuffix('香港-X-hkxhttp2')).toBe('香港-X');
    expect(stripClientEmailSuffix('日本-H-jphyH')).toBe('日本-H');
    expect(stripClientEmailSuffix('美国-X-usaxhttp2')).toBe('美国-X');
    expect(stripClientEmailSuffix('日本-X-ISP-oraxhttp')).toBe('日本-X-ISP');
  });

  it('keeps names without client email suffix unchanged', () => {
    expect(stripClientEmailSuffix('日本-X-ISP')).toBe('日本-X-ISP');
    expect(stripClientEmailSuffix('日本-X-家宽')).toBe('日本-X-家宽');
    expect(stripClientEmailSuffix('香港-X')).toBe('香港-X');
    expect(stripClientEmailSuffix('US-Node-1')).toBe('US-Node-1');
    expect(stripClientEmailSuffix('')).toBe('');
    expect(stripClientEmailSuffix(undefined)).toBeUndefined();
  });

  it('applies to parsed subscription link names', () => {
    const { name } = parseUrlParams('vless://uuid@example.com:8080?type=xhttp#%E9%A6%99%E6%B8%AF-X-hkxhttp2');
    expect(name).toBe('香港-X');
  });
});
