// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  globalIgnores(['dist/*', '.expo/*', 'src/db/db.generated.json']),
  expoConfig,
  {
    // Each zod schema shares its name with its inferred type (`const Food` / `type Food`),
    // which TypeScript allows and the schema relies on.
    files: ['src/db/schema.ts'],
    rules: { '@typescript-eslint/no-redeclare': 'off' },
  },
]);
