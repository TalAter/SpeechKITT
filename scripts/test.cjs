const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const {createInstrumenter} = require('istanbul-lib-instrument');
const {createCoverageMap} = require('istanbul-lib-coverage');
const {createContext} = require('istanbul-lib-report');
const reports = require('istanbul-reports');

(async () => {
  const root = process.cwd();
  const source = path.join(root, process.argv.includes('--dist') ? 'dist/speechkitt.min.js' : 'src/speechkitt.js');
  const instrumented = createInstrumenter({esModules: false}).instrumentSync(fs.readFileSync(source, 'utf8'), source);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => { errors.push(error.message); console.error(error.message); });
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://speechkitt.test') return route.abort();
      const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
      if (!file.startsWith(root + path.sep)) return route.abort();
      if (file === path.join(root, 'src/speechkitt.js')) return route.fulfill({contentType: 'application/javascript', body: instrumented});
      if (file === path.join(root, 'test/SpecRunner.html')) {
        const specs = fs.readdirSync('test/spec').filter(name => name.endsWith('Spec.js')).sort();
        const scripts = specs.map(name => `  <script src="spec/${name}"></script>`).join('\n');
        const html = fs.readFileSync(file, 'utf8').replace(/(?: {2}<script src="spec\/[^"]+"><\/script>\n)+/, scripts + '\n');
        return route.fulfill({contentType: 'text/html', body: html});
      }
      if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return route.fulfill({status: 404, body: ''});
      await route.fulfill({path: file});
    });
    await page.goto('http://speechkitt.test/test/SpecRunner.html');
    await page.waitForFunction(() => window.testResult, null, {timeout: 30000});
    const {result, coverage} = await page.evaluate(() => ({result: window.testResult, coverage: window.__coverage__}));
    for (const spec of result.specs) {
      if (spec.status !== 'passed') console.error(spec.name, spec.status, spec.failures);
    }
    console.log(`${result.specs.length} specs: ${result.status}`);
    if (errors.length || result.failures.length) console.error(errors, result.failures);
    const map = createCoverageMap(coverage);
    fs.mkdirSync('test/coverage', {recursive: true});
    fs.writeFileSync('test/coverage/coverage.json', JSON.stringify(coverage));
    const context = createContext({dir: 'test/coverage', coverageMap: map});
    for (const type of ['html', 'text']) reports.create(type).execute(context);
    const summary = map.getCoverageSummary();
    const covered = ['lines', 'statements', 'branches', 'functions'].every(metric => summary[metric].pct >= 50);
    if (!covered) console.error('Coverage is below the 50% threshold.');
    if (result.status !== 'passed' || !result.specs.length || errors.length || !covered) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
