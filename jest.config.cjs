module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },

  moduleFileExtensions: [
    "js",
    "jsx",
  ],

  moduleNameMapper: {
    "\\.(css|scss)$": "identity-obj-proxy",
  },

  setupFilesAfterEnv: [
    "<rootDir>/jest.setup.js",
  ],
};