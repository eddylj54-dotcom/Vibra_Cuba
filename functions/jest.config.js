module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^hono/adapter/firebase$': '<rootDir>/src/hono-adapter-firebase.mock.js',
  },
};