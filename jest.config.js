module.exports = {
  collectCoverage: true,
  coverageReporters: ['text', 'cobertura', 'html'],
  reporters: [
    'default',
    ['jest-junit', {
      outputDirectory: 'test-results',
      outputName: 'junit.xml',
    }],
  ],
  testEnvironment: 'node',
};