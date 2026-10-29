const fs = require('node:fs');
const path = require('node:path');
const sass = require('sass');
for (const name of fs.readdirSync('themes')) {
  const source = name.endsWith('.scss') ? `themes/${name}` : `themes/${name}/${name}.scss`;
  const target = `dist/themes/${path.basename(name, '.scss')}.css`;
  const result = sass.compile(source, {style: 'compressed', sourceMap: true});
  result.sourceMap.sources = result.sourceMap.sources.map(url => path.relative(path.dirname(target), require('node:url').fileURLToPath(url)));
  result.sourceMap.sourceRoot = '';
  result.sourceMap.file = path.basename(target);
  fs.writeFileSync(target, `${result.css}\n\n/*# sourceMappingURL=${path.basename(target)}.map */\n`);
  fs.writeFileSync(`${target}.map`, JSON.stringify(result.sourceMap));
}
