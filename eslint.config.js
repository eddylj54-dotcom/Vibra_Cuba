const coreConfig = require('eslint-config-expo/flat/utils/core.js');
const expoConfig = require('eslint-config-expo/flat/utils/expo.js');
const reactConfig = require('eslint-config-expo/flat/utils/react.js');
const typescriptConfig = require('eslint-config-expo/flat/utils/typescript.js');
const { allExtensions } = require('eslint-config-expo/flat/utils/extensions.js');
const globals = require('globals');

module.exports = [
  {
    ignores: [".expo/**", "dist/**"],
  },
  ...coreConfig,
  ...typescriptConfig,
  ...reactConfig,
  ...expoConfig,
  {
    settings: {
      'import/extensions': allExtensions,
      'import/resolver': {
        typescript: {},
        node: { extensions: allExtensions },
      },
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        __DEV__: 'readonly',
        ErrorUtils: false,
        FormData: false,
        XMLHttpRequest: false,
        alert: false,
        cancelAnimationFrame: false,
        cancelIdleCallback: false,
        clearImmediate: false,
        fetch: false,
        navigator: false,
        process: false,
        requestAnimationFrame: false,
        requestIdleCallback: false,
        setImmediate: false,
        window: false,
        'shared-node-browser': true,
      },
    },
  },
  {
    files: ['*.web.*'],
  },
  // Configuration for the functions/ directory
  {
    files: ['functions/**/*.ts'],
    settings: {
      'import/resolver': {
        typescript: {
          project: 'functions/tsconfig.json',
        },
      },
    },
  },
  // Configuration for test files
  {
    files: ['**/*.test.ts', '**/*.spec.ts', '**/*.mock.js'],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },
];
