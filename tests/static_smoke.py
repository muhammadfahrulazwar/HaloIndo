"""Standard-library checks for static distribution and scoped offline assets."""
from pathlib import Path
import json,re,http.server,threading,functools,urllib.request
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root));threading.Thread(target=srv.serve_forever,daemon=True).start()
try:
    base=f'http://127.0.0.1:{srv.server_port}/';html=(root/'index.html').read_text();sw=(root/'sw.js').read_text();manifest=json.loads((root/'manifest.webmanifest').read_text())
    assert manifest['scope']==manifest['start_url']=='./'
    assert manifest['name']=='HaloIndo' and manifest['short_name']=='HaloIndo'
    assert '<title>HaloIndo — Learn Indonesian</title>' in html
    version=json.loads((root/'package.json').read_text())['version']
    assert f"const CACHE='haloindo-v{version}';" in sw
    assert f"const AUDIO_CACHE='haloindo-audio-v1';" in sw
    assets=re.search(r'const ASSETS=\[(.*?)\];',sw).group(1)
    files=re.findall(r"'([^']+)'",assets)
    assert './' in files and './index.html' in files
    for asset in files:
        with urllib.request.urlopen(base+asset) as r: assert r.status==200 and r.read(),asset
    for asset in re.findall(r'(?:src|href)="([^"#]+)"',html):
        assert (root/urlsplit(asset).path).exists(),asset
    runtime = ['src/'+file.name for file in (root/'src').glob('*.js')] + ['styles.css','journal.css']
    runtime += ['localization/runtime/'+file.name for file in (root/'localization/runtime').glob('*.json')]
    assert {f'./{asset}?v={version}' for asset in runtime} == {asset for asset in files if '?v=' in asset}
    for asset in ['src/app.js','styles.css','journal.css']:
        assert f'"{asset}?v={version}"' in html
    assert 'self.skipWaiting()' in sw and "cache:'reload'" in sw
    assert 'self.clients.claim()' in sw
    assert "updateViaCache:'none'" in (root/'src/app.js').read_text()
    for path in (root/'src').glob('*.js'):
        for url in re.findall(r"from '(\./[^']+)'",path.read_text()):
            assert './src/'+url[2:] in files,url
    print(f'PASS manifest scope and HTTP 200 for {len(files)} offline assets; HTML references resolve')
finally:srv.shutdown()
