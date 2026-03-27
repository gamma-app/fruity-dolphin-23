module.exports = {
  env: {
    browser: true,
    // jest: true,
    es6: true,
    node: true,
  },
  extends: ['../../.eslintrc.js', 'plugin:storybook/recommended'],
  ignorePatterns: ['.eslintrc.js', '**/designs/'],
  settings: {
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        moduleDirectory: ['node_modules', 'src'],
      },
      typescript: {
        project: './tsconfig.json',
        alwaysTryTypes: true,
      },
    },
  },
}
