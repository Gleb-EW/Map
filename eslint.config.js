export default [
  {
    files: ["src/**/*.js", "tests/**/*.js"],
    languageOptions: {
      ecmaVersion: 12,
      sourceType: "module"
    },
    env: {
      browser: true,
      node: true,
      jest: true
    },
    rules: {}
  }
];
