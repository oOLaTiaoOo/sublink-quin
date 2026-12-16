import { describe, it, expect } from 'vitest';
import { parseVless } from '../src/parsers/protocols/vlessParser.js';
import { ClashConfigBuilder } from '../src/builders/ClashConfigBuilder.js';
import { convertYamlProxyToObject } from '../src/parsers/convertYamlProxyToObject.js';

describe('XHTTP transport support', () => {
  it('parses vless xhttp link keeping path/host/mode', () => {
    const link = 'vless://c14c8dc9-39b3-48ef-91ee-0956706f69f2@example.com:8080?encryption=none&security=tls&sni=example.com&fp=chrome&alpn=h2&type=xhttp&host=example.com&path=%2Fxh-test123&mode=auto#xhttp-node';
    const parsed = parseVless(link);
    expect(parsed.transport.type).toBe('xhttp');
    expect(parsed.transport.path).toBe('/xh-test123');
    expect(parsed.transport.host).toBe('example.com');
    expect(parsed.transport.mode).toBe('auto');
  });

  it('emits xhttp-opts in Clash config', () => {
    const link = 'vless://c14c8dc9-39b3-48ef-91ee-0956706f69f2@example.com:8080?encryption=none&security=tls&sni=example.com&type=xhttp&host=example.com&path=%2Fxh-test123&mode=stream-up#xhttp-node';
    const builder = new ClashConfigBuilder('', 'minimal', [], null, 'zh-CN', 'test-agent');
    const clash = builder.convertProxy(parseVless(link));
    expect(clash.network).toBe('xhttp');
    expect(clash['xhttp-opts']).toEqual({ path: '/xh-test123', host: 'example.com', mode: 'stream-up' });
  });

  it('reads xhttp-opts back from Clash YAML proxies', () => {
    const obj = convertYamlProxyToObject({
      name: 'xhttp-node', type: 'vless', server: 'example.com', port: 8080,
      uuid: 'c14c8dc9-39b3-48ef-91ee-0956706f69f2', network: 'xhttp', tls: true,
      servername: 'example.com',
      'xhttp-opts': { path: '/xh-test123', host: 'example.com', mode: 'auto' }
    });
    expect(obj.transport).toEqual({ type: 'xhttp', path: '/xh-test123', host: 'example.com', mode: 'auto' });
  });
});
