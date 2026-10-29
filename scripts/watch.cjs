const {spawnSync} = require('node:child_process');
const result = spawnSync(process.execPath, [require.resolve('grunt-cli/bin/grunt')], {stdio: 'inherit'});
process.exitCode = result.status || (result.error ? 1 : 0);
