const js = require('@eslint/js');
const globals = require('globals');
module.exports = [
  {ignores: ['dist/**', 'test/vendor/**', 'test/coverage/**', '.grunt/**']},
  js.configs.recommended,
  {languageOptions: {globals: globals.node}},
  {files: ['scripts/test.cjs'], languageOptions: {globals: {window: 'readonly'}}},
  {files: ['src/speechkitt.js'], rules: {'no-shadow-restricted-names': 'off'}},
  {
    files: ['src/**/*.js', 'test/**/*.js', 'Gruntfile.js'],
    languageOptions: {
      ecmaVersion: 5,
      sourceType: 'script',
      globals: {...globals.browser, ...globals.jasmine, annyang: 'readonly', Corti: 'readonly',
        SpeechKITT: 'readonly', SpeechRecognition: 'readonly', $: 'readonly',
        getWrappers: 'readonly', getWrapper: 'readonly', getToggleButtons: 'readonly',
        getToggleButton: 'readonly', getToggleButtonLabels: 'readonly', getToggleButtonLabel: 'readonly',
        getStyleSheets: 'readonly', getStyleSheet: 'readonly', getListeningTexts: 'readonly',
        getListeningText: 'readonly', getInstructionsTexts: 'readonly', getInstructionsText: 'readonly',
        getSamplesTexts: 'readonly', getSamplesText: 'readonly', getLastSentenceTexts: 'readonly',
        getLastSentenceText: 'readonly', simulateClick: 'readonly'}
    },
    rules: {'no-redeclare': ['error', {builtinGlobals: false}], 'no-unused-vars': ['error', {args: 'none', varsIgnorePattern: '^(get|simulateClick)'}]}
  }
];
