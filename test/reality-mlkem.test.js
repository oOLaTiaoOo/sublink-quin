import { describe, it, expect } from 'vitest';
import { parseVless } from '../src/parsers/protocols/vlessParser.js';
import { ClashConfigBuilder } from '../src/builders/ClashConfigBuilder.js';
import { convertYamlProxyToObject } from '../src/parsers/convertYamlProxyToObject.js';

const link = 'vless://a8c27b19-eabc-4caa-9c0f-8a747635f1fa@example.com:2053?encryption=none&flow=xtls-rprx-vision&fp=chrome&pbk=61baU2M3K6Wib-kpuzmMzcmrawpCATzGQ17n94xp0FI&security=reality&sid=1ad469537953&sni=i.s-microsoft.com&support-x25519mlkem768=true&type=tcp#jp-reality';

describe('Reality X25519MLKEM768 support flag', () => {
  it('parses support-x25519mlkem768 from reality links', () => {
    const parsed = parseVless(link);
    expect(parsed.tls.reality.support_x25519mlkem768).toBe(true);
  });

  it('emits support-x25519mlkem768 in Clash reality-opts', () => {
    const builder = new ClashConfigBuilder('', 'minimal', [], null, 'zh-CN', 'test-agent');
    const clash = builder.convertProxy(parseVless(link));
    expect(clash['reality-opts']).toEqual({
      'public-key': '61baU2M3K6Wib-kpuzmMzcmrawpCATzGQ17n94xp0FI',
      'short-id': '1ad469537953',
      'support-x25519mlkem768': true
    });
  });

  it('omits the flag when the link does not declare it', () => {
    const builder = new ClashConfigBuilder('', 'minimal', [], null, 'zh-CN', 'test-agent');
    const clash = builder.convertProxy(parseVless(link.replace('&support-x25519mlkem768=true', '')));
    expect(clash['reality-opts']['support-x25519mlkem768']).toBeUndefined();
  });

  it('reads the flag back from Clash YAML proxies', () => {
    const obj = convertYamlProxyToObject({
      name: 'jp-reality', type: 'vless', server: 'example.com', port: 2053,
      uuid: 'a8c27b19-eabc-4caa-9c0f-8a747635f1fa', tls: true, servername: 'i.s-microsoft.com',
      'reality-opts': { 'public-key': 'pbk', 'short-id': 'sid', 'support-x25519mlkem768': true }
    });
    expect(obj.tls.reality.support_x25519mlkem768).toBe(true);
  });
});
