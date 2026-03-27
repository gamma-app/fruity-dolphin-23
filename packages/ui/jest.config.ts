export default {
  moduleFileExtensions: ['js', 'json', 'jsx', 'mjs', 'ts', 'tsx'],
  rootDir: 'src',
  clearMocks: true,
  moduleDirectories: ['node_modules'],
  resetModules: true,
  setupFilesAfterEnv: ['<rootDir>/test/jest-setup.ts'],
  testEnvironment: 'jsdom',
  transform: {
    '\\.[jt]sx?$': [
      '@swc/jest',
      {
        jsc: {
          parser: {
            syntax: 'typescript',
            tsx: true,
          },
          transform: {
            react: {
              runtime: 'automatic',
            },
          },
        },
      },
    ],
  },
}
