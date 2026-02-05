module.exports = {
  preset: 'react-native',
  setupFiles: [
    '<rootDir>/__tests__/mocks/media.mock.ts',
    '<rootDir>/__tests__/mocks/react-i18next.mock.ts',
    '<rootDir>/__tests__/mocks/react-native.mock.ts',
    '<rootDir>/__tests__/mocks/react-navigation.mock.ts',
  ],
  testPathIgnorePatterns: ['/__tests__/mocks/', '/__tests__/tools/'],
};
