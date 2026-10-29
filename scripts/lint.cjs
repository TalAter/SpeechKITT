const {ESLint} = require('eslint');
(async () => {
  const eslint = new ESLint();
  const results = await eslint.lintFiles(['.']);
  console.log((await eslint.loadFormatter('stylish')).format(results));
  if (results.some(result => result.errorCount)) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
