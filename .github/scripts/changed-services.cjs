const { execFileSync } = require('node:child_process');
const fs = require('node:fs');

const paths = {
  frontend: 'client/', gateway: 'Backend/api-gateway/', auth: 'Backend/Auth-Service/',
  user: 'Backend/User-Service/', search: 'Backend/Search-Service/',
  place: 'Backend/Place-Service/', saved: 'Backend/SavedPlace-Service/'
};

function changedServices(files) {
  return Object.fromEntries(Object.entries(paths).map(([service, prefix]) =>
    [service, files === null || files.some(file => file.startsWith(prefix))]));
}

if (require.main === module) {
  const before = process.env.BEFORE_SHA || '';
  let files = null;
  if (/^[a-f0-9]{40}$/.test(before) && !/^0+$/.test(before)) {
    try {
      files = execFileSync('git', ['diff', '--name-only', '-z', before, 'HEAD'], {encoding:'utf8'}).split('\0').filter(Boolean);
    } catch { /* A missing base requires a complete build, never silently skip a service. */ }
  }
  for (const [service, changed] of Object.entries(changedServices(files))) {
    const line = `${service}=${changed}\n`;
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, line);
    process.stdout.write(line);
  }
}

module.exports = { changedServices };
