// .eslintrc.js
module.exports = {
  // ... settingan lainnya (parser, plugins, extends)
  root: true,
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: ['.eslintrc.js'],
  rules: {
    'no-console': 'off',
    'no-debugger': 'off',
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    
    // V-- TAMBAHKAN ATAU GANTI ATURAN INI --V
    '@typescript-eslint/no-unused-vars': [
      'warn', // atau 'error' jika Anda mau
      {
        argsIgnorePattern: '^_', // Mengabaikan argumen yang diawali dengan _
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
    // ^-- SAMPAI SINI --^
  },
};