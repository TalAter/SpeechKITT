const fs = require('node:fs');
const jsdoc = require('jsdoc-to-markdown');
(async () => {
  const source = fs.readFileSync('src/speechkitt.js', 'utf8');
  const intro = source.match(/\/\*\*([\s\S]*?)\*\//)[1].replace(/^\s*\* ?/gm, '').trim();
  const data = await jsdoc.getTemplateData({files: 'src/speechkitt.js'});
  const sections = data.filter(item => item.kind === 'function').sort((a, b) => a.order - b.order).map(item => {
    const params = item.params || [];
    const name = param => param.optional ? `[${param.name}${param.defaultvalue === undefined ? '' : '=' + param.defaultvalue}]` : param.name;
    let section = `## ${item.name}(${params.map(name).join(', ')})\n\n${item.description || ''}`;
    if (item.see) section += '\n\nSee: ' + item.see.join(', ');
    if (params.length) section += '\n\n### Params:\n\n' + params.map(param =>
      `* ${param.type ? '**' + param.type.names.map(type => type === 'function' ? 'Function' : type).join('|') + '** ' : ''}*${name(param)}* ${param.type ? '- ' : ''}${param.description || ''}`).join('\n');
    if (item.returns) section += '\n\n### Return:\n\n' + item.returns.map(value => `* ${value.type ? '**' + value.type.names.join('|') + '** ' : ''}${value.description || ''}`).join('\n');
    return section;
  });
  fs.writeFileSync('docs/README.md', `\n\n<!-- Start src/speechkitt.js -->\n\n${intro}\n\n${sections.join('\n\n')}\n\n<!-- End src/speechkitt.js -->\n\n`);
})().catch(error => {console.error(error); process.exitCode = 1;});
