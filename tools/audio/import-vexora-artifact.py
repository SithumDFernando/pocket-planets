import hashlib, json, shutil, sys
from pathlib import Path

artifact = Path(sys.argv[1])
report = json.loads((artifact / 'report.json').read_text())
assert not report.get('error'), report.get('error')
expected = report["completed"]
assert expected == len(report["requests"]) and expected > 0, report
manifest_path = Path('src/assets/audio/manifests/vexora-production.json')
manifest = json.loads((artifact / manifest_path).read_text())
existing = json.loads(manifest_path.read_text()) if manifest_path.exists() else {'entries': []}
assert len(manifest['entries']) == len(existing['entries']) + expected
assert all(entry in manifest['entries'] for entry in existing['entries'])
index = {entry['dialogue_id']: entry for entry in manifest['entries']}
assert len(index) == len(manifest['entries'])
for receipt in report['requests']:
    entry = index[receipt['dialogue_id']]
    path = Path(entry['actual_path'])
    assert path.is_relative_to('src/assets/audio/voices/vexora') and '..' not in path.parts
    assert path.name == entry['dialogue_id'] + '.mp3'
    assert receipt['status'] == 'decoded'
    assert not path.exists(), path
    data = (artifact / path).read_bytes()
    assert len(data) == entry['file_size_bytes']
    assert hashlib.sha256(data).hexdigest() == entry['sha256']
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open('xb') as output:
        output.write(data)
shutil.copyfile(artifact / manifest_path, manifest_path)
summary = {key: value for key, value in report.items() if key != 'requests'}
print(json.dumps(summary,indent=2))
