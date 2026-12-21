module.exports = [{
  files: ['**/*.js'],
  languageOptions: {
    sourceType: 'commonjs',
    globals: { process: 'readonly', jest: 'readonly', test: 'readonly', expect: 'readonly' }
  },
  rules: {
    'no-undef': 'error',
    'no-unused-vars': 'error',
    'eqeqeq': 'error',
    'semi': ['error', 'always']
  }
}];
